// Publishing Pipeline, Draft/Review/Approval Workflow, Revisions, Rollback & Preview Tokens.
// Implements the user-confirmed governance model:
//   office_editor -> submitForReview -> information_officer (or super_admin) -> publish/reject/rollback.
import crypto from 'node:crypto';
import { COLLECTIONS, CmsError, getDocData, listDocs, nowIso } from './db.js';
import { canApproveOffice, canEditOffice, canReviewGlobal } from './auth.js';
import {
	OfficeCoreSchema,
	PageCoreSchema,
	PublishedCharterSnapshotSchema,
	PublishedOfficeSnapshotSchema,
	PublishedPageSnapshotSchema,
	ServiceSchema,
	StaffSchema
} from './schemas/entities.js';
import { validateBlock } from './schemas/blocks.js';
import { upcastBlock, upcastOffice, upcastPage, upcastService } from './upcasters.js';
import { purgeEdgeCache } from './cache.js';

const DEFAULT_PREVIEW_TTL_MS = 30 * 60 * 1000;

// ---------------------------------------------------------------------------
// HMAC Preview Tokens (for viewing unpublished drafts before sign-off)
// ---------------------------------------------------------------------------

async function getPreviewSecret() {
	let secret = process.env.CMS_PREVIEW_SECRET || '';
	try {
		const { env } = await import('$env/dynamic/private');
		secret = env.CMS_PREVIEW_SECRET || secret;
	} catch {
		// Outside SvelteKit runtime
	}
	if (!secret) {
		// Explicit dev fallback; production must set CMS_PREVIEW_SECRET.
		secret = process.env.NODE_ENV === 'production' ? '' : 'local-dev-preview-secret-change-me';
	}
	if (!secret) {
		throw new CmsError('CMS_PREVIEW_SECRET is required in production', 503);
	}
	return secret;
}

export async function createPreviewToken(
	{ targetType, targetId, actorUid = 'system' },
	{ ttlMs = DEFAULT_PREVIEW_TTL_MS, secret } = {}
) {
	const signingSecret = secret || (await getPreviewSecret());
	const payload = {
		t: targetType,
		id: targetId,
		u: actorUid,
		exp: Date.now() + ttlMs
	};
	const encoded = Buffer.from(JSON.stringify(payload)).toString('base64url');
	const sig = crypto.createHmac('sha256', signingSecret).update(encoded).digest('base64url');
	return `${encoded}.${sig}`;
}

export async function verifyPreviewToken(token, { targetType, targetId, secret } = {}) {
	if (!token || typeof token !== 'string' || !token.includes('.')) return null;
	try {
		const signingSecret = secret || (await getPreviewSecret());
		const [encoded, sig] = token.split('.');
		if (!encoded || !sig) return null;

		const expected = crypto.createHmac('sha256', signingSecret).update(encoded).digest('base64url');
		const sigBuf = Buffer.from(sig);
		const expBuf = Buffer.from(expected);
		if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
			return null;
		}

		const payload = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8'));
		if (!payload?.exp || Date.now() > payload.exp) return null;
		if (targetType && payload.t !== targetType) return null;
		if (targetId && payload.id !== targetId) return null;
		return payload;
	} catch {
		return null;
	}
}

// ---------------------------------------------------------------------------
// Append-Only Audit Log
// ---------------------------------------------------------------------------

