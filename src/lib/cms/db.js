// CMS Firestore repository wrapper and serialization helpers.
// All Firestore calls go through here so the storage adapter can be swapped cleanly
// (e.g., REST adapter if ever needed on Cloudflare Workers) without touching routes/services.

export const COLLECTIONS = {
	// Write-side canonical collections
	OFFICES: 'offices',
	SERVICES: 'services',
	STAFF: 'staff',
	MEDIA_ASSETS: 'media_assets',
	PAGES: 'pages',
	POSTS: 'posts',
	NAVIGATION: 'navigation',
	SITE_SETTINGS: 'site_settings',
	AUDIT_LOGS: 'audit_logs',
	ADMIN_USERS: 'admin_users',

	// Read-side materialized content store
	PUBLISHED_OFFICES: 'published_offices',
	PUBLISHED_PAGES: 'published_pages',
	PUBLISHED_CHARTER: 'published_charter',

	// Citizen submissions / CRM-lite
	CITIZEN_SURVEYS: 'citizen_surveys',
	LICENSING_REQUESTS: 'licensing_requests',

	// Legacy collections (read-only fallback during strangler-fig migration)
	LEGACY_USERS: 'users',
	LEGACY_OFFICE_PAGE_DATA: 'office_page_data',
	LEGACY_DEPARTMENT_SECTIONS: 'department_sections',
	LEGACY_NAV_DEPARTMENTS: 'nav_departments',
	LEGACY_OTHERS: 'others',
	LEGACY_AWARDS: 'awards',
	LEGACY_OFFICIALS: 'officials'
};

export function nowIso() {
	return new Date().toISOString();
}

/**
 * Recursively converts Firestore Timestamp objects (`.toDate()`) to ISO strings.
 */
export function serializeTimestamps(value) {
	if (value === null || value === undefined) return value;
	if (typeof value?.toDate === 'function') {
		return value.toDate().toISOString();
	}
	if (value instanceof Date) {
		return value.toISOString();
	}
	if (Array.isArray(value)) {
		return value.map(serializeTimestamps);
	}
	if (typeof value === 'object') {
		const out = {};
		for (const [k, v] of Object.entries(value)) {
			out[k] = serializeTimestamps(v);
		}
		return out;
	}
	return value;
}

/**
 * Lazily retrieves the Firestore instance from `$lib/firebaseAdmin`.
 * Kept dynamic so pure tests can inject an in-memory DB without loading Firebase Admin.
 */
export async function getCmsDb() {
	const { getAdmin } = await import('$lib/firebaseAdmin');
	const { db } = await getAdmin();
	return db;
}

/**
 * Lists docs in a collection ref with serialized timestamps and `id` attached.
 */
export async function listDocs(ref) {
	const snap = await ref.get();
	return snap.docs.map((doc) => ({
		id: doc.id,
		...serializeTimestamps(doc.data())
	}));
}

/**
 * Reads a single doc with serialized timestamps, or returns `null` if missing.
 */
export async function getDocData(ref) {
	const doc = await ref.get();
	if (!doc.exists) return null;
	return {
		id: doc.id,
		...serializeTimestamps(doc.data())
	};
}

/**
 * Structured CMS error carrying an HTTP status and optional field-level details.
 */
export class CmsError extends Error {
	constructor(message, status = 400, details = null) {
		super(message);
		this.name = 'CmsError';
		this.status = status;
		this.details = details;
	}
}
