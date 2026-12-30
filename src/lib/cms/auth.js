// CMS Authentication & RBAC via Firebase Auth Custom Claims.
// Governance model:
// - `office_editor`: Assigned person for one office; edits draft content and submits for review.
// - `information_officer`: Assigned PIO; reviews, approves/publishes, rejects, and rolls back.
// - `super_admin`: Full platform control including locked blocks, global pages, and role claims.
import { normalizeOfficeId } from './officeIds.js';
import { isCoreBlock } from './registry.js';
import { COLLECTIONS } from './db.js';

export const CMS_ROLES = ['office_editor', 'information_officer', 'super_admin'];

/**
 * Maps legacy `users` collection role/portalRole strings to canonical CMS roles.
 */
export function mapLegacyRole(role = '', portalRole = '') {
	const r = String(role || '').toLowerCase().trim();
	const p = String(portalRole || '').toLowerCase().trim();

	if (r === 'super admin' || p === 'super admin' || p === 'super_admin') {
		return 'super_admin';
	}
	if (
		p === 'information officer' ||
		p === 'information_officer' ||
		p === 'pio' ||
		r === 'information officer'
	) {
		return 'information_officer';
	}
	if (
		p === 'office_editor' ||
		p === 'department head' ||
		p === 'page designer' ||
		p === 'editor'
	) {
		return 'office_editor';
	}
	return null;
}

/**
 * Normalizes a resolved actor object so all predicates behave consistently.
 */
export function normalizeActor({
	uid,
	email = '',
	name = '',
	role = null,
	officeId = null,
	assignedOfficeIds = []
}) {
	const resolvedRole = CMS_ROLES.includes(role) ? role : null;
	const normalizedOffice = officeId ? normalizeOfficeId(officeId) ?? officeId : null;
	const normalizedAssigned = Array.isArray(assignedOfficeIds)
		? assignedOfficeIds.map((id) => (id === '*' ? '*' : normalizeOfficeId(id) ?? id))
		: [];

	if (resolvedRole === 'information_officer' && normalizedAssigned.length === 0) {
		normalizedAssigned.push('*');
	}

	return {
		uid,
		email,
		name,
		role: resolvedRole,
		officeId: normalizedOffice,
		assignedOfficeIds: normalizedAssigned,
		isSuperAdmin: resolvedRole === 'super_admin',
		isInformationOfficer: resolvedRole === 'information_officer',
		isOfficeEditor: resolvedRole === 'office_editor'
	};
}

// ---------------------------------------------------------------------------
// Pure RBAC Predicates (unit-tested directly)
// ---------------------------------------------------------------------------

export function canAccessOfficeScope(actor, officeId) {
	if (!actor || !actor.role) return false;
	if (actor.isSuperAdmin) return true;
	const target = normalizeOfficeId(officeId) ?? officeId;
	if (actor.isInformationOfficer) {
		return (
			actor.assignedOfficeIds.includes('*') || actor.assignedOfficeIds.includes(target)
		);
	}
	if (actor.isOfficeEditor) {
		return Boolean(actor.officeId && actor.officeId === target);
	}
	return false;
}

export function canEditOffice(actor, officeId) {
	return canAccessOfficeScope(actor, officeId);
}

/**
 * Approval / publishing sign-off is strictly reserved for `information_officer`
 * (for assigned offices or '*') and `super_admin`. An `office_editor` can NEVER publish.
 */
export function canApproveOffice(actor, officeId) {
	if (!actor || !actor.role) return false;
	if (actor.isSuperAdmin) return true;
	if (!actor.isInformationOfficer) return false;
	const target = normalizeOfficeId(officeId) ?? officeId;
	return actor.assignedOfficeIds.includes('*') || actor.assignedOfficeIds.includes(target);
}

/**
 * Checks whether an actor can create, update, reorder, delete, or toggle lock on a block.
 * - `office_editor`: can edit data of ANY block (including locked core widgets) in their office,
 *   and create/reorder/delete unlocked `core.*` blocks in their office.
 * - Cannot delete `locked: true` blocks, cannot toggle `locked`, and cannot create `office.*` blocks.
 */
export function canMutateBlock(actor, officeId, block, action) {
	if (!canEditOffice(actor, officeId)) {
		return { allowed: false, reason: 'Forbidden: outside your assigned office scope' };
	}

	if (actor.isSuperAdmin) {
		return { allowed: true, reason: null };
	}

	if (action === 'toggle_lock') {
		return { allowed: false, reason: 'Forbidden: only super_admin can lock or unlock blocks' };
	}

	if (action === 'delete') {
		if (block?.locked) {
			return {
				allowed: false,
				reason: 'Forbidden: locked blocks cannot be deleted by non-super-admins'
			};
		}
		return { allowed: true, reason: null };
	}

	if (action === 'create') {
		if (!isCoreBlock(block?.blockType) && actor.isOfficeEditor) {
			return {
				allowed: false,
				reason: 'Forbidden: office editors can only add reusable core.* sections'
			};
		}
		if (block?.locked) {
			return {
				allowed: false,
				reason: 'Forbidden: only super_admin can create locked blocks'
			};
		}
		return { allowed: true, reason: null };
	}

	if (action === 'update' || action === 'reorder') {
		if (
			action === 'update' &&
			block?.existingLocked &&
			block?.nextLocked === false
		) {
			return {
				allowed: false,
				reason: 'Forbidden: only super_admin can unlock a locked block'
			};
		}
		if (
			action === 'update' &&
			block?.existingLocked &&
			block?.existingBlockType &&
			block?.nextBlockType &&
			block.existingBlockType !== block.nextBlockType
		) {
			return {
				allowed: false,
				reason: 'Forbidden: cannot change blockType of a locked block'
			};
		}
		return { allowed: true, reason: null };
	}

	return { allowed: false, reason: `Unknown block action: ${action}` };
}

