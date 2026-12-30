import { json } from '@sveltejs/kit';
import { requireCmsAuth, isCmsAuthError, canAccessOfficeScope } from '$lib/cms/auth.js';
import { COLLECTIONS, getCmsDb, getDocData, nowIso, serializeTimestamps } from '$lib/cms/db.js';
import { normalizeOfficeId } from '$lib/cms/officeIds.js';

const SURVEY_STATUSES = ['new', 'reviewed', 'archived'];
const LICENSING_STATUSES = ['new', 'scheduled', 'completed', 'cancelled'];

// GET /api/admin/cms/submissions?kind=survey|licensing&officeId=...
export async function GET(event) {
	const actor = await requireCmsAuth(event);
	if (isCmsAuthError(actor)) return actor;

	const kind = event.url.searchParams.get('kind') || 'survey';
	const rawOffice = event.url.searchParams.get('officeId') || '';
	const officeId = rawOffice ? normalizeOfficeId(rawOffice) || rawOffice : null;

	try {
		const db = await getCmsDb();
		if (kind === 'licensing') {
			if (!canAccessOfficeScope(actor, 'licensing')) {
				return json({ error: 'Forbidden' }, { status: 403 });
			}
			const snap = await db.collection(COLLECTIONS.LICENSING_REQUESTS).get();
			const items = snap.docs
				.map((d) => ({ id: d.id, ...serializeTimestamps(d.data()) }))
				.sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
			return json({ kind, items });
		}

		let q = db.collection(COLLECTIONS.CITIZEN_SURVEYS);
		if (officeId) {
			if (!canAccessOfficeScope(actor, officeId)) {
				return json({ error: 'Forbidden' }, { status: 403 });
			}
			q = q.where('officeId', '==', officeId);
		} else if (!actor.isSuperAdmin && !actor.isInformationOfficer) {
			q = q.where('officeId', '==', actor.officeId || '__none__');
		}

		const snap = await q.get();
		const items = snap.docs
			.map((d) => ({ id: d.id, ...serializeTimestamps(d.data()) }))
			.sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
		return json({ kind: 'survey', items });
	} catch (err) {
		console.error('GET /api/admin/cms/submissions error:', err?.message || err);
		return json({ error: 'Unable to load submissions' }, { status: 500 });
	}
}

// PATCH /api/admin/cms/submissions — update status / internal notes
export async function PATCH(event) {
	const actor = await requireCmsAuth(event);
	if (isCmsAuthError(actor)) return actor;

	let body;
	try {
		body = await event.request.json();
	} catch {
		return json({ error: 'Invalid JSON body' }, { status: 400 });
	}
	const { kind = 'survey', id, status, notes } = body || {};
	if (!id) return json({ error: 'id is required' }, { status: 400 });

	const allowed = kind === 'licensing' ? LICENSING_STATUSES : SURVEY_STATUSES;
	if (status !== undefined && !allowed.includes(status)) {
		return json({ error: `Invalid status. Allowed: ${allowed.join(', ')}` }, { status: 400 });
	}

	const collection =
		kind === 'licensing' ? COLLECTIONS.LICENSING_REQUESTS : COLLECTIONS.CITIZEN_SURVEYS;

	try {
		const db = await getCmsDb();
		const ref = db.collection(collection).doc(id);
		const existing = await getDocData(ref);
		if (!existing) return json({ error: 'Submission not found' }, { status: 404 });

		const scopeOffice = kind === 'licensing' ? 'licensing' : existing.officeId;
		if (scopeOffice && !canAccessOfficeScope(actor, scopeOffice)) {
			return json({ error: 'Forbidden' }, { status: 403 });
		}
		if (!scopeOffice && !actor.isSuperAdmin && !actor.isInformationOfficer) {
			return json({ error: 'Forbidden' }, { status: 403 });
		}

		const update = { updatedAt: nowIso(), updatedBy: actor.name || actor.email || actor.uid };
		if (status !== undefined) update.status = status;
		if (typeof notes === 'string') update.notes = notes.slice(0, 1000);

		await ref.update(update);
		return json({ ok: true, id, ...update });
	} catch (err) {
		console.error('PATCH /api/admin/cms/submissions error:', err?.message || err);
		return json({ error: 'Unable to update submission' }, { status: 500 });
	}
}
