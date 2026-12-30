import { json } from '@sveltejs/kit';
import {
	CMS_ROLES,
	canManageGlobal,
	isCmsAuthError,
	requireCmsAuth,
	syncUserCustomClaims
} from '$lib/cms/auth.js';
import { COLLECTIONS, getCmsDb, listDocs } from '$lib/cms/db.js';
import { normalizeOfficeId } from '$lib/cms/officeIds.js';
import { logAudit } from '$lib/cms/publisher.js';

// GET /api/admin/cms/users/claims — list CMS admin accounts & role assignments (super_admin only)
export async function GET(event) {
	const actor = await requireCmsAuth(event);
	if (isCmsAuthError(actor)) return actor;
	if (!canManageGlobal(actor)) {
		return json({ error: 'Forbidden: super_admin only' }, { status: 403 });
	}

	try {
		const db = await getCmsDb();
		const users = await listDocs(db.collection(COLLECTIONS.ADMIN_USERS));
		return json({ users });
	} catch (err) {
		console.error('GET /api/admin/cms/users/claims error:', err?.message || err);
		return json({ error: 'Unable to load admin accounts' }, { status: 500 });
	}
}

// POST /api/admin/cms/users/claims — assign role/office claims and sync Firebase Auth Custom Claims
export async function POST(event) {
	const actor = await requireCmsAuth(event);
	if (isCmsAuthError(actor)) return actor;
	if (!canManageGlobal(actor)) {
		return json({ error: 'Forbidden: super_admin only' }, { status: 403 });
	}

	let body;
	try {
		body = await event.request.json();
	} catch {
		return json({ error: 'Invalid JSON body' }, { status: 400 });
	}

	const { uid, role, officeId = null, assignedOfficeIds = [], email = '', name = '' } = body || {};
	if (!uid || !CMS_ROLES.includes(role)) {
		return json(
			{ error: `uid and valid role (${CMS_ROLES.join(' | ')}) are required` },
			{ status: 400 }
		);
	}

	if (role === 'office_editor') {
		const normalized = normalizeOfficeId(officeId);
		if (!normalized) {
			return json({ error: 'Valid officeId is required for office_editor' }, { status: 400 });
		}
	}

	try {
		const db = await getCmsDb();
		const claims = await syncUserCustomClaims(uid, {
			role,
			officeId,
			assignedOfficeIds,
			email,
			name
		});
		await logAudit(db, {
			actor,
			action: 'user.sync_claims',
			targetType: 'admin_user',
			targetId: uid,
			officeId: claims.officeId,
			summary: `Assigned role ${role} (office: ${claims.officeId || claims.assignedOfficeIds.join(',') || 'all'})`
		});
		return json({ ok: true, uid, claims });
	} catch (err) {
		console.error('POST /api/admin/cms/users/claims error:', err?.message || err);
		return json({ error: err?.message || 'Failed to sync custom claims' }, { status: 500 });
	}
}
