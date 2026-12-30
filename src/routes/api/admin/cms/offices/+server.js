import { json } from '@sveltejs/kit';
import { requireCmsAuth, isCmsAuthError, canAccessOfficeScope, canManageGlobal } from '$lib/cms/auth.js';
import { COLLECTIONS, getCmsDb, listDocs, nowIso } from '$lib/cms/db.js';
import { CANONICAL_OFFICES, normalizeOfficeId } from '$lib/cms/officeIds.js';
import { OfficeCoreSchema } from '$lib/cms/schemas/entities.js';
import { logAudit } from '$lib/cms/publisher.js';

// GET /api/admin/cms/offices — list offices visible to the caller's role/scope
export async function GET(event) {
	const actor = await requireCmsAuth(event);
	if (isCmsAuthError(actor)) return actor;

	try {
		const db = await getCmsDb();
		const docs = await listDocs(db.collection(COLLECTIONS.OFFICES));
		const byId = new Map(docs.map((d) => [d.officeId || d.id, d]));

		const offices = CANONICAL_OFFICES.filter((meta) => canAccessOfficeScope(actor, meta.officeId)).map(
			(meta) => {
				const saved = byId.get(meta.officeId);
				return {
					officeId: meta.officeId,
					routeDir: meta.routeDir,
					charterSlug: meta.charterSlug,
					layoutTemplate: meta.layoutTemplate,
					name: saved?.name || meta.displayName,
					seeded: Boolean(saved),
					workflowStatus: saved?.workflowStatus || 'unseeded',
					publishedRevisionId: saved?.publishedRevisionId || null,
					updatedAt: saved?.updatedAt || null,
					updatedBy: saved?.updatedBy || null,
					review: saved?.review || null
				};
			}
		);

		return json({ offices });
	} catch (err) {
		console.error('GET /api/admin/cms/offices error:', err?.message || err);
		return json({ error: 'Unable to load offices' }, { status: 500 });
	}
}

// POST /api/admin/cms/offices — initialize/create an office record (super_admin only)
export async function POST(event) {
	const actor = await requireCmsAuth(event);
	if (isCmsAuthError(actor)) return actor;
	if (!canManageGlobal(actor)) {
		return json({ error: 'Forbidden: super_admin only' }, { status: 403 });
	}

	let body;
	try {
		body = await event.request.json();
	} catch {
		return json({ error: 'Invalid JSON body' }, { status: 400 });
	}

	const officeId = normalizeOfficeId(body.officeId || body.slug || body.name);
	if (!officeId) {
		return json({ error: 'Valid officeId or canonical office name is required' }, { status: 400 });
	}

	const timestamp = nowIso();
	const parsed = OfficeCoreSchema.safeParse({
		...body,
		officeId,
		slug: body.slug || officeId,
		workflowStatus: 'draft',
		schemaVersion: 1,
		updatedBy: actor.name || actor.email,
		createdAt: timestamp,
		updatedAt: timestamp
	});

	if (!parsed.success) {
		return json({ error: 'Validation failed', details: parsed.error.issues }, { status: 400 });
	}

	try {
		const db = await getCmsDb();
		await db.collection(COLLECTIONS.OFFICES).doc(officeId).set(parsed.data, { merge: true });
		await logAudit(db, {
			actor,
			action: 'office.create',
			targetType: 'office',
			targetId: officeId,
			officeId,
			summary: `Initialized office ${parsed.data.name}`
		});
		return json({ office: parsed.data }, { status: 201 });
	} catch (err) {
		console.error('POST /api/admin/cms/offices error:', err?.message || err);
		return json({ error: 'Unable to create office' }, { status: 500 });
	}
}
