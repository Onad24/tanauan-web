import { json } from '@sveltejs/kit';
import { requireCmsAuth, isCmsAuthError, canApproveOffice, canReviewGlobal } from '$lib/cms/auth.js';
import { COLLECTIONS, getCmsDb, listDocs } from '$lib/cms/db.js';

// GET /api/admin/cms/review-queue
// Unified approval queue for Information Officers (PIO) and Super Admins.
export async function GET(event) {
	const actor = await requireCmsAuth(event);
	if (isCmsAuthError(actor)) return actor;
	if (!canReviewGlobal(actor)) {
		return json({ error: 'Forbidden: Information Officer or Super Admin only' }, { status: 403 });
	}

	try {
		const db = await getCmsDb();
		const [offices, pages, posts] = await Promise.all([
			listDocs(db.collection(COLLECTIONS.OFFICES)),
			listDocs(db.collection(COLLECTIONS.PAGES)),
			listDocs(db.collection(COLLECTIONS.POSTS))
		]);

		const pendingOffices = offices
			.filter(
				(o) =>
					o.workflowStatus === 'pending_review' &&
					canApproveOffice(actor, o.officeId || o.id)
			)
			.map((o) => ({
				type: 'office',
				id: o.officeId || o.id,
				title: o.name || o.officeId,
				officeId: o.officeId || o.id,
				submittedBy: o.review?.submittedBy || o.updatedBy || '',
				submittedAt: o.review?.submittedAt || o.updatedAt || null,
				reviewNote: o.review?.reviewNote || null
			}));

		const pendingPages = pages
			.filter((p) => p.workflowStatus === 'pending_review')
			.map((p) => ({
				type: 'page',
				id: p.pageId || p.id,
				title: p.title || p.slug,
				slug: p.slug,
				submittedBy: p.review?.submittedBy || p.updatedBy || '',
				submittedAt: p.review?.submittedAt || p.updatedAt || null,
				reviewNote: p.review?.reviewNote || null
			}));

		const pendingPosts = posts
			.filter((p) => p.status === 'pending')
			.map((p) => ({
				type: 'post',
				id: p.id,
				title: p.header || 'Untitled post',
				officeId: p.officeId || p.department || '',
				submittedBy: p.submittedBy || '',
				submittedAt: p.date_added || null
			}));

		return json({
			counts: {
				offices: pendingOffices.length,
				pages: pendingPages.length,
				posts: pendingPosts.length,
				total: pendingOffices.length + pendingPages.length + pendingPosts.length
			},
			offices: pendingOffices,
			pages: pendingPages,
			posts: pendingPosts
		});
	} catch (err) {
		console.error('GET /api/admin/cms/review-queue error:', err?.message || err);
		return json({ error: 'Unable to load review queue' }, { status: 500 });
	}
}
