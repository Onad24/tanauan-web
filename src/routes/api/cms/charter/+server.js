import { json } from '@sveltejs/kit';
import { COLLECTIONS, getCmsDb, getDocData } from '$lib/cms/db.js';
import { publicCacheHeaders } from '$lib/cms/cache.js';

// GET /api/cms/charter
// Returns the materialized Citizen's Charter index across all published offices.
export async function GET() {
	try {
		const db = await getCmsDb();
		const indexDoc = await getDocData(db.collection(COLLECTIONS.PUBLISHED_CHARTER).doc('_index'));
		if (!indexDoc) {
			return json(
				{ offices: [], updatedAt: null },
				{ headers: publicCacheHeaders(['charter:index'], { sMaxAge: 60 }) }
			);
		}
		const offices = Object.values(indexDoc.offices || {}).sort((a, b) =>
			String(a.officeName || '').localeCompare(String(b.officeName || ''))
		);
		return json(
			{ offices, updatedAt: indexDoc.updatedAt || null },
			{ headers: publicCacheHeaders(['charter:index']) }
		);
	} catch (err) {
		console.error('GET /api/cms/charter error:', err?.message || err);
		return json({ error: 'Unable to load Citizen\'s Charter index' }, { status: 500 });
	}
}
