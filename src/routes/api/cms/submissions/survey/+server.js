import { json } from '@sveltejs/kit';
import { COLLECTIONS, getCmsDb, nowIso } from '$lib/cms/db.js';
import { normalizeOfficeId } from '$lib/cms/officeIds.js';
import { SurveySubmissionSchema } from '$lib/cms/schemas/entities.js';

// POST /api/cms/submissions/survey
// Public ARTA Citizen Satisfaction Survey submission persisted to Firestore.
export async function POST({ request }) {
	let body;
	try {
		body = await request.json();
	} catch {
		return json({ error: 'Invalid JSON body' }, { status: 400 });
	}

	const candidate = {
		office: body.office,
		officeId: body.officeId || normalizeOfficeId(body.office),
		clientType: body.clientType || 'Citizen / Resident',
		serviceTransacted: body.serviceTransacted || '',
		ratings: body.ratings,
		comments: body.comments || '',
		citizenName: body.citizenName || '',
		contactNumber: body.contactNumber || '',
		status: 'new',
		notes: '',
		createdAt: nowIso()
	};

	const parsed = SurveySubmissionSchema.safeParse(candidate);
	if (!parsed.success) {
		return json(
			{ error: 'Validation failed', details: parsed.error.issues },
			{ status: 400 }
		);
	}

	try {
		const db = await getCmsDb();
		const ref = db.collection(COLLECTIONS.CITIZEN_SURVEYS).doc();
		await ref.set({ id: ref.id, ...parsed.data });
		return json({ id: ref.id, submittedAt: parsed.data.createdAt }, { status: 201 });
	} catch (err) {
		console.error('POST /api/cms/submissions/survey error:', err?.message || err);
		return json({ error: 'Unable to submit survey at this time' }, { status: 500 });
	}
}