export function canManageGlobal(actor) {
	return Boolean(actor?.isSuperAdmin);
}

export function canReviewGlobal(actor) {
	return Boolean(actor?.isSuperAdmin || actor?.isInformationOfficer);
}

// ---------------------------------------------------------------------------
// Session Verification & Custom Claims Sync
// ---------------------------------------------------------------------------

/**
 * Verifies the `session` cookie and resolves the CMS actor.
 * Uses Firebase Auth Custom Claims first (0 extra Firestore reads).
 * Falls back to `admin_users/{uid}` then legacy `users` lookup when claims are not yet set.
 */
export async function requireCmsAuth(event, deps = {}) {
	const session = event.cookies.get('session');
	if (!session) {
		return new Response(JSON.stringify({ error: 'Unauthorized: Please log in' }), {
			status: 401,
			headers: { 'Content-Type': 'application/json' }
		});
	}

	try {
		let authClient = deps.authClient;
		let db = deps.db;
		if (!authClient || !db) {
			const { getAdmin } = await import('$lib/firebaseAdmin');
			const initialized = await getAdmin();
			authClient = authClient || initialized.auth;
			db = db || initialized.db;
		}

		const decoded = await authClient.verifySessionCookie(session, true);

		// Fast path: claims present on token (0 Firestore reads)
		if (decoded.role && CMS_ROLES.includes(decoded.role)) {
			return normalizeActor({
				uid: decoded.uid,
				email: decoded.email || '',
				name: decoded.name || decoded.email || '',
				role: decoded.role,
				officeId: decoded.officeId || null,
				assignedOfficeIds: decoded.assignedOfficeIds || []
			});
		}

		// Fallback 1: admin_users/{uid}
		const adminUserDoc = await db.collection(COLLECTIONS.ADMIN_USERS).doc(decoded.uid).get();
		if (adminUserDoc.exists) {
			const data = adminUserDoc.data();
			return normalizeActor({
				uid: decoded.uid,
				email: decoded.email || data.email || '',
				name: data.name || decoded.name || decoded.email || '',
				role: data.role || mapLegacyRole(data.legacyRole, data.portalRole),
				officeId: data.officeId || data.department || null,
				assignedOfficeIds: data.assignedOfficeIds || []
			});
		}

		// Fallback 2: legacy `users` collection matched by email
		if (decoded.email) {
			const legacySnap = await db
				.collection(COLLECTIONS.LEGACY_USERS)
				.where('email', '==', decoded.email)
				.limit(1)
				.get();

			if (!legacySnap.empty) {
				const data = legacySnap.docs[0].data();
				const mappedRole = mapLegacyRole(data.role, data.portalRole);
				return normalizeActor({
					uid: decoded.uid,
					email: decoded.email,
					name: data.name || decoded.email,
					role: mappedRole,
					officeId: data.officeId || data.department || null,
					assignedOfficeIds: data.assignedOfficeIds || []
				});
			}
		}

		return new Response(
			JSON.stringify({ error: 'Forbidden: No CMS role assigned to this account' }),
			{ status: 403, headers: { 'Content-Type': 'application/json' } }
		);
	} catch {
		return new Response(JSON.stringify({ error: 'Unauthorized session' }), {
			status: 401,
			headers: { 'Content-Type': 'application/json' }
		});
	}
}

export function isCmsAuthError(result) {
	return result instanceof Response;
}

/**
 * Syncs `{ role, officeId, assignedOfficeIds }` onto Firebase Auth Custom Claims
 * and persists the profile in `admin_users/{uid}`.
 */
export async function syncUserCustomClaims(
	uid,
	{ role, officeId = null, assignedOfficeIds = [], email = '', name = '' },
	deps = {}
) {
	if (!uid || !CMS_ROLES.includes(role)) {
		throw new Error(`Invalid uid or role. Role must be one of: ${CMS_ROLES.join(', ')}`);
	}

	const normalizedOffice = officeId ? normalizeOfficeId(officeId) : null;
	const normalizedAssigned =
		role === 'information_officer'
			? assignedOfficeIds.length
				? assignedOfficeIds.map((id) => (id === '*' ? '*' : normalizeOfficeId(id) ?? id))
				: ['*']
			: [];

	const claims = {
		role,
		officeId: normalizedOffice,
		assignedOfficeIds: normalizedAssigned
	};

	let authClient = deps.authClient;
	let db = deps.db;
	if (!authClient || !db) {
		const { getAdmin } = await import('$lib/firebaseAdmin');
		const initialized = await getAdmin();
		authClient = authClient || initialized.auth;
		db = db || initialized.db;
	}

	await authClient.setCustomUserClaims(uid, claims);
	await db
		.collection(COLLECTIONS.ADMIN_USERS)
		.doc(uid)
		.set(
			{
				uid,
				email,
				name,
				role,
				officeId: normalizedOffice,
				assignedOfficeIds: normalizedAssigned,
				updatedAt: new Date().toISOString()
			},
			{ merge: true }
		);

	return claims;
}
