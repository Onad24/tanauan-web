import { json } from '@sveltejs/kit';
import { requireCmsAuth, isCmsAuthError, canEditOffice } from '$lib/cms/auth.js';
import { CmsError, getCmsDb } from '$lib/cms/db.js';
import { normalizeOfficeId } from '$lib/cms/officeIds.js';
import {
	createPreviewToken,
	publishOffice,
	rejectOfficeReview,
	rollbackOffice,
	submitOfficeForReview
} from '$lib/cms/publisher.js';

// POST /api/admin/cms/offices/[officeId]/workflow
// Body: { action: 'submit' | 'publish' | 'reject' | 'rollback' | 'preview_token', ... }
export async function POST(event) {
	const actor = await requireCmsAuth(event);
	if (isCmsAuthError(actor)) return actor;

	const officeId = normalizeOfficeId(event.params.officeId);
	if (!officeId) return json({ error: 'Unknown officeId' }, { status: 404 });

	let body;
	try {
		body = await event.request.json();
	} catch {
		return json({ error: 'Invalid JSON body' }, { status: 400 });
	}

	const { action } = body || {};

	try {
		if (action === 'preview_token') {
			if (!canEditOffice(actor, officeId)) {
				return json({ error: 'Forbidden' }, { status: 403 });
			}
			const token = await createPreviewToken({
				targetType: 'office',
				targetId: officeId,
				actorUid: actor.uid
			});
			return json({ token, previewUrl: `/api/cms/offices/${officeId}?preview=${token}` });
		}

		const db = await getCmsDb();

		if (action === 'submit') {
			const res = await submitOfficeForReview(db, { officeId, actor, note: body.note || '' });
			return json(res);
		}

		if (action === 'publish') {
			const snapshot = await publishOffice(db, { officeId, actor, summary: body.summary || '' });
			return json({ ok: true, revisionId: snapshot.revisionId, publishedAt: snapshot.publishedAt });
		}

		if (action === 'reject') {
			const res = await rejectOfficeReview(db, { officeId, actor, reason: body.reason || '' });
			return json(res);
		}

		if (action === 'rollback') {
			if (!body.revisionId) {
				return json({ error: 'revisionId is required' }, { status: 400 });
			}
			const res = await rollbackOffice(db, {
				officeId,
				revisionId: body.revisionId,
				actor,
				republish: body.republish !== false
			});
			return json(res);
		}

		return json({ error: `Unknown workflow action: ${action}` }, { status: 400 });
	} catch (err) {
		if (err instanceof CmsError) {
			return json({ error: err.message, details: err.details }, { status: err.status });
		}
		console.error(`POST /api/admin/cms/offices/${officeId}/workflow error:`, err?.message || err);
		return json({ error: 'Workflow action failed' }, { status: 500 });
	}
}
