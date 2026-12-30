import { json } from '@sveltejs/kit';
import { requireCmsAuth, isCmsAuthError, canEditOffice } from '$lib/cms/auth.js';
import { COLLECTIONS, getCmsDb, getDocData, nowIso, serializeTimestamps } from '$lib/cms/db.js';
import { normalizeOfficeId } from '$lib/cms/officeIds.js';
import { StaffSchema } from '$lib/cms/schemas/entities.js';
import { logAudit } from '$lib/cms/publisher.js';

// GET /api/admin/cms/staff?officeId=...
export async function GET(event) {
	const actor = await requireCmsAuth(event);
	if (isCmsAuthError(actor)) return actor;

	const rawOffice = event.url.searchParams.get('officeId') || actor.officeId || '';
	const officeId = rawOffice ? normalizeOfficeId(rawOffice) : null;
	if (officeId && !canEditOffice(actor, officeId)) {
		return json({ error: 'Forbidden' }, { status: 403 });
	}

	try {
		const db = await getCmsDb();
		let q = db.collection(COLLECTIONS.STAFF);
		if (officeId) {
			q = q.where('officeId', '==', officeId);
		} else if (!actor.isSuperAdmin && !actor.isInformationOfficer) {
			return json({ error: 'officeId is required' }, { status: 400 });
		}

		const snap = await q.get();
		const staff = snap.docs
			.map((d) => ({ id: d.id, ...serializeTimestamps(d.data()) }))
			.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
		return json({ staff });
	} catch (err) {
		console.error('GET /api/admin/cms/staff error:', err?.message || err);
		return json({ error: 'Unable to load staff' }, { status: 500 });
	}
}

// POST /api/admin/cms/staff
export async function POST(event) {
	const actor = await requireCmsAuth(event);
	if (isCmsAuthError(actor)) return actor;

	let body;
	try {
		body = await event.request.json();
	} catch {
		return json({ error: 'Invalid JSON body' }, { status: 400 });
	}

	const officeId = normalizeOfficeId(body.officeId || actor.officeId);
	if (!officeId) return json({ error: 'Valid officeId is required' }, { status: 400 });
	if (!canEditOffice(actor, officeId)) return json({ error: 'Forbidden' }, { status: 403 });

	const id = body.id || `${officeId}_staff_${Date.now()}`;
	const timestamp = nowIso();
	const parsed = StaffSchema.safeParse({
		...body,
		id,
		officeId,
		schemaVersion: 1,
		updatedBy: actor.name || actor.email || actor.uid,
		createdAt: timestamp,
		updatedAt: timestamp
	});
	if (!parsed.success) {
		return json({ error: 'Validation failed', details: parsed.error.issues }, { status: 400 });
	}

	try {
		const db = await getCmsDb();
		await db.collection(COLLECTIONS.STAFF).doc(id).set(parsed.data);
		await logAudit(db, {
			actor,
			action: 'staff.create',
			targetType: 'staff',
			targetId: id,
			officeId,
			summary: `Added staff ${parsed.data.name}`
		});
		return json({ staff: parsed.data }, { status: 201 });
	} catch (err) {
		console.error('POST /api/admin/cms/staff error:', err?.message || err);
		return json({ error: 'Unable to create staff record' }, { status: 500 });
	}
}

// PUT /api/admin/cms/staff
export async function PUT(event) {
	const actor = await requireCmsAuth(event);
	if (isCmsAuthError(actor)) return actor;

	let body;
	try {
		body = await event.request.json();
	} catch {
		return json({ error: 'Invalid JSON body' }, { status: 400 });
	}
	if (!body.id) return json({ error: 'id is required' }, { status: 400 });

	try {
		const db = await getCmsDb();
		const ref = db.collection(COLLECTIONS.STAFF).doc(body.id);
		const existing = await getDocData(ref);
		if (!existing) return json({ error: 'Staff record not found' }, { status: 404 });
		if (!canEditOffice(actor, existing.officeId)) {
			return json({ error: 'Forbidden' }, { status: 403 });
		}

		const parsed = StaffSchema.safeParse({
			...existing,
			...body,
			id: existing.id,
			officeId: existing.officeId,
			updatedBy: actor.name || actor.email || actor.uid,
			updatedAt: nowIso()
		});
		if (!parsed.success) {
			return json({ error: 'Validation failed', details: parsed.error.issues }, { status: 400 });
		}

		await ref.set(parsed.data);
		await logAudit(db, {
			actor,
			action: 'staff.update',
			targetType: 'staff',
			targetId: existing.id,
			officeId: existing.officeId,
			summary: `Updated staff ${parsed.data.name}`
		});
		return json({ staff: parsed.data });
	} catch (err) {
		console.error('PUT /api/admin/cms/staff error:', err?.message || err);
		return json({ error: 'Unable to update staff record' }, { status: 500 });
	}
}

// DELETE /api/admin/cms/staff
export async function DELETE(event) {
	const actor = await requireCmsAuth(event);
	if (isCmsAuthError(actor)) return actor;

	let body;
	try {
		body = await event.request.json();
	} catch {
		return json({ error: 'Invalid JSON body' }, { status: 400 });
	}
	if (!body.id) return json({ error: 'id is required' }, { status: 400 });

	try {
		const db = await getCmsDb();
		const ref = db.collection(COLLECTIONS.STAFF).doc(body.id);
		const existing = await getDocData(ref);
		if (!existing) return json({ error: 'Staff record not found' }, { status: 404 });
		if (!canEditOffice(actor, existing.officeId)) {
			return json({ error: 'Forbidden' }, { status: 403 });
		}

		await ref.delete();
		await logAudit(db, {
			actor,
			action: 'staff.delete',
			targetType: 'staff',
			targetId: existing.id,
			officeId: existing.officeId,
			summary: `Removed staff ${existing.name}`
		});
		return json({ ok: true, id: body.id });
	} catch (err) {
		console.error('DELETE /api/admin/cms/staff error:', err?.message || err);
		return json({ error: 'Unable to delete staff record' }, { status: 500 });
	}
}
