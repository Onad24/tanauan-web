import { json } from '@sveltejs/kit';
import { COLLECTIONS, getCmsDb, nowIso } from '$lib/cms/db.js';
import { LicensingRequestSchema } from '$lib/cms/schemas/entities.js';

/**
 * Accept a licensing schedule request and persist it to Firestore `licensing_requests`.
 * Replaces the previous local `fs.writeFile` stub that was incompatible with serverless/edge hosts.
 */
export async function POST({ request }) {
	let body;
	try {
		body = await request.json();
	} catch {
		return json({ error: 'Invalid JSON body' }, { status: 400 });
	}

	const candidate = {
		name: body.name || body.fullName || body.clientName || '',
		contact: body.contact || body.email || '',
		purpose: body.purpose || body.applicationType || '',
		preferredDate: body.preferredDate || body.desiredDate || null,
		status: 'new',
		notes: '',
		createdAt: nowIso()
	};

	const parsed = LicensingRequestSchema.safeParse(candidate);
	if (!parsed.success) {
		return json(
			{ error: 'Invalid licensing request', details: parsed.error.issues },
			{ status: 400 }
		);
	}

	try {
		const db = await getCmsDb();
		const ref = db.collection(COLLECTIONS.LICENSING_REQUESTS).doc();
		const entry = {
			id: ref.id,
			officeId: 'licensing',
			...parsed.data
		};
		await ref.set(entry);
		return json({ ok: true, entry }, { status: 201 });
	} catch (err) {
		console.error('Error saving licensing request:', err?.message || err);
		return json({ error: 'Failed to save request' }, { status: 500 });
	}
}
