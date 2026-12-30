import { json } from '@sveltejs/kit';
import { COLLECTIONS, getCmsDb, listDocs } from '$lib/cms/db.js';
import { publicCacheHeaders } from '$lib/cms/cache.js';

// GET /api/cms/offices
// Returns summaries of all published offices (read from materialized `published_offices`).
export async function GET() {
	try {
		const db = await getCmsDb();
		const snapshots = await listDocs(db.collection(COLLECTIONS.PUBLISHED_OFFICES));
		const offices = snapshots
			.map((s) => ({
				officeId: s.officeId || s.id,
				slug: s.slug || s.office?.slug || s.id,
				name: s.office?.name || '',
				shortCode: s.office?.shortCode || '',
				category: s.office?.category || '',
				tagline: s.office?.tagline || '',
				layoutTemplate: s.office?.layoutTemplate || 'sister',
				charterSlug: s.office?.charterSlug ?? null,
				publishedAt: s.publishedAt || null
			}))
			.sort((a, b) => a.name.localeCompare(b.name));

		return json(
			{ offices },
			{ headers: publicCacheHeaders(['offices:index']) }
		);
	} catch (err) {
		console.error('GET /api/cms/offices error:', err?.message || err);
		return json({ error: 'Unable to load offices' }, { status: 500 });
	}
}
