import { json } from '@sveltejs/kit';
import { normalizeOfficeId } from '$lib/cms/officeIds.js';
import { COLLECTIONS, getCmsDb, getDocData } from '$lib/cms/db.js';
import { assembleOfficeDraft, verifyPreviewToken } from '$lib/cms/publisher.js';
import { publicCacheHeaders } from '$lib/cms/cache.js';

// GET /api/cms/offices/[slug]
// Public read endpoint serving ONE materialized snapshot (`published_offices/{officeId}`).
// Returns 404 when not yet published so SvelteKit routes fall back to static `content.js` during migration.
// Supports authenticated `?preview=<token>` for Information Officers / Editors to preview drafts.
export async function GET({ params, url }) {
	const rawSlug = decodeURIComponent(params.slug || '');
	const officeId = normalizeOfficeId(rawSlug);
	if (!officeId) {
		return json({ error: `Unknown office: ${rawSlug}` }, { status: 404 });
	}

	const previewToken = url.searchParams.get('preview');

	try {
		const db = await getCmsDb();

		if (previewToken) {
			const verified = await verifyPreviewToken(previewToken, {
				targetType: 'office',
				targetId: officeId
			});
			if (!verified) {
				return json({ error: 'Invalid or expired preview token' }, { status: 401 });
			}
			const draft = await assembleOfficeDraft(db, officeId);
			return json(
				{ preview: true, officeId, ...draft },
				{ headers: { 'Cache-Control': 'private, no-store' } }
			);
		}

		const snapshot = await getDocData(db.collection(COLLECTIONS.PUBLISHED_OFFICES).doc(officeId));
		if (!snapshot) {
			return json(
				{ error: 'Office not yet published in CMS', officeId },
				{ status: 404, headers: { 'Cache-Control': 'public, max-age=30' } }
			);
		}

		return json(snapshot, {
			headers: publicCacheHeaders([`office:${officeId}`, 'offices:index'])
		});
	} catch (err) {
		console.error(`GET /api/cms/offices/${rawSlug} error:`, err?.message || err);
		return json({ error: 'Unable to load office data' }, { status: 500 });
	}
}
