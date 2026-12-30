import { json } from '@sveltejs/kit';
import { requireCmsAuth, isCmsAuthError, canManageGlobal, canReviewGlobal } from '$lib/cms/auth.js';
import { COLLECTIONS, CmsError, getCmsDb, getDocData, listDocs, nowIso } from '$lib/cms/db.js';
import { PageCoreSchema } from '$lib/cms/schemas/entities.js';
import { assemblePageDraft, logAudit } from '$lib/cms/publisher.js';

// GET /api/admin/cms/pages/[pageId]
export async function GET(event) {
	const actor = await requireCmsAuth(event);
	if (isCmsAuthError(actor)) return actor;
	if (!canReviewGlobal(actor)) {
		return json({ error: 'Forbidden' }, { status: 403 });
	}

	try {
		const db = await getCmsDb();
		const draft = await assemblePageDraft(db, event.params.pageId);
		const revisions = (
			await listDocs(db.collection(COLLECTIONS.PAGES).doc(event.params.pageId).collection('revisions'))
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
		console.error('GET /api/admin/cms/pages/[pageId] error:', err?.message || err);
		return json({ error: 'Unable to load page draft' }, { status: 500 });
	}
}

// PUT /api/admin/cms/pages/[pageId]
export async function PUT(event) {
	const actor = await requireCmsAuth(event);
	if (isCmsAuthError(actor)) return actor;
	if (!canReviewGlobal(actor)) {
		return json({ error: 'Forbidden' }, { status: 403 });
	}

	let body;
	try {
		body = await event.request.json();
	} catch {
		return json({ error: 'Invalid JSON body' }, { status: 400 });
	}

	try {
		const db = await getCmsDb();
		const ref = db.collection(COLLECTIONS.PAGES).doc(event.params.pageId);
		const existing = await getDocData(ref);
		if (!existing) return json({ error: 'Page not found' }, { status: 404 });

		const parsed = PageCoreSchema.safeParse({
			...existing,
			...body,
			pageId: existing.pageId,
			publishedRevisionId: existing.publishedRevisionId ?? null,
			workflowStatus: 'draft',
			updatedBy: actor.name || actor.email || actor.uid,
			updatedAt: nowIso()
		});
		if (!parsed.success) {
			return json({ error: 'Validation failed', details: parsed.error.issues }, { status: 400 });
		}

		await ref.set(parsed.data);
		await logAudit(db, {
			actor,
			action: 'page.update_draft',
			targetType: 'page',
			targetId: existing.pageId,
			summary: `Updated page ${parsed.data.slug}`
		});
		return json({ page: parsed.data });
	} catch (err) {
		console.error('PUT /api/admin/cms/pages/[pageId] error:', err?.message || err);
		return json({ error: 'Unable to update page draft' }, { status: 500 });
	}
}

// DELETE /api/admin/cms/pages/[pageId] (super_admin only)
export async function DELETE(event) {
	const actor = await requireCmsAuth(event);
	if (isCmsAuthError(actor)) return actor;
	if (!canManageGlobal(actor)) {
		return json({ error: 'Forbidden: super_admin only' }, { status: 403 });
	}

	try {
		const db = await getCmsDb();
		await db.collection(COLLECTIONS.PAGES).doc(event.params.pageId).delete();
		await logAudit(db, {
			actor,
			action: 'page.delete',
			targetType: 'page',
			targetId: event.params.pageId
		});
		return json({ ok: true, pageId: event.params.pageId });
	} catch (err) {
		console.error('DELETE /api/admin/cms/pages/[pageId] error:', err?.message || err);
		return json({ error: 'Unable to delete page' }, { status: 500 });
	}
}