export async function logAudit(
	db,
	{ actor, action, targetType, targetId, officeId = null, summary = '' }
) {
	const id = `log_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
	const entry = {
		id,
		actorUid: actor?.uid || 'system',
		actorName: actor?.name || actor?.email || 'system',
		actorRole: actor?.role || 'system',
		action,
		targetType,
		targetId,
		officeId,
		summary,
		timestamp: nowIso()
	};
	await db.collection(COLLECTIONS.AUDIT_LOGS).doc(id).set(entry);
	return entry;
}

// ---------------------------------------------------------------------------
// Materialized Snapshot Assembly Helpers
// ---------------------------------------------------------------------------

/**
 * Builds the `book` projection consumed directly by Sister.svelte & Route.svelte
 * so frontend cutover requires minimal changes.
 */
export function buildBookProjection(office, services = [], staff = []) {
	const groupsMap = new Map();
	for (const svc of services) {
		if (!svc.showInOfficeGuide || svc.status === 'archived') continue;
		const groupId = svc.needGroup || 'general';
		if (!groupsMap.has(groupId)) {
			groupsMap.set(groupId, {
				id: groupId,
				question: svc.needQuestion || 'What are you here for?',
				programs: []
			});
		}
		groupsMap.get(groupId).programs.push({
			id: svc.programId || svc.id,
			label: svc.label,
			title: svc.title,
			time: svc.processingTime,
			fee: svc.feeText,
			...(svc.who ? { who: svc.who } : {}),
			...(svc.by ? { by: svc.by } : {}),
			staff: svc.assignedStaffIds || [],
			papers: svc.papers || [],
			after: svc.stepsAfter || [],
			...(svc.forms?.length === 1 ? { form: svc.forms[0] } : svc.forms?.length > 1 ? { form: svc.forms } : {}),
			...(svc.note ? { note: svc.note } : {})
		});
	}

	const places = {
		home: 'At home',
		office: office.name,
		barangay: 'Barangay Hall',
		assessor: "Municipal Assessor's Office",
		treasurer: "Municipal Treasurer's Office",
		mayor: "Mayor's Office"
	};

	const staffEntries = staff
		.filter((s) => s.active !== false)
		.sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
		.map((s) => ({
			id: s.localId || s.id,
			staffId: s.id,
			name: s.name,
			title: s.title,
			...(s.unit ? { unit: s.unit } : {}),
			...(s.portrait?.url ? { portraitUrl: s.portrait.url, avifUrl: s.portrait.avifUrl } : {})
		}));

	return {
		key: office.officeId,
		source: `${office.name} Citizen's Charter`,
		places,
		needs: [...groupsMap.values()],
		staff: staffEntries
	};
}

export async function assembleOfficeDraft(db, officeId) {
	const officeRef = db.collection(COLLECTIONS.OFFICES).doc(officeId);
	const rawOffice = await getDocData(officeRef);
	if (!rawOffice) {
		throw new CmsError(`Office not found: ${officeId}`, 404);
	}

	const [rawBlocks, servicesSnap, staffSnap] = await Promise.all([
		listDocs(officeRef.collection('blocks')),
		db.collection(COLLECTIONS.SERVICES).where('officeId', '==', officeId).get(),
		db.collection(COLLECTIONS.STAFF).where('officeId', '==', officeId).get()
	]);

	const rawServices = servicesSnap.docs.map((d) => ({ id: d.id, ...d.data() }));
	const rawStaff = staffSnap.docs.map((d) => ({ id: d.id, ...d.data() }));

	const office = upcastOffice(rawOffice);
	const blocks = rawBlocks
		.map(upcastBlock)
		.filter((b) => b.status !== 'archived')
		.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
	const services = rawServices
		.map(upcastService)
		.filter((s) => s.status !== 'archived')
		.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
	const staff = rawStaff
		.filter((s) => s.active !== false)
		.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

	return { office, blocks, services, staff };
}

function validateOfficeBundle({ office, blocks, services, staff }) {
	const errors = [];

	const officeRes = OfficeCoreSchema.safeParse(office);
	if (!officeRes.success) {
		errors.push({ scope: 'office', issues: officeRes.error.issues });
	}

	const validBlocks = [];
	for (const block of blocks) {
		const res = validateBlock(block);
		if (!res.success) {
			errors.push({ scope: `block:${block.id || 'unknown'}`, issues: res.error });
		} else {
			validBlocks.push(res.data);
		}
	}

	const validServices = [];
	for (const svc of services) {
		const res = ServiceSchema.safeParse(svc);
		if (!res.success) {
			errors.push({ scope: `service:${svc.id || 'unknown'}`, issues: res.error.issues });
		} else {
			validServices.push(res.data);
		}
	}

	const validStaff = [];
	for (const member of staff) {
		const res = StaffSchema.safeParse(member);
		if (!res.success) {
			errors.push({ scope: `staff:${member.id || 'unknown'}`, issues: res.error.issues });
		} else {
			validStaff.push(res.data);
		}
	}

	if (errors.length > 0) {
		throw new CmsError('Validation failed before publishing', 400, errors);
	}

	return {
		office: officeRes.data,
		blocks: validBlocks,
		services: validServices,
		staff: validStaff
	};
}

// ---------------------------------------------------------------------------
// Office Workflow Actions
// ---------------------------------------------------------------------------

