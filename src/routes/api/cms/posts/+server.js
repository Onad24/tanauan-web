import { json } from '@sveltejs/kit';
import { normalizeOfficeId } from '$lib/cms/officeIds.js';
import { COLLECTIONS, getCmsDb, serializeTimestamps } from '$lib/cms/db.js';
import { publicCacheHeaders } from '$lib/cms/cache.js';

// GET /api/cms/posts?officeId=&type=&limit=&cursor=
// Cursor-paginated feed of approved/published posts only (never leaks pending/rejected drafts).
export async function GET({ url }) {
	const rawOffice = url.searchParams.get('officeId') || url.searchParams.get('department') || '';
	const officeId = rawOffice ? normalizeOfficeId(rawOffice) || rawOffice : '';
	const type = url.searchParams.get('type') || '';
	const limitParam = Number(url.searchParams.get('limit') || 12);
	const pageSize = Math.min(Math.max(Number.isFinite(limitParam) ? Math.floor(limitParam) : 12, 1), 50);
	const cursor = url.searchParams.get('cursor') || '';

	try {
		const db = await getCmsDb();
		let query = db.collection(COLLECTIONS.POSTS);
		if (officeId) {
			query = query.where('officeId', '==', officeId);
		}
		if (type) {
			query = query.where('type', '==', type);
		}

		// Filter to approved posts and sort newest first.
		// Using in-memory fallback sort if composite index isn't deployed yet on legacy docs.
		const snap = await query.get();
		let posts = snap.docs
			.map((d) => ({ id: d.id, ...serializeTimestamps(d.data()) }))
			.filter((p) => !p.status || p.status === 'approved' || p.status === 'published')
			.sort((a, b) => {
				const da = new Date(a.publishedAt || a.date_added || 0).getTime();
				const dbTime = new Date(b.publishedAt || b.date_added || 0).getTime();
				return dbTime - da;
			});

		if (cursor) {
			const idx = posts.findIndex((p) => p.id === cursor);
			if (idx >= 0) posts = posts.slice(idx + 1);
		}

		const slice = posts.slice(0, pageSize);
		const nextCursor = posts.length > pageSize ? slice[slice.length - 1]?.id || null : null;

		const tags = ['posts:index'];
		if (officeId) tags.push(`posts:${officeId}`);

		return json(
			{ posts: slice, nextCursor, hasMore: Boolean(nextCursor) },
			{ headers: publicCacheHeaders(tags, { sMaxAge: 120, staleWhileRevalidate: 600 }) }
		);
	} catch (err) {
		console.error('GET /api/cms/posts error:', err?.message || err);
		return json({ error: 'Unable to load posts' }, { status: 500 });
	}
}
