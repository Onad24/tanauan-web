import { json } from '@sveltejs/kit';
import { COLLECTIONS, getCmsDb, getDocData } from '$lib/cms/db.js';
import { assemblePageDraft, verifyPreviewToken } from '$lib/cms/publisher.js';
import { publicCacheHeaders } from '$lib/cms/cache.js';

// GET /api/cms/pages/[...slug]
// Serves published non-office pages (home, history, tourism/pasaka-festival, faq, etc.).
export async function GET({ params, url }) {
	const rawSlug = decodeURIComponent(params.slug || '').replace(/^\/+|\/+$/g, '').toLowerCase();
	if (!rawSlug) {
		return json({ error: 'Page slug is required' }, { status: 400 });
	}

	const storageKey = rawSlug.replace(/\//g, '__');
	const previewToken = url.searchParams.get('preview');

	try {
		const db = await getCmsDb();

		if (previewToken) {
			const verified = await verifyPreviewToken(previewToken, {
				targetType: 'page',
				targetId: storageKey
			});
			if (!verified) {
				return json({ error: 'Invalid or expired preview token' }, { status: 401 });
			}
			const draft = await assemblePageDraft(db, storageKey);
			return json(
				{ preview: true, slug: rawSlug, ...draft },
				{ headers: { 'Cache-Control': 'private, no-store' } }
			);
		}

		const snapshot = await getDocData(db.collection(COLLECTIONS.PUBLISHED_PAGES).doc(storageKey));
		if (!snapshot) {
			return json(
				{ error: 'Page not yet published in CMS', slug: rawSlug },
				{ status: 404, headers: { 'Cache-Control': 'public, max-age=30' } }
			);
		}

		return json(snapshot, {
			headers: publicCacheHeaders([`page:${storageKey}`, 'pages:index'])
		});
	} catch (err) {
		console.error(`GET /api/cms/pages/${rawSlug} error:`, err?.message || err);
		return json({ error: 'Unable to load page' }, { status: 500 });
	}
}
