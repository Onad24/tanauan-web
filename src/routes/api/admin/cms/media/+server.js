import { json } from '@sveltejs/kit';
import { requireCmsAuth, isCmsAuthError, canEditOffice } from '$lib/cms/auth.js';
import { COLLECTIONS, CmsError, getCmsDb, getDocData, serializeTimestamps } from '$lib/cms/db.js';
import { normalizeOfficeId } from '$lib/cms/officeIds.js';
import { createSignedUpload, deleteMediaAsset, registerMediaAsset } from '$lib/cms/media.js';

// GET /api/admin/cms/media?officeId=...
export async function GET(event) {
	const actor = await requireCmsAuth(event);
	if (isCmsAuthError(actor)) return actor;

	const rawOffice = event.url.searchParams.get('officeId') || '';
	const officeId = rawOffice ? normalizeOfficeId(rawOffice) || rawOffice : null;
	if (officeId && officeId !== 'global' && !canEditOffice(actor, officeId)) {
		return json({ error: 'Forbidden' }, { status: 403 });
	}

	try {
		const db = await getCmsDb();
		let q = db.collection(COLLECTIONS.MEDIA_ASSETS);
		if (officeId) {
			q = q.where('officeId', '==', officeId);
		} else if (!actor.isSuperAdmin && !actor.isInformationOfficer) {
			q = q.where('officeId', '==', actor.officeId || '__none__');
		}
		const snap = await q.get();
		const assets = snap.docs
			.map((d) => ({ id: d.id, ...serializeTimestamps(d.data()) }))
			.sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
		return json({ assets });
	} catch (err) {
		console.error('GET /api/admin/cms/media error:', err?.message || err);
		return json({ error: 'Unable to load media assets' }, { status: 500 });
	}
}

// POST /api/admin/cms/media
// Body: { action: 'sign_upload' | 'register', ... }
export async function POST(event) {
	const actor = await requireCmsAuth(event);
	if (isCmsAuthError(actor)) return actor;

	let body;
	try {
		body = await event.request.json();
	} catch {
		return json({ error: 'Invalid JSON body' }, { status: 400 });
	}

	const officeId = body.officeId === 'global'
		? 'global'
		: normalizeOfficeId(body.officeId || actor.officeId) || 'global';

	if (officeId === 'global' && !actor.isSuperAdmin && !actor.isInformationOfficer) {
		return json({ error: 'Forbidden: global media requires Information Officer or Super Admin' }, { status: 403 });
	}
	if (officeId !== 'global' && !canEditOffice(actor, officeId)) {
		return json({ error: 'Forbidden: outside your assigned office scope' }, { status: 403 });
	}

	try {
		if (body.action === 'sign_upload') {
			const signed = await createSignedUpload({
				officeId,
				bucket: body.bucket || 'assets',
				fileName: body.fileName,
				mimeType: body.mimeType,
				sizeBytes: body.sizeBytes
			});
			return json(signed);
		}

		if (body.action === 'register') {
			const db = await getCmsDb();
			const asset = await registerMediaAsset(db, { ...body, officeId }, actor);
			return json({ asset }, { status: 201 });
		}

		return json({ error: 'action must be "sign_upload" or "register"' }, { status: 400 });
	} catch (err) {
		if (err instanceof CmsError) {
			return json({ error: err.message, details: err.details }, { status: err.status });
		}
		console.error('POST /api/admin/cms/media error:', err?.message || err);
		return json({ error: 'Media operation failed' }, { status: 500 });
	}
}

// DELETE /api/admin/cms/media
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
		const existing = await getDocData(db.collection(COLLECTIONS.MEDIA_ASSETS).doc(body.id));
		if (!existing) return json({ error: 'Media asset not found' }, { status: 404 });

		if (existing.officeId === 'global' && !actor.isSuperAdmin && !actor.isInformationOfficer) {
			return json({ error: 'Forbidden' }, { status: 403 });
		}
		if (existing.officeId !== 'global' && !canEditOffice(actor, existing.officeId)) {
			return json({ error: 'Forbidden' }, { status: 403 });
		}

		const result = await deleteMediaAsset(db, body.id, actor);
		return json(result);
	} catch (err) {
		if (err instanceof CmsError) {
			return json({ error: err.message, details: err.details }, { status: err.status });
		}
		console.error('DELETE /api/admin/cms/media error:', err?.message || err);
		return json({ error: 'Unable to delete media asset' }, { status: 500 });
	}
}
