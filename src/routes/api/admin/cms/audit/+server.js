import { json } from '@sveltejs/kit';
import { requireCmsAuth, isCmsAuthError, canReviewGlobal } from '$lib/cms/auth.js';
import { COLLECTIONS, getCmsDb, serializeTimestamps } from '$lib/cms/db.js';
import { normalizeOfficeId } from '$lib/cms/officeIds.js';

// GET /api/admin/cms/audit?officeId=&limit=50
export async function GET(event) {
	const actor = await requireCmsAuth(event);
	if (isCmsAuthError(actor)) return actor;
	if (!canReviewGlobal(actor)) {
		return json({ error: 'Forbidden: Information Officer or Super Admin only' }, { status: 403 });
	}

	const rawOffice = event.url.searchParams.get('officeId') || '';
	const officeId = rawOffice ? normalizeOfficeId(rawOffice) || rawOffice : '';
	const limitParam = Number(event.url.searchParams.get('limit') || 50);
	const limit = Math.min(Math.max(Number.isFinite(limitParam) ? Math.floor(limitParam) : 50, 1), 200);

	try {
		const db = await getCmsDb();
		let q = db.collection(COLLECTIONS.AUDIT_LOGS);
		if (officeId) {
			q = q.where('officeId', '==', officeId);
		}
		const snap = await q.get();
		const logs = snap.docs
			.map((d) => ({ id: d.id, ...serializeTimestamps(d.data()) }))
			.sort((a, b) => String(b.timestamp || '').localeCompare(String(a.timestamp || '')))
			.slice(0, limit);

		return json({ logs });
	} catch (err) {
		console.error('GET /api/admin/cms/audit error:', err?.message || err);
		return json({ error: 'Unable to load audit logs' }, { status: 500 });
	}
}
