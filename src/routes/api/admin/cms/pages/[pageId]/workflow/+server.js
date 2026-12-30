import { json } from '@sveltejs/kit';
import { requireCmsAuth, isCmsAuthError, canReviewGlobal } from '$lib/cms/auth.js';
import { CmsError, getCmsDb } from '$lib/cms/db.js';
import {
	createPreviewToken,
	publishPage,
	rejectPageReview,
	rollbackPage,
	submitPageForReview
} from '$lib/cms/publisher.js';

// POST /api/admin/cms/pages/[pageId]/workflow
export async function POST(event) {
	const actor = await requireCmsAuth(event);
	if (isCmsAuthError(actor)) return actor;
	if (!canReviewGlobal(actor)) return json({ error: 'Forbidden' }, { status: 403 });

	let body;
	try {
		body = await event.request.json();
	} catch {
		return json({ error: 'Invalid JSON body' }, { status: 400 });
	}

	const pageId = event.params.pageId;
	const { action } = body || {};

	try {
		if (action === 'preview_token') {
			const token = await createPreviewToken({
				targetType: 'page',
				targetId: pageId,
				actorUid: actor.uid
			});
			const slugPath = pageId.replace(/__/g, '/');
			return json({ token, previewUrl: `/api/cms/pages/${slugPath}?preview=${token}` });
		}

		const db = await getCmsDb();
		if (action === 'submit') {
			return json(await submitPageForReview(db, { pageId, actor, note: body.note || '' }));
		}
		if (action === 'publish') {
			const snap = await publishPage(db, { pageId, actor, summary: body.summary || '' });
			return json({ ok: true, revisionId: snap.revisionId, publishedAt: snap.publishedAt });
		}
		if (action === 'reject') {
			return json(await rejectPageReview(db, { pageId, actor, reason: body.reason || '' }));
		}
		if (action === 'rollback') {
			if (!body.revisionId) return json({ error: 'revisionId is required' }, { status: 400 });
			return json(
				await rollbackPage(db, {
					pageId,
					revisionId: body.revisionId,
					actor,
					republish: body.republish !== false
				})
			);
		}

		return json({ error: `Unknown workflow action: ${action}` }, { status: 400 });
	} catch (err) {
		if (err instanceof CmsError) {
			return json({ error: err.message, details: err.details }, { status: err.status });
		}
		console.error(`POST /api/admin/cms/pages/${pageId}/workflow error:`, err?.message || err);
		return json({ error: 'Page workflow action failed' }, { status: 500 });
	}
}
