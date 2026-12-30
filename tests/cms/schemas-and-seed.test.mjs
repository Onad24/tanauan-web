import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
	ALL_DEPARTMENT_ROUTE_DIRS,
	CANONICAL_OFFICES,
	normalizeOfficeId
} from '../../src/lib/cms/officeIds.js';
import { BLOCK_REGISTRY, isBlockAllowedForOffice } from '../../src/lib/cms/registry.js';
import { validateBlock } from '../../src/lib/cms/schemas/blocks.js';
import { upcastBlock } from '../../src/lib/cms/upcasters.js';
import { runSeed } from '../../scripts/seed-cms.mjs';
import { createInMemoryDb } from './in-memory-db.mjs';

test('normalizeOfficeId covers all 39 department directories and legacy aliases', () => {
	const actualDirs = fs
		.readdirSync('src/routes/(app)/Departments', { withFileTypes: true })
		.filter((d) => d.isDirectory())
		.map((d) => d.name)
		.sort();

	assert.equal(actualDirs.length, 39, 'Expected 39 department route directories');
	assert.deepEqual(new Set(actualDirs), new Set(ALL_DEPARTMENT_ROUTE_DIRS));

	for (const dir of actualDirs) {
		const id = normalizeOfficeId(dir);
		assert.ok(id, `Directory "${dir}" did not resolve to a canonical officeId`);
	}

	assert.equal(normalizeOfficeId('Slaugtherhouse'), 'slaughterhouse');
	assert.equal(normalizeOfficeId('ABATTOIR'), 'slaughterhouse');
	assert.equal(normalizeOfficeId('MAO'), 'municipal-administrator');
	assert.equal(normalizeOfficeId('Municipal-Administrator'), 'municipal-administrator');
	assert.equal(normalizeOfficeId('business-permit'), 'licensing');
	assert.equal(normalizeOfficeId('BPLO'), 'licensing');
	assert.equal(normalizeOfficeId('environment'), 'menro');
	assert.equal(normalizeOfficeId('social-welfare'), 'mswdo');
	assert.equal(normalizeOfficeId('hr'), 'hrmo');
	assert.equal(normalizeOfficeId('Property Custodian Office'), 'mpco');
	assert.equal(normalizeOfficeId('sanggunian'), 'sangguniang-bayan');
	assert.equal(normalizeOfficeId('non-existent-office'), null);
});

test('block registry and slot/office restrictions work', () => {
	assert.equal(BLOCK_REGISTRY.length, 18, 'Expected 9 office.* + 9 core.* blocks');
	assert.equal(isBlockAllowedForOffice('office.emergency_response', 'mdrrmo', 'opening').allowed, true);
	assert.equal(isBlockAllowedForOffice('office.emergency_response', 'treasurer', 'opening').allowed, false);
	assert.equal(isBlockAllowedForOffice('core.rich_text', 'treasurer', 'custom_sections').allowed, true);
	assert.equal(isBlockAllowedForOffice('core.rich_text', 'treasurer', 'opening').allowed, false);
});

test('validateBlock accepts valid discriminated-union blocks and rejects malformed ones', () => {
	const valid = validateBlock({
		id: 'blk_1',
		slot: 'custom_sections',
		blockType: 'core.rich_text',
		data: { heading: 'Advisory', body: 'Office hours extended.' }
	});
	assert.equal(valid.success, true);

	const invalidMissingBody = validateBlock({
		id: 'blk_2',
		slot: 'custom_sections',
		blockType: 'core.rich_text',
		data: { heading: 'Missing body' }
	});
	assert.equal(invalidMissingBody.success, false);
	assert.ok(invalidMissingBody.error.length > 0);

	const invalidUnknownType = validateBlock({
		id: 'blk_3',
		slot: 'custom_sections',
		blockType: 'office.does_not_exist',
		data: {}
	});
	assert.equal(invalidUnknownType.success, false);

	const upcasted = upcastBlock({ id: 'blk_legacy', blockType: 'core.rich_text', data: { body: 'hi' } });
	assert.equal(upcasted.schemaVersion, 1);
});

test('dry-run seed extracts, validates, and publishes all 38 canonical offices with 0 errors and < 150 KB each', async () => {
	const db = createInMemoryDb();
	const report = await runSeed({ apply: false, targetDb: db, quiet: true });

	assert.equal(report.errors.length, 0, `Unexpected seed errors: ${JSON.stringify(report.errors)}`);
	assert.equal(report.officesProcessed, CANONICAL_OFFICES.length);
	assert.ok(report.totalBlocks > 40, `Expected >40 blocks, got ${report.totalBlocks}`);
	assert.ok(report.totalServices > 80, `Expected >80 services, got ${report.totalServices}`);
	assert.ok(report.maxKb < 150, `Largest snapshot exceeded 150 KB budget: ${report.maxKb} KB`);

	// Spot-check key offices for lossless structure
	for (const id of ['treasurer', 'menro', 'mswdo', 'agriculture', 'planning', 'accounting']) {
		const snap = await db.collection('published_offices').doc(id).get();
		assert.equal(snap.exists, true, `Missing published snapshot for ${id}`);
		const data = snap.data();
		assert.ok(data.office.name.length > 0);
		assert.ok(data.blocks.length > 0, `Expected blocks for ${id}`);
	}

	// Verify Citizen's Charter sync & Infinity->null sanitization on Planning
	const planningSnap = (await db.collection('published_offices').doc('planning').get()).data();
	const feeCalc = planningSnap.blocks.find((b) => b.blockType === 'office.fee_calculator');
	assert.ok(feeCalc, 'Planning should have office.fee_calculator block');
	const hasUnbounded = feeCalc.data.tiers.some((t) => t.brackets.some((br) => br.upTo === null));
	assert.equal(hasUnbounded, true, 'Planning Infinity upper tier must serialize as null');

	const charterIndex = (await db.collection('published_charter').doc('_index').get()).data();
	assert.ok(charterIndex.offices.treasurer, 'Charter index should include treasurer');
	assert.ok(charterIndex.offices.environment, 'Charter index should include environment (menro)');
});
