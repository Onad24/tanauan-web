import { json } from '@sveltejs/kit';
import { getAdmin } from '$lib/firebaseAdmin';
import { deleteMultipleFiles } from '$lib/firebaseStorage';
import { requireAuth, isAuthError } from '$lib/serverGuard';
import { normalizeOfficeId } from '$lib/cms/officeIds.js';

function isAuthorizedForDept(auth, targetDept) {
	if (auth.isSuperAdmin) return true;
	const authOffice = normalizeOfficeId(auth.department);
	const targetOffice = normalizeOfficeId(targetDept);
	return Boolean(authOffice && targetOffice && authOffice === targetOffice);
}

// POST: Add new item (department-scoped authorization)
// PUT: Update item (department-scoped authorization)
// DELETE: Delete item (department-scoped authorization)

export async function POST(event) {
	const auth = await requireAuth(event);
	if (isAuthError(auth)) return auth;
	const { request } = event;
	try {
		const { db, admin } = await getAdmin();
		const body = await request.json();
		const { department, type, media } = body;
		const targetDept = department || auth.department || '';

		if (!isAuthorizedForDept(auth, targetDept)) {
			return json(
				{ error: 'Forbidden: You can only create items for your assigned department' },
				{ status: 403 }
			);
		}

		// Filter out null/undefined/empty media URLs
		const filteredMedia = (media || []).filter(
			(url) => url && typeof url === 'string' && url.trim()
		);

		const newPost = {
			department: targetDept,
			officeId: normalizeOfficeId(targetDept) || '',
			type: type || '',
			media: filteredMedia,
			date_added: admin.firestore.Timestamp.now()
		};

		const docRef = await db.collection('others').add(newPost);

		// Convert timestamp to ISO string for response
		const responsePost = {
			id: docRef.id,
			department: newPost.department,
			officeId: newPost.officeId,
			type: newPost.type,
			media: newPost.media,
			date_added: newPost.date_added.toDate().toISOString()
		};

		return json(responsePost, { status: 201 });
	} catch (error) {
		console.error('Error creating other:', error);
		return json({ error: error.message }, { status: 500 });
	}
}

export async function PUT(event) {
	const auth = await requireAuth(event);
	if (isAuthError(auth)) return auth;
	const { request } = event;
	try {
		const { db } = await getAdmin();
		const body = await request.json();
		const { id, department, type, media } = body;

		if (!id) {
			return json({ error: 'Others ID is required' }, { status: 400 });
		}

		const docRef = db.collection('others').doc(id);
		const existingSnap = await docRef.get();
		if (!existingSnap.exists) {
			return json({ error: 'Item not found' }, { status: 404 });
		}
		const existing = existingSnap.data();
		const targetDept = department || existing.department || '';

		if (!isAuthorizedForDept(auth, existing.department) || !isAuthorizedForDept(auth, targetDept)) {
			return json(
				{ error: 'Forbidden: You can only edit items for your assigned department' },
				{ status: 403 }
			);
		}

		// Filter out null/undefined/empty media URLs
		const filteredMedia = (media || []).filter(
			(url) => url && typeof url === 'string' && url.trim()
		);

		await docRef.update({
			department: targetDept,
			officeId: normalizeOfficeId(targetDept) || existing.officeId || '',
			type: type || '',
			media: filteredMedia
		});

		return json({ success: true });
	} catch (error) {
		console.error('Error updating post:', error);
		return json({ error: error.message }, { status: 500 });
	}
}

export async function DELETE(event) {
	const auth = await requireAuth(event);
	if (isAuthError(auth)) return auth;
	const { request } = event;
	try {
		const { db } = await getAdmin();
		const body = await request.json();
		const { id, media } = body;

		if (!id) {
			return json({ error: 'Others ID is required' }, { status: 400 });
		}

		const docRef = db.collection('others').doc(id);
		const existingSnap = await docRef.get();
		if (!existingSnap.exists) {
			return json({ error: 'Item not found' }, { status: 404 });
		}
		const existing = existingSnap.data();

		if (!isAuthorizedForDept(auth, existing.department)) {
			return json(
				{ error: 'Forbidden: You can only delete items for your assigned department' },
				{ status: 403 }
			);
		}

		// Delete media files from Storage if any
		if (media && media.length > 0) {
			try {
				const validMedia = media.filter((url) => url && typeof url === 'string');
				if (validMedia.length > 0) {
					await deleteMultipleFiles(validMedia);
				}
			} catch (error) {
				console.error('Error deleting media files:', error);
			}
		}

		await docRef.delete();
		return json({ success: true });
	} catch (error) {
		console.error('Error deleting post:', error);
		return json({ error: error.message }, { status: 500 });
	}
}
