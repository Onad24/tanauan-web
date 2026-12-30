import test from 'node:test';
import assert from 'node:assert/strict';
import {
	canApproveOffice,
	canEditOffice,
	canMutateBlock,
	normalizeActor
} from '../../src/lib/cms/auth.js';
import {
	createPreviewToken,
	publishOffice,
	rejectOfficeReview,
	rollbackOffice,
	submitOfficeForReview,
	verifyPreviewToken
} from '../../src/lib/cms/publisher.js';
import {
	deleteMediaAsset,
	registerMediaAsset,
	syncEntityMediaReferences
} from '../../src/lib/cms/media.js';
import { createInMemoryDb } from './in-memory-db.mjs';

const treasurerEditor = normalizeActor({
	uid: 'u_editor_treasurer',
	email: 'treasurer.editor@tanauan.gov.ph',
	name: 'Treasurer Editor',
	role: 'office_editor',
	officeId: 'treasurer'
});

const infoOfficer = normalizeActor({
	uid: 'u_pio',
	email: 'pio@tanauan.gov.ph',
	name: 'Information Officer',
	role: 'information_officer',
	assignedOfficeIds: ['*']
});

const superAdmin = normalizeActor({
	uid: 'u_super',
	email: 'admin@tanauan.gov.ph',
	name: 'Super Admin',
	role: 'super_admin'
});

test('RBAC enforces assigned office editor + Information Officer sign-off', () => {
	// Editor scope
	assert.equal(canEditOffice(treasurerEditor, 'treasurer'), true);
	assert.equal(canEditOffice(treasurerEditor, 'menro'), false);
	assert.equal(canApproveOffice(treasurerEditor, 'treasurer'), false);

	// Information Officer sign-off
	assert.equal(canApproveOffice(infoOfficer, 'treasurer'), true);
	assert.equal(canApproveOffice(infoOfficer, 'menro'), true);

	// Block permissions for office_editor
	assert.equal(
		canMutateBlock(treasurerEditor, 'treasurer', { blockType: 'core.rich_text', locked: false }, 'create').allowed,
		true
	);
	assert.equal(
		canMutateBlock(treasurerEditor, 'treasurer', { blockType: 'office.fee_calculator', locked: false }, 'create').allowed,
		false
	);
	assert.equal(
		canMutateBlock(treasurerEditor, 'treasurer', { locked: true }, 'delete').allowed,
		false
	);
	assert.equal(
		canMutateBlock(treasurerEditor, 'treasurer', { existingLocked: true, nextLocked: false }, 'update').allowed,
		false
	);
	assert.equal(
		canMutateBlock(treasurerEditor, 'treasurer', { locked: true }, 'toggle_lock').allowed,
		false
	);
	assert.equal(
		canMutateBlock(superAdmin, 'treasurer', { locked: true }, 'delete').allowed,
		true
	);
});

