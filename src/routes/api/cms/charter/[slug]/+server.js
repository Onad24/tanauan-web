import { json } from '@sveltejs/kit';
import { getOfficeMeta } from '$lib/cms/officeIds.js';
import { COLLECTIONS, getCmsDb, getDocData } from '$lib/cms/db.js';
import { publicCacheHeaders } from '$lib/cms/cache.js';

// GET /api/cms/charter/[slug]
// Returns the materialized Citizen's Charter services for a single office.
export async function GET({ params }) {
	const rawSlug = decodeURIComponent(params.slug || '');
	const meta = getOfficeMeta(rawSlug);
	const charterSlug = meta?.charterSlug || rawSlug;

	try {
		const db = await getCmsDb();
		let doc = await getDocData(db.collection(COLLECTIONS.PUBLISHED_CHARTER).doc(charterSlug));
		if (!doc && rawSlug !== charterSlug) {
			doc = await getDocData(db.collection(COLLECTIONS.PUBLISHED_CHARTER).doc(rawSlug));
		}

		if (!doc) {
			return json({ error: 'Charter not yet published in CMS', slug: rawSlug }, { status: 404 });
		}

		return json(doc, {
			headers: publicCacheHeaders([`charter:${charterSlug}`, 'charter:index'])
		});
	} catch (err) {
		console.error(`GET /api/cms/charter/${rawSlug} error:`, err?.message || err);
		return json({ error: 'Unable to load Citizen\'s Charter' }, { status: 500 });
	}
}
