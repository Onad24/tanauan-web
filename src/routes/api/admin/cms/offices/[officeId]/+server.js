import { json } from '@sveltejs/kit';
import { requireCmsAuth, isCmsAuthError, canEditOffice } from '$lib/cms/auth.js';
import { COLLECTIONS, CmsError, getCmsDb, getDocData, listDocs, nowIso } from '$lib/cms/db.js';
import { normalizeOfficeId } from '$lib/cms/officeIds.js';
import { OfficeCoreSchema } from '$lib/cms/schemas/entities.js';
import { assembleOfficeDraft, logAudit } from '$lib/cms/publisher.js';

// GET /api/admin/cms/offices/[officeId] — full draft bundle + recent revisions
export async function GET(event) {
	const actor = await requireCmsAuth(event);
	if (isCmsAuthError(actor)) return actor;

	const officeId = normalizeOfficeId(event.params.officeId);
	if (!officeId) return json({ error: 'Unknown officeId' }, { status: 404 });
	if (!canEditOffice(actor, officeId)) {
		return json({ error: 'Forbidden: outside your assigned office scope' }, { status: 403 });
	}

	try {
		const db = await getCmsDb();
		const draft = await assembleOfficeDraft(db, officeId);
		const revisions = (
			await listDocs(db.collection(COLLECTIONS.OFFICES).doc(officeId).collection('revisions'))
		)
			.map(({ revisionId, publishedAt, publishedBy, summary }) => ({
				revisionId,
				publishedAt,
				publishedBy,
				summary
			}))
			.sort((a, b) => String(b.publishedAt || '').localeCompare(String(a.publishedAt || '')))
			.slice(0, 20);

		return json({ ...draft, revisions });
	} catch (err) {
		if (err instanceof CmsError) {
			return json({ error: err.message, details: err.details }, { status: err.status });
		}
		console.error(`GET /api/admin/cms/offices/${officeId} error:`, err?.message || err);
		return json({ error: 'Unable to load office draft' }, { status: 500 });
	}
}

// PUT /api/admin/cms/offices/[officeId] — update draft core metadata (never publishes live)
export async function PUT(event) {
	const actor = await requireCmsAuth(event);
	if (isCmsAuthError(actor)) return actor;

	const officeId = normalizeOfficeId(event.params.officeId);
	if (!officeId) return json({ error: 'Unknown officeId' }, { status: 404 });
	if (!canEditOffice(actor, officeId)) {
		return json({ error: 'Forbidden: outside your assigned office scope' }, { status: 403 });
	}

	let body;
	try {
		body = await event.request.json();
	} catch {
		return json({ error: 'Invalid JSON body' }, { status: 400 });
	}

	try {
		const db = await getCmsDb();
		const officeRef = db.collection(COLLECTIONS.OFFICES).doc(officeId);
		const existing = await getDocData(officeRef);
		if (!existing) {
			return json({ error: 'Office draft not found. Seed or create it first.' }, { status: 404 });
		}

		// Protect governance fields from being directly overwritten via PUT.
		const merged = {
			...existing,
			...body,
			officeId,
			publishedRevisionId: existing.publishedRevisionId ?? null,
			workflowStatus: 'draft',
			updatedBy: actor.name || actor.email || actor.uid,
			updatedAt: nowIso()
		};

		const parsed = OfficeCoreSchema.safeParse(merged);
		if (!parsed.success) {
			return json({ error: 'Validation failed', details: parsed.error.issues }, { status: 400 });
		}

		await officeRef.set(parsed.data);
		await logAudit(db, {
			actor,
			action: 'office.update_draft',
			targetType: 'office',
			targetId: officeId,
			officeId,
			summary: 'Updated office core draft metadata'
		});

		return json({ office: parsed.data });
	} catch (err) {
		console.error(`PUT /api/admin/cms/offices/${officeId} error:`, err?.message || err);
		return json({ error: 'Unable to update office draft' }, { status: 500 });
	}
}