test('full office draft -> submit -> reject -> resubmit -> PIO publish -> rollback lifecycle', async () => {
	const db = createInMemoryDb();
	const purgedTags = [];
	const purgeSpy = async (tags) => {
		purgedTags.push(...tags);
		return { purged: true, tags };
	};

	// Seed minimal treasurer office
	await db.collection('offices').doc('treasurer').set({
		officeId: 'treasurer',
		slug: 'treasurer',
		routeAliases: ['treasurer'],
		name: "Municipal Treasurer's Office",
		shortCode: 'MTO',
		category: 'Fiscal',
		tagline: 'Initial tagline',
		description: 'Initial description',
		layoutTemplate: 'sister',
		charterSlug: 'treasurer',
		citizensCharterUrl: '/citizens-charter/treasurer',
		schedule: { hours: '8-5', location: 'Municipal Hall', contactNumber: '', contactNumbers: [], email: '', helpline: '' },
		mandates: [],
		stats: [],
		relatedLinks: [],
		featuredStaffIds: [],
		workflowStatus: 'draft',
		review: {},
		publishedRevisionId: null,
		schemaVersion: 1
	});
	await db.collection('offices').doc('treasurer').collection('blocks').doc('blk_calc').set({
		id: 'blk_calc',
		slot: 'opening',
		blockType: 'office.fee_calculator',
		schemaVersion: 1,
		order: 0,
		visible: true,
		locked: true,
		status: 'draft',
		data: { calculatorKind: 'treasurer_cashier', currency: 'PHP', rateTables: [], tiers: [], notes: [], config: {} }
	});
	await db.collection('services').doc('treasurer_cedula').set({
		id: 'treasurer_cedula',
		officeId: 'treasurer',
		needGroup: 'pay',
		programId: 'cedula',
		label: 'Cedula',
		title: 'Community Tax Certificate',
		processingTime: '10 minutes',
		feeText: 'From ₱5',
		papers: [{ id: 'id', name: 'Valid ID', from: 'home' }],
		stepsAfter: [{ at: 'Treasurer', text: 'Pay and receive cedula' }],
		assignedStaffIds: [],
		forms: [],
		showInCharter: true,
		showInOfficeGuide: true,
		order: 0,
		status: 'draft',
		schemaVersion: 1
	});

	// Editor cannot publish directly
	await assert.rejects(
		() => publishOffice(db, { officeId: 'treasurer', actor: treasurerEditor }, { purgeEdgeCache: purgeSpy }),
		(err) => err.status === 403
	);

	// PIO publishes initial revision v1
	const v1 = await publishOffice(db, { officeId: 'treasurer', actor: infoOfficer }, { purgeEdgeCache: purgeSpy });
	assert.equal(v1.office.tagline, 'Initial tagline');
	assert.ok(purgedTags.includes('office:treasurer'));
	assert.ok(purgedTags.includes('charter:treasurer'));

	// Editor updates draft & submits for review — live snapshot MUST stay on v1
	await db.collection('offices').doc('treasurer').update({ tagline: 'Updated Draft Tagline' });
	const sub = await submitOfficeForReview(db, {
		officeId: 'treasurer',
		actor: treasurerEditor,
		note: 'Updated tagline for Q1'
	});
	assert.equal(sub.workflowStatus, 'pending_review');
	const liveDuringReview = (await db.collection('published_offices').doc('treasurer').get()).data();
	assert.equal(liveDuringReview.office.tagline, 'Initial tagline', 'Draft must not leak while pending_review');

	// PIO rejects with note
	const rej = await rejectOfficeReview(db, {
		officeId: 'treasurer',
		actor: infoOfficer,
		reason: 'Please include hours in tagline.'
	});
	assert.equal(rej.workflowStatus, 'rejected');
	assert.equal(rej.reviewNote, 'Please include hours in tagline.');

	// Editor fixes, resubmits, and PIO publishes v2
	await db.collection('offices').doc('treasurer').update({ tagline: 'Approved Q1 Tagline (8-5)' });
	await submitOfficeForReview(db, { officeId: 'treasurer', actor: treasurerEditor });
	const v2 = await publishOffice(db, { officeId: 'treasurer', actor: infoOfficer }, { purgeEdgeCache: purgeSpy });
	assert.equal(v2.office.tagline, 'Approved Q1 Tagline (8-5)');

	// Citizen's Charter snapshot stays synchronized
	const charter = (await db.collection('published_charter').doc('treasurer').get()).data();
	assert.equal(charter.services.length, 1);
	assert.equal(charter.services[0].label, 'Cedula');

	// Rollback to v1 restores live snapshot
	await rollbackOffice(
		db,
		{ officeId: 'treasurer', revisionId: v1.revisionId, actor: infoOfficer, republish: true },
		{ purgeEdgeCache: purgeSpy }
	);
	const afterRollback = (await db.collection('published_offices').doc('treasurer').get()).data();
	assert.equal(afterRollback.office.tagline, 'Initial tagline');

	// Audit log captured every transition
	const logs = (await db.collection('audit_logs').get()).docs.map((d) => d.data().action);
	assert.ok(logs.includes('office.submit_review'));
	assert.ok(logs.includes('office.reject'));
	assert.ok(logs.includes('office.publish'));
	assert.ok(logs.includes('office.rollback'));
});

test('preview token verifies valid target and rejects wrong target or tampering', async () => {
	const secret = 'unit-test-secret';
	const token = await createPreviewToken(
		{ targetType: 'office', targetId: 'treasurer', actorUid: 'u_pio' },
		{ secret, ttlMs: 60_000 }
	);
	assert.ok(await verifyPreviewToken(token, { targetType: 'office', targetId: 'treasurer', secret }));
	assert.equal(await verifyPreviewToken(token, { targetType: 'office', targetId: 'menro', secret }), null);
	assert.equal(await verifyPreviewToken(token + 'x', { targetType: 'office', targetId: 'treasurer', secret }), null);
});

test('media asset deletion blocks while referenced (409) and succeeds once unreferenced', async () => {
	const db = createInMemoryDb();
	const removedPaths = [];
	const mockStorage = {
		storage: {
			from: (bucket) => ({
				remove: async (paths) => {
					removedPaths.push({ bucket, paths });
					return { error: null };
				}
			})
		}
	};

	const asset = await registerMediaAsset(
		db,
		{
			id: 'asset_1',
			officeId: 'treasurer',
			bucket: 'posts',
			storagePath: 'treasurer/test.webp',
			publicUrl: 'https://example.supabase.co/storage/v1/object/public/posts/treasurer/test.webp',
			fileName: 'test.webp',
			mimeType: 'image/webp',
			sizeBytes: 12345,
			alt: 'Sample photo'
		},
		treasurerEditor
	);

	await syncEntityMediaReferences(db, 'post:p1', [asset.id], []);

	await assert.rejects(
		() => deleteMediaAsset(db, asset.id, treasurerEditor, { storageClient: mockStorage }),
		(err) => err.status === 409
	);

	await syncEntityMediaReferences(db, 'post:p1', [], [asset.id]);
	const res = await deleteMediaAsset(db, asset.id, treasurerEditor, { storageClient: mockStorage });
	assert.equal(res.deleted, true);
	assert.equal(removedPaths.length, 1);
	assert.equal(removedPaths[0].bucket, 'posts');
});
