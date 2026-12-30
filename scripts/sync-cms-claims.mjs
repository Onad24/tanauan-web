#!/usr/bin/env node
// Syncs Firebase Auth Custom Claims (`role`, `officeId`, `assignedOfficeIds`)
// and `admin_users/{uid}` profiles for the Headless CMS RBAC workflow.
//
// Usage:
//   node --env-file=.env scripts/sync-cms-claims.mjs --bootstrap-legacy
//   node --env-file=.env scripts/sync-cms-claims.mjs --email user@example.com --role office_editor --office treasurer
//   node --env-file=.env scripts/sync-cms-claims.mjs --email pio@example.com --role information_officer --assigned "*"

import fs from 'node:fs';
import path from 'node:path';
import { initializeApp, cert, getApps } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';
import { CMS_ROLES, mapLegacyRole } from '../src/lib/cms/auth.js';
import { normalizeOfficeId } from '../src/lib/cms/officeIds.js';

function parseArgs(argv) {
	const args = { bootstrapLegacy: false, email: '', role: '', office: '', assigned: '' };
	for (let i = 0; i < argv.length; i++) {
		const a = argv[i];
		if (a === '--bootstrap-legacy') args.bootstrapLegacy = true;
		else if (a === '--email') args.email = argv[++i] || '';
		else if (a === '--role') args.role = argv[++i] || '';
		else if (a === '--office') args.office = argv[++i] || '';
		else if (a === '--assigned') args.assigned = argv[++i] || '';
	}
	return args;
}

function initAdmin() {
	let serviceAccount = null;
	const raw = process.env.PRIVATE_FIREBASE_SERVICE_ACCOUNT || process.env.FIREBASE_SERVICE_ACCOUNT;
	if (raw) {
		const trimmed = raw.trim();
		serviceAccount = trimmed.startsWith('{')
			? JSON.parse(trimmed)
			: JSON.parse(Buffer.from(trimmed, 'base64').toString('utf8'));
	} else if (process.env.FIREBASE_SERVICE_ACCOUNT_PATH) {
		serviceAccount = JSON.parse(
			fs.readFileSync(path.resolve(process.env.FIREBASE_SERVICE_ACCOUNT_PATH), 'utf8')
		);
	}
	if (!serviceAccount) {
		throw new Error(
			'Missing Firebase credentials. Run with: node --env-file=.env scripts/sync-cms-claims.mjs ...'
		);
	}
	const app = getApps().length ? getApps()[0] : initializeApp({ credential: cert(serviceAccount) });
	const db = getFirestore(app);
	try {
		db.settings({ ignoreUndefinedProperties: true });
	} catch {
		// ignore if already initialized
	}
	return { auth: getAuth(app), db };
}

async function applyClaims({ auth, db }, { uid, email, name, role, officeId, assignedOfficeIds }) {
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

	await auth.setCustomUserClaims(uid, claims);
	await db
		.collection('admin_users')
		.doc(uid)
		.set(
			{
				uid,
				email: email || '',
				name: name || email || '',
				role,
				officeId: normalizedOffice,
				assignedOfficeIds: normalizedAssigned,
				updatedAt: new Date().toISOString()
			},
			{ merge: true }
		);

	return claims;
}

async function run() {
	const args = parseArgs(process.argv.slice(2));
	const { auth, db } = initAdmin();

	if (args.bootstrapLegacy) {
		const authList = await auth.listUsers(100);
		const legacySnap = await db.collection('users').get();
		const byEmail = new Map();
		for (const doc of legacySnap.docs) {
			const data = doc.data();
			if (data.email) byEmail.set(String(data.email).trim().toLowerCase(), data);
		}

		let synced = 0;
		for (const user of authList.users) {
			const email = String(user.email || '').trim().toLowerCase();
			const legacy = byEmail.get(email);
			if (!legacy) {
				console.log(`SKIP (no legacy user doc): ${user.uid} | ${user.email || '(no-email)'}`);
				continue;
			}
			const role = mapLegacyRole(legacy.role, legacy.portalRole);
			if (!role) {
				console.log(
					`SKIP (unmapped role "${legacy.role}" / "${legacy.portalRole}"): ${user.email}`
				);
				continue;
			}
			const officeId = role === 'office_editor' ? legacy.department || legacy.officeId || null : null;
			const claims = await applyClaims(
				{ auth, db },
				{
					uid: user.uid,
					email: user.email || '',
					name: legacy.name || user.displayName || user.email || '',
					role,
					officeId,
					assignedOfficeIds: role === 'information_officer' ? ['*'] : []
				}
			);
			console.log(`SYNCED: ${user.uid} | ${user.email} | ${JSON.stringify(claims)}`);
			synced++;
		}
		console.log(`Done. Synced ${synced}/${authList.users.length} Firebase Auth accounts.`);
		return;
	}

	if (!args.email || !CMS_ROLES.includes(args.role)) {
		throw new Error(
			`Provide --bootstrap-legacy OR --email <email> --role <${CMS_ROLES.join('|')}> [--office <id>] [--assigned <csv>]`
		);
	}

	const user = await auth.getUserByEmail(args.email.trim());
	const assignedList = args.assigned
		? args.assigned
				.split(',')
				.map((s) => s.trim())
				.filter(Boolean)
		: [];

	if (args.role === 'office_editor' && !normalizeOfficeId(args.office)) {
		throw new Error('Valid --office <officeId> is required for office_editor');
	}

	const claims = await applyClaims(
		{ auth, db },
		{
			uid: user.uid,
			email: user.email || '',
			name: user.displayName || user.email || '',
			role: args.role,
			officeId: args.office || null,
			assignedOfficeIds: assignedList
		}
	);
	console.log(`SYNCED: ${user.uid} | ${user.email} | ${JSON.stringify(claims)}`);
}

run().catch((err) => {
	console.error('Claims sync failed:', err?.message || err);
	process.exit(1);
});
