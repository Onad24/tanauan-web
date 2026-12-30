// Server-side Supabase Storage media pipeline with reference counting and safe orphan deletion.
// Uses SUPABASE_SERVICE_ROLE_KEY lazily (never imports browser-only supabaseClient.js).
import { createClient } from '@supabase/supabase-js';
import { COLLECTIONS, CmsError, nowIso } from './db.js';
import { MediaAssetSchema } from './schemas/entities.js';

export const ALLOWED_BUCKETS = ['posts', 'users', 'assets', 'forms'];
export const MAX_UPLOAD_BYTES = 15 * 1024 * 1024; // 15 MiB

const ALLOWED_MIME_PREFIXES = ['image/', 'application/pdf'];

function sanitizeFileName(fileName) {
	return String(fileName || 'file')
		.trim()
		.replace(/[^a-zA-Z0-9._-]/g, '_')
		.replace(/_+/g, '_')
		.slice(0, 120);
}

async function getServerStorageClient() {
	const { env } = await import('$env/dynamic/private');
	const url =
		env.SUPABASE_URL ||
		process.env.SUPABASE_URL ||
		env.VITE_SUPABASE_URL ||
		process.env.VITE_SUPABASE_URL ||
		'';
	const serviceRoleKey = env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY || '';

	if (!url || !serviceRoleKey) {
		throw new CmsError(
			'Server media storage is not configured (set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY)',
			503
		);
	}

	return createClient(url, serviceRoleKey, {
		auth: { persistSession: false, autoRefreshToken: false }
	});
}

/**
 * Generates a short-lived signed upload URL so browsers upload directly to Supabase Storage
 * without ever holding a service-role key or writing to open anon buckets.
 */
export async function createSignedUpload(
	{ officeId = 'global', bucket = 'assets', fileName, mimeType, sizeBytes },
	deps = {}
) {
	if (!ALLOWED_BUCKETS.includes(bucket)) {
		throw new CmsError(`Invalid bucket. Allowed: ${ALLOWED_BUCKETS.join(', ')}`, 400);
	}
	if (!fileName || !mimeType) {
		throw new CmsError('fileName and mimeType are required', 400);
	}
	const mimeAllowed = ALLOWED_MIME_PREFIXES.some((prefix) => mimeType.startsWith(prefix));
	if (!mimeAllowed) {
		throw new CmsError(`Unsupported mimeType: ${mimeType}`, 400);
	}
	if (typeof sizeBytes === 'number' && (sizeBytes <= 0 || sizeBytes > MAX_UPLOAD_BYTES)) {
		throw new CmsError(`File size must be between 1 byte and ${MAX_UPLOAD_BYTES} bytes`, 400);
	}

	const safeOffice = sanitizeFileName(officeId || 'global').toLowerCase();
	const storagePath = `${safeOffice}/${Date.now()}_${sanitizeFileName(fileName)}`;

	const client = deps.storageClient || (await getServerStorageClient());
	const { data, error } = await client.storage.from(bucket).createSignedUploadUrl(storagePath);
	if (error) {
		throw new CmsError(`Failed to create signed upload URL: ${error.message}`, 500);
	}

	const { data: publicData } = client.storage.from(bucket).getPublicUrl(storagePath);
	return {
		bucket,
		storagePath,
		signedUrl: data.signedUrl,
		token: data.token,
		publicUrl: publicData?.publicUrl || ''
	};
}

/**
 * Registers an uploaded file in `media_assets/{assetId}`.
 */
export async function registerMediaAsset(db, input, actor) {
	const id = input.id || `asset_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
	const candidate = {
		id,
		officeId: input.officeId || 'global',
		bucket: input.bucket,
		storagePath: input.storagePath,
		publicUrl: input.publicUrl,
		fileName: input.fileName,
		mimeType: input.mimeType,
		sizeBytes: input.sizeBytes,
		...(input.width ? { width: input.width } : {}),
		...(input.height ? { height: input.height } : {}),
		alt: input.alt || '',
		referencedBy: Array.isArray(input.referencedBy) ? input.referencedBy : [],
		uploadedBy: actor?.name || actor?.email || actor?.uid || 'system',
		createdAt: nowIso()
	};

	const parsed = MediaAssetSchema.safeParse(candidate);
	if (!parsed.success) {
		throw new CmsError('Invalid media asset payload', 400, parsed.error.issues);
	}

	await db.collection(COLLECTIONS.MEDIA_ASSETS).doc(id).set(parsed.data);
	return parsed.data;
}

/**
 * Updates `referencedBy[]` on media_assets when an entity (post/office/page) changes its media list.
 */
export async function syncEntityMediaReferences(db, entityRef, nextAssetIds = [], prevAssetIds = []) {
	const nextSet = new Set((nextAssetIds || []).filter(Boolean));
	const prevSet = new Set((prevAssetIds || []).filter(Boolean));

	const added = [...nextSet].filter((id) => !prevSet.has(id));
	const removed = [...prevSet].filter((id) => !nextSet.has(id));

	for (const assetId of added) {
		const ref = db.collection(COLLECTIONS.MEDIA_ASSETS).doc(assetId);
		const snap = await ref.get();
		if (!snap.exists) continue;
		const refs = new Set(snap.data().referencedBy || []);
		refs.add(entityRef);
		await ref.update({ referencedBy: [...refs] });
	}

	for (const assetId of removed) {
		const ref = db.collection(COLLECTIONS.MEDIA_ASSETS).doc(assetId);
		const snap = await ref.get();
		if (!snap.exists) continue;
		const refs = (snap.data().referencedBy || []).filter((r) => r !== entityRef);
		await ref.update({ referencedBy: refs });
	}
}

/**
 * Deletes a media asset from both Supabase Storage and Firestore.
 * Refuses deletion with 409 Conflict if `referencedBy` is non-empty.
 */
export async function deleteMediaAsset(db, assetId, _actor, deps = {}) {
	const ref = db.collection(COLLECTIONS.MEDIA_ASSETS).doc(assetId);
	const snap = await ref.get();
	if (!snap.exists) {
		throw new CmsError(`Media asset not found: ${assetId}`, 404);
	}

	const asset = snap.data();
	const activeRefs = Array.isArray(asset.referencedBy) ? asset.referencedBy : [];
	if (activeRefs.length > 0) {
		throw new CmsError(
			'Cannot delete media asset while it is still referenced by published or draft content',
			409,
			{ referencedBy: activeRefs }
		);
	}

	if (deps.storageClient) {
		const { error } = await deps.storageClient.storage
			.from(asset.bucket)
			.remove([asset.storagePath]);
		if (error) {
			throw new CmsError(`Storage removal failed: ${error.message}`, 500);
		}
	} else {
		const client = await getServerStorageClient();
		const { error } = await client.storage.from(asset.bucket).remove([asset.storagePath]);
		if (error) {
			throw new CmsError(`Storage removal failed: ${error.message}`, 500);
		}
	}

	await ref.delete();
	return { deleted: true, id: assetId, bucket: asset.bucket, storagePath: asset.storagePath };
}