export async function submitOfficeForReview(db, { officeId, actor, note = '' }) {
	if (!canEditOffice(actor, officeId)) {
		throw new CmsError('Forbidden: you cannot submit edits for this office', 403);
	}

	const officeRef = db.collection(COLLECTIONS.OFFICES).doc(officeId);
	const rawOffice = await getDocData(officeRef);
	if (!rawOffice) throw new CmsError(`Office not found: ${officeId}`, 404);

	const timestamp = nowIso();
	const actorName = actor?.name || actor?.email || actor?.uid;

	await officeRef.update({
		workflowStatus: 'pending_review',
		review: {
			...(rawOffice.review || {}),
			submittedBy: actorName,
			submittedAt: timestamp,
			reviewNote: note || null
		},
		updatedBy: actorName,
		updatedAt: timestamp
	});

	const blocks = await listDocs(officeRef.collection('blocks'));
	for (const block of blocks) {
		if (block.status === 'draft' || block.status === 'rejected') {
			await officeRef.collection('blocks').doc(block.id).update({
				status: 'pending_review',
				updatedAt: timestamp
			});
		}
	}

	await logAudit(db, {
		actor,
		action: 'office.submit_review',
		targetType: 'office',
		targetId: officeId,
		officeId,
		summary: note || 'Submitted office draft for Information Officer review'
	});

	return { officeId, workflowStatus: 'pending_review', submittedAt: timestamp };
}

export async function rejectOfficeReview(db, { officeId, actor, reason }) {
	if (!canApproveOffice(actor, officeId)) {
		throw new CmsError(
			'Forbidden: only the assigned Information Officer or Super Admin can reject submissions',
			403
		);
	}
	if (!reason || !String(reason).trim()) {
		throw new CmsError('A review reason is required when rejecting changes', 400);
	}

	const officeRef = db.collection(COLLECTIONS.OFFICES).doc(officeId);
	const rawOffice = await getDocData(officeRef);
	if (!rawOffice) throw new CmsError(`Office not found: ${officeId}`, 404);

	const timestamp = nowIso();
	const reviewer = actor?.name || actor?.email || actor?.uid;

	await officeRef.update({
		workflowStatus: 'rejected',
		review: {
			...(rawOffice.review || {}),
			reviewedBy: reviewer,
			reviewedAt: timestamp,
			reviewNote: String(reason).trim()
		},
		updatedAt: timestamp
	});

	const blocks = await listDocs(officeRef.collection('blocks'));
	for (const block of blocks) {
		if (block.status === 'pending_review') {
			await officeRef.collection('blocks').doc(block.id).update({
				status: 'rejected',
				reviewNote: String(reason).trim(),
				updatedAt: timestamp
			});
		}
	}

	await logAudit(db, {
		actor,
		action: 'office.reject',
		targetType: 'office',
		targetId: officeId,
		officeId,
		summary: String(reason).trim()
	});

	return { officeId, workflowStatus: 'rejected', reviewNote: String(reason).trim() };
}

/**
 * Atomic Publishing Pipeline:
 * 1. Verifies Information Officer / Super Admin approval permission
 * 2. Assembles & validates the full office + blocks + services + staff bundle via Zod
 * 3. Writes immutable revision snapshot
 * 4. Writes materialized `published_offices/{officeId}` + `published_charter/{charterSlug}` + `_index`
 * 5. Updates draft statuses & appends audit log
 * 6. Purges Cloudflare edge cache tags
 */
