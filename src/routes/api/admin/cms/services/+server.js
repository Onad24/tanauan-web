import { json } from '@sveltejs/kit';
import { requireCmsAuth, isCmsAuthError, canEditOffice } from '$lib/cms/auth.js';
import { COLLECTIONS, getCmsDb, getDocData, nowIso, serializeTimestamps } from '$lib/cms/db.js';
import { normalizeOfficeId } from '$lib/cms/officeIds.js';
import { ServiceSchema } from '$lib/cms/schemas/entities.js';
import { logAudit } from '$lib/cms/publisher.js';

// GET /api/admin/cms/services?officeId=...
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
		let q = db.collection(COLLECTIONS.SERVICES);
		if (officeId) {
			q = q.where('officeId', '==', officeId);
		} else if (!actor.isSuperAdmin && !actor.isInformationOfficer) {
			return json({ error: 'officeId is required' }, { status: 400 });
		}

		const snap = await q.get();
		const services = snap.docs
			.map((d) => ({ id: d.id, ...serializeTimestamps(d.data()) }))
			.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
		return json({ services });
	} catch (err) {
		console.error('GET /api/admin/cms/services error:', err?.message || err);
		return json({ error: 'Unable to load services' }, { status: 500 });
	}
}

// POST /api/admin/cms/services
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

	const id = body.id || `${officeId}_${body.programId || Date.now()}`;
	const timestamp = nowIso();
	const parsed = ServiceSchema.safeParse({
		...body,
		id,
		officeId,
		programId: body.programId || id,
		status: 'draft',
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
		await db.collection(COLLECTIONS.SERVICES).doc(id).set(parsed.data);
		await logAudit(db, {
			actor,
			action: 'service.create',
			targetType: 'service',
			targetId: id,
			officeId,
			summary: `Created service ${parsed.data.title}`
		});
		return json({ service: parsed.data }, { status: 201 });
	} catch (err) {
		console.error('POST /api/admin/cms/services error:', err?.message || err);
		return json({ error: 'Unable to create service' }, { status: 500 });
	}
}

// PUT /api/admin/cms/services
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
		const ref = db.collection(COLLECTIONS.SERVICES).doc(body.id);
		const existing = await getDocData(ref);
		if (!existing) return json({ error: 'Service not found' }, { status: 404 });
		if (!canEditOffice(actor, existing.officeId)) {
			return json({ error: 'Forbidden' }, { status: 403 });
		}

		const parsed = ServiceSchema.safeParse({
			...existing,
			...body,
			id: existing.id,
			officeId: existing.officeId,
			status: 'draft',
			updatedBy: actor.name || actor.email || actor.uid,
			updatedAt: nowIso()
		});
		if (!parsed.success) {
			return json({ error: 'Validation failed', details: parsed.error.issues }, { status: 400 });
		}

		await ref.set(parsed.data);
		await logAudit(db, {
			actor,
			action: 'service.update',
			targetType: 'service',
			targetId: existing.id,
			officeId: existing.officeId,
			summary: `Updated service ${parsed.data.title}`
		});
		return json({ service: parsed.data });
	} catch (err) {
		console.error('PUT /api/admin/cms/services error:', err?.message || err);
		return json({ error: 'Unable to update service' }, { status: 500 });
	}
}

// DELETE /api/admin/cms/services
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
		const ref = db.collection(COLLECTIONS.SERVICES).doc(body.id);
		const existing = await getDocData(ref);
		if (!existing) return json({ error: 'Service not found' }, { status: 404 });
		if (!canEditOffice(actor, existing.officeId)) {
			return json({ error: 'Forbidden' }, { status: 403 });
		}

		await ref.delete();
		await logAudit(db, {
			actor,
			action: 'service.delete',
			targetType: 'service',
			targetId: existing.id,
			officeId: existing.officeId,
			summary: `Deleted service ${existing.title}`
		});
		return json({ ok: true, id: body.id });
	} catch (err) {
		console.error('DELETE /api/admin/cms/services error:', err?.message || err);
		return json({ error: 'Unable to delete service' }, { status: 500 });
	}
}
