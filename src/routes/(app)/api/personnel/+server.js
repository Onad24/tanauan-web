import { json } from '@sveltejs/kit';
import { getAdmin } from '$lib/firebaseAdmin';

// GET /api/personnel?department=...&office=...
// Anyone can open this address, so it shares only what the office pages show.
// Never add emails, website roles or whole records here.
export async function GET({ url }) {
	try {
		const department = url.searchParams.get('department');
		const office = url.searchParams.get('office');

		const { db } = await getAdmin();
		let query = db.collection('users');

		if (department) query = query.where('department', '==', department);
		if (office) query = query.where('office', '==', office);

		const snapshot = await query.get();
		const users = snapshot.docs
			.map((d) => {
				const { name, role, designation, department, office, portrait } = d.data();
				// "super admin" is a website role, not a job title
				const title = role?.toLowerCase().trim() === 'super admin' ? '' : role;
				return { name, role: title, designation, department, office, portrait };
			})
			// The "admin" department holds website accounts, not office staff
			.filter((u) => u.department?.toLowerCase().trim() !== 'admin');

		return json({ users });
	} catch (err) {
		console.error('Error fetching personnel:', err);
		return json({ error: err.message || 'Server error' }, { status: 500 });
	}
}