export async function publishOffice(db, { officeId, actor, summary = '' }, deps = {}) {
	if (!canApproveOffice(actor, officeId)) {
		throw new CmsError(
			'Forbidden: only the assigned Information Officer or Super Admin can publish',
			403
		);
	}

	const assembled = await assembleOfficeDraft(db, officeId);
	const validated = validateOfficeBundle(assembled);

	const publishedAt = nowIso();
	const publisher = actor?.name || actor?.email || actor?.uid || 'system';
	const revisionId = `rev_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;

	const publishedBlocks = validated.blocks
		.filter((b) => b.visible !== false && b.status !== 'archived')
		.map((b) => ({ ...b, status: 'published', reviewNote: null }));

	const book = buildBookProjection(validated.office, validated.services, validated.staff);

	const snapshotCandidate = {
		officeId,
		slug: validated.office.slug,
		revisionId,
		schemaVersion: 1,
		publishedAt,
		publishedBy: publisher,
		office: {
			...validated.office,
			workflowStatus: 'published',
			publishedRevisionId: revisionId,
			review: {
				...(validated.office.review || {}),
				reviewedBy: publisher,
				reviewedAt: publishedAt,
				reviewNote: null
			}
		},
		blocks: publishedBlocks,
		services: validated.services.filter((s) => s.status !== 'archived'),
		staff: validated.staff,
		book
	};

	const snapshotRes = PublishedOfficeSnapshotSchema.safeParse(snapshotCandidate);
	if (!snapshotRes.success) {
		throw new CmsError('Assembled snapshot failed validation', 400, snapshotRes.error.issues);
	}
	const snapshot = snapshotRes.data;

	const officeRef = db.collection(COLLECTIONS.OFFICES).doc(officeId);

	// 1. Immutable revision history
	await officeRef.collection('revisions').doc(revisionId).set({
		revisionId,
		publishedAt,
		publishedBy: publisher,
		summary: summary || 'Published office update',
		snapshot
	});

	// 2. Materialized public office snapshot
	await db.collection(COLLECTIONS.PUBLISHED_OFFICES).doc(officeId).set(snapshot);

	// 3. Synchronized Citizen's Charter snapshot (Single Source of Truth)
	const cacheTags = [`office:${officeId}`, 'offices:index'];
	if (validated.office.charterSlug) {
		const charterSlug = validated.office.charterSlug;
		const charterServices = validated.services.filter(
			(s) => s.showInCharter && s.status !== 'archived'
		);
		const charterDoc = PublishedCharterSnapshotSchema.parse({
			charterSlug,
			officeId,
			officeName: validated.office.name,
			place: validated.office.schedule?.location || '',
			revisionId,
			publishedAt,
			services: charterServices
		});
		await db.collection(COLLECTIONS.PUBLISHED_CHARTER).doc(charterSlug).set(charterDoc);

		// Update `_index` entry for fast charter search/listing
		const indexRef = db.collection(COLLECTIONS.PUBLISHED_CHARTER).doc('_index');
		const existingIndex = (await getDocData(indexRef)) || { offices: {} };
		const officesMap = { ...(existingIndex.offices || {}) };
		officesMap[charterSlug] = {
			charterSlug,
			officeId,
			officeName: validated.office.name,
			place: validated.office.schedule?.location || '',
			serviceCount: charterServices.length,
			publishedAt
		};
		await indexRef.set({ updatedAt: publishedAt, offices: officesMap });
		cacheTags.push(`charter:${charterSlug}`, 'charter:index');
	}

	// 4. Mark draft & blocks published
	await officeRef.update({
		workflowStatus: 'published',
		publishedRevisionId: revisionId,
		review: {
			...(validated.office.review || {}),
			reviewedBy: publisher,
			reviewedAt: publishedAt,
			reviewNote: null
		},
		updatedAt: publishedAt
	});

	for (const block of validated.blocks) {
		if (block.status !== 'published') {
			await officeRef.collection('blocks').doc(block.id).update({
				status: 'published',
				reviewNote: null,
				updatedAt: publishedAt
			});
		}
	}

	// 5. Audit & edge cache purge
	await logAudit(db, {
		actor,
		action: 'office.publish',
		targetType: 'office',
		targetId: officeId,
		officeId,
		summary: summary || `Published revision ${revisionId}`
	});

	const purgeFn = deps.purgeEdgeCache || purgeEdgeCache;
	await purgeFn(cacheTags);

	return snapshot;
}

export async function rollbackOffice(
	db,
	{ officeId, revisionId, actor, republish = true },
	deps = {}
) {
	if (!canApproveOffice(actor, officeId)) {
		throw new CmsError(
			'Forbidden: only the assigned Information Officer or Super Admin can rollback',
			403
		);
	}

	const officeRef = db.collection(COLLECTIONS.OFFICES).doc(officeId);
	const revDoc = await getDocData(officeRef.collection('revisions').doc(revisionId));
	if (!revDoc || !revDoc.snapshot) {
		throw new CmsError(`Revision not found: ${revisionId}`, 404);
	}

	const snap = revDoc.snapshot;
	const timestamp = nowIso();
	const actorName = actor?.name || actor?.email || actor?.uid;

	// Restore draft core metadata
	await officeRef.set({
		...snap.office,
		workflowStatus: republish ? 'published' : 'draft',
		publishedRevisionId: republish ? revisionId : snap.office.publishedRevisionId,
		updatedBy: actorName,
		updatedAt: timestamp
	});

	// Replace draft blocks with revision blocks
	const existingBlocks = await listDocs(officeRef.collection('blocks'));
	const revBlockIds = new Set((snap.blocks || []).map((b) => b.id));
	for (const b of existingBlocks) {
		if (!revBlockIds.has(b.id)) {
			await officeRef.collection('blocks').doc(b.id).delete();
		}
	}
	for (const b of snap.blocks || []) {
		await officeRef.collection('blocks').doc(b.id).set({
			...b,
			status: republish ? 'published' : 'draft',
			updatedAt: timestamp
		});
	}

	// Restore services & staff
	for (const svc of snap.services || []) {
		await db.collection(COLLECTIONS.SERVICES).doc(svc.id).set({
			...svc,
			updatedAt: timestamp
		});
	}
	for (const member of snap.staff || []) {
		await db.collection(COLLECTIONS.STAFF).doc(member.id).set({
			...member,
			updatedAt: timestamp
		});
	}

	if (republish) {
		await db.collection(COLLECTIONS.PUBLISHED_OFFICES).doc(officeId).set({
			...snap,
			publishedAt: timestamp,
			publishedBy: actorName
		});

		const cacheTags = [`office:${officeId}`, 'offices:index'];
		if (snap.office?.charterSlug) {
			const charterSlug = snap.office.charterSlug;
			const charterServices = (snap.services || []).filter(
				(s) => s.showInCharter && s.status !== 'archived'
			);
			await db
				.collection(COLLECTIONS.PUBLISHED_CHARTER)
				.doc(charterSlug)
				.set({
					charterSlug,
					officeId,
					officeName: snap.office.name,
					place: snap.office.schedule?.location || '',
					revisionId,
					publishedAt: timestamp,
					services: charterServices
				});
			cacheTags.push(`charter:${charterSlug}`, 'charter:index');
		}

		const purgeFn = deps.purgeEdgeCache || purgeEdgeCache;
		await purgeFn(cacheTags);
	}

	await logAudit(db, {
		actor,
		action: 'office.rollback',
		targetType: 'office',
		targetId: officeId,
		officeId,
		summary: `Rolled back to revision ${revisionId}${republish ? ' and republished' : ''}`
	});

	return { officeId, revisionId, republished: republish };
}

// ---------------------------------------------------------------------------
// Non-Office Page Workflow Actions
// ---------------------------------------------------------------------------

export async function assemblePageDraft(db, pageId) {
	const pageRef = db.collection(COLLECTIONS.PAGES).doc(pageId);
	const rawPage = await getDocData(pageRef);
	if (!rawPage) throw new CmsError(`Page not found: ${pageId}`, 404);

	const rawBlocks = await listDocs(pageRef.collection('blocks'));
	const page = upcastPage(rawPage);
	const blocks = rawBlocks
		.map(upcastBlock)
		.filter((b) => b.status !== 'archived')
		.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

	return { page, blocks };
}

export async function submitPageForReview(db, { pageId, actor, note = '' }) {
	const pageRef = db.collection(COLLECTIONS.PAGES).doc(pageId);
	const rawPage = await getDocData(pageRef);
	if (!rawPage) throw new CmsError(`Page not found: ${pageId}`, 404);

	const timestamp = nowIso();
	const actorName = actor?.name || actor?.email || actor?.uid;
	await pageRef.update({
		workflowStatus: 'pending_review',
		review: {
			...(rawPage.review || {}),
			submittedBy: actorName,
			submittedAt: timestamp,
			reviewNote: note || null
		},
		updatedAt: timestamp
	});

	await logAudit(db, {
		actor,
		action: 'page.submit_review',
		targetType: 'page',
		targetId: pageId,
		summary: note || 'Submitted page draft for review'
	});

	return { pageId, workflowStatus: 'pending_review' };
}

export async function rejectPageReview(db, { pageId, actor, reason }) {
	if (!canReviewGlobal(actor)) {
		throw new CmsError('Forbidden: only Information Officer or Super Admin can reject pages', 403);
	}
	const pageRef = db.collection(COLLECTIONS.PAGES).doc(pageId);
	const rawPage = await getDocData(pageRef);
	if (!rawPage) throw new CmsError(`Page not found: ${pageId}`, 404);

	const timestamp = nowIso();
	const reviewer = actor?.name || actor?.email || actor?.uid;
	await pageRef.update({
		workflowStatus: 'rejected',
		review: {
			...(rawPage.review || {}),
			reviewedBy: reviewer,
			reviewedAt: timestamp,
			reviewNote: String(reason || '').trim()
		},
		updatedAt: timestamp
	});

	await logAudit(db, {
		actor,
		action: 'page.reject',
		targetType: 'page',
		targetId: pageId,
		summary: String(reason || '').trim()
	});

	return { pageId, workflowStatus: 'rejected' };
}

export async function publishPage(db, { pageId, actor, summary = '' }, deps = {}) {
	if (!canReviewGlobal(actor)) {
		throw new CmsError('Forbidden: only Information Officer or Super Admin can publish pages', 403);
	}

	const { page, blocks } = await assemblePageDraft(db, pageId);
	const pageRes = PageCoreSchema.safeParse(page);
	if (!pageRes.success) {
		throw new CmsError('Page metadata validation failed', 400, pageRes.error.issues);
	}

	const validBlocks = [];
	const blockErrors = [];
	for (const block of blocks) {
		const res = validateBlock(block);
		if (!res.success) blockErrors.push({ blockId: block.id, issues: res.error });
		else validBlocks.push(res.data);
	}
	if (blockErrors.length > 0) {
		throw new CmsError('Page block validation failed', 400, blockErrors);
	}

	const publishedAt = nowIso();
	const publisher = actor?.name || actor?.email || actor?.uid || 'system';
	const revisionId = `rev_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
	const storageKey = pageRes.data.slug.replace(/\//g, '__');

	const snapshot = PublishedPageSnapshotSchema.parse({
		pageId,
		slug: pageRes.data.slug,
		revisionId,
		schemaVersion: 1,
		publishedAt,
		publishedBy: publisher,
		page: {
			...pageRes.data,
			workflowStatus: 'published',
			publishedRevisionId: revisionId
		},
		blocks: validBlocks
			.filter((b) => b.visible !== false && b.status !== 'archived')
			.map((b) => ({ ...b, status: 'published', reviewNote: null }))
	});

	const pageRef = db.collection(COLLECTIONS.PAGES).doc(pageId);
	await pageRef.collection('revisions').doc(revisionId).set({
		revisionId,
		publishedAt,
		publishedBy: publisher,
		summary: summary || 'Published page update',
		snapshot
	});
	await db.collection(COLLECTIONS.PUBLISHED_PAGES).doc(storageKey).set(snapshot);
	await pageRef.update({
		workflowStatus: 'published',
		publishedRevisionId: revisionId,
		updatedAt: publishedAt
	});

	await logAudit(db, {
		actor,
		action: 'page.publish',
		targetType: 'page',
		targetId: pageId,
		summary: summary || `Published revision ${revisionId}`
	});

	const purgeFn = deps.purgeEdgeCache || purgeEdgeCache;
	await purgeFn([`page:${storageKey}`, 'pages:index']);

	return snapshot;
}

export async function rollbackPage(db, { pageId, revisionId, actor, republish = true }, deps = {}) {
	if (!canReviewGlobal(actor)) {
		throw new CmsError('Forbidden: only Information Officer or Super Admin can rollback pages', 403);
	}
	const pageRef = db.collection(COLLECTIONS.PAGES).doc(pageId);
	const revDoc = await getDocData(pageRef.collection('revisions').doc(revisionId));
	if (!revDoc || !revDoc.snapshot) throw new CmsError(`Revision not found: ${revisionId}`, 404);

	const snap = revDoc.snapshot;
	const timestamp = nowIso();
	const storageKey = snap.slug.replace(/\//g, '__');

	await pageRef.set({
		...snap.page,
		workflowStatus: republish ? 'published' : 'draft',
		publishedRevisionId: republish ? revisionId : snap.page.publishedRevisionId,
		updatedAt: timestamp
	});

	const existingBlocks = await listDocs(pageRef.collection('blocks'));
	const revBlockIds = new Set((snap.blocks || []).map((b) => b.id));
	for (const b of existingBlocks) {
		if (!revBlockIds.has(b.id)) await pageRef.collection('blocks').doc(b.id).delete();
	}
	for (const b of snap.blocks || []) {
		await pageRef.collection('blocks').doc(b.id).set({
			...b,
			status: republish ? 'published' : 'draft',
			updatedAt: timestamp
		});
	}

	if (republish) {
		await db.collection(COLLECTIONS.PUBLISHED_PAGES).doc(storageKey).set({
			...snap,
			publishedAt: timestamp,
			publishedBy: actor?.name || actor?.email || actor?.uid
		});
		const purgeFn = deps.purgeEdgeCache || purgeEdgeCache;
		await purgeFn([`page:${storageKey}`, 'pages:index']);
	}

	await logAudit(db, {
		actor,
		action: 'page.rollback',
		targetType: 'page',
		targetId: pageId,
		summary: `Rolled back to revision ${revisionId}`
	});

	return { pageId, revisionId, republished: republish };
}
