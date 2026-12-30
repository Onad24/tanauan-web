import { json } from '@sveltejs/kit';
import { requireCmsAuth, isCmsAuthError, canManageGlobal, canReviewGlobal } from '$lib/cms/auth.js';
import { COLLECTIONS, getCmsDb, listDocs, nowIso } from '$lib/cms/db.js';
import { PageCoreSchema } from '$lib/cms/schemas/entities.js';
import { logAudit } from '$lib/cms/publisher.js';

// GET /api/admin/cms/pages
export async function GET(event) {
	const actor = await requireCmsAuth(event);
	if (isCmsAuthError(actor)) return actor;
	if (!canReviewGlobal(actor)) {
		return json({ error: 'Forbidden: Information Officer or Super Admin only' }, { status: 403 });
	}

	try {
		const db = await getCmsDb();
		const pages = (await listDocs(db.collection(COLLECTIONS.PAGES))).sort((a, b) =>
			String(a.slug || '').localeCompare(String(b.slug || ''))
		);
		return json({ pages });
	} catch (err) {
		console.error('GET /api/admin/cms/pages error:', err?.message || err);
		return json({ error: 'Unable to load pages' }, { status: 500 });
	}
}

// POST /api/admin/cms/pages (super_admin only)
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

	const slug = String(body.slug || '').trim().replace(/^\/+|\/+$/g, '').toLowerCase();
	const pageId = body.pageId || slug.replace(/\//g, '__');
	const timestamp = nowIso();

	const parsed = PageCoreSchema.safeParse({
		...body,
		pageId,
		slug,
		workflowStatus: 'draft',
		schemaVersion: 1,
		updatedBy: actor.name || actor.email || actor.uid,
		createdAt: timestamp,
		updatedAt: timestamp
	});
	if (!parsed.success) {
		return json({ error: 'Validation failed', details: parsed.error.issues }, { status: 400 });
	}

	try {
		const db = await getCmsDb();
		await db.collection(COLLECTIONS.PAGES).doc(pageId).set(parsed.data);
		await logAudit(db, {
			actor,
			action: 'page.create',
			targetType: 'page',
			targetId: pageId,
			summary: `Created page ${parsed.data.slug}`
		});
		return json({ page: parsed.data }, { status: 201 });
	} catch (err) {
		console.error('POST /api/admin/cms/pages error:', err?.message || err);
		return json({ error: 'Unable to create page' }, { status: 500 });
	}
}
