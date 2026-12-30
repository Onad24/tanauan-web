import { json } from '@sveltejs/kit';
import { COLLECTIONS, getCmsDb } from '$lib/cms/db.js';

/**
 * Returns the number of scheduled/submitted licensing requests for a given YYYY-MM-DD date.
 * Reads from Firestore `licensing_requests` instead of a mock deterministic hash.
 */
export async function GET({ url }) {
	const date = url.searchParams.get('date');
	if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
		return json({ error: 'Valid date query param (YYYY-MM-DD) is required' }, { status: 400 });
	}

	try {
		const db = await getCmsDb();
		const snap = await db
			.collection(COLLECTIONS.LICENSING_REQUESTS)
			.where('preferredDate', '==', date)
			.get();

		const activeCount = snap.docs.filter((d) => d.data().status !== 'cancelled').length;
		return json({ date, count: activeCount });
	} catch (err) {
		console.error('GET /api/licensing/schedules error:', err?.message || err);
		return json({ error: 'Unable to check schedule availability' }, { status: 500 });
	}
}
