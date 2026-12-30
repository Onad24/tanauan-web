import { json } from '@sveltejs/kit';
import { requireCmsAuth, isCmsAuthError, canMutateBlock } from '$lib/cms/auth.js';
import { COLLECTIONS, getCmsDb, getDocData, nowIso } from '$lib/cms/db.js';
import { normalizeOfficeId } from '$lib/cms/officeIds.js';
import { isBlockAllowedForOffice } from '$lib/cms/registry.js';
import { validateBlock } from '$lib/cms/schemas/blocks.js';
import { logAudit } from '$lib/cms/publisher.js';

function getOfficeRef(db, officeId) {
	return db.collection(COLLECTIONS.OFFICES).doc(officeId);
}

// POST — create a new typed block in an office slot
export async function POST(event) {
	const actor = await requireCmsAuth(event);
	if (isCmsAuthError(actor)) return actor;

	const officeId = normalizeOfficeId(event.params.officeId);
	if (!officeId) return json({ error: 'Unknown officeId' }, { status: 404 });

	let body;
	try {
		body = await event.request.json();
	} catch {
		return json({ error: 'Invalid JSON body' }, { status: 400 });
	}

	const perm = canMutateBlock(actor, officeId, body, 'create');
	if (!perm.allowed) return json({ error: perm.reason }, { status: 403 });

	const slotCheck = isBlockAllowedForOffice(body.blockType, officeId, body.slot || 'custom_sections');
	if (!slotCheck.allowed) return json({ error: slotCheck.reason }, { status: 400 });

	const id = body.id || `blk_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
	const timestamp = nowIso();
	const actorName = actor.name || actor.email || actor.uid;

	const validated = validateBlock({
		...body,
		id,
		slot: body.slot || 'custom_sections',
		schemaVersion: 1,
		locked: actor.isSuperAdmin ? Boolean(body.locked) : false,
		status: 'draft',
		createdBy: actorName,
		updatedBy: actorName,
		createdAt: timestamp,
		updatedAt: timestamp
	});

	if (!validated.success) {
		return json({ error: 'Invalid block payload', details: validated.error }, { status: 400 });
	}

	try {
		const db = await getCmsDb();
		const officeRef = getOfficeRef(db, officeId);
		await officeRef.collection('blocks').doc(id).set(validated.data);
		await officeRef.update({ workflowStatus: 'draft', updatedAt: timestamp, updatedBy: actorName });

		await logAudit(db, {
			actor,
			action: 'block.create',
			targetType: 'block',
			targetId: id,
			officeId,
			summary: `Added ${validated.data.blockType} to ${validated.data.slot}`
		});

		return json({ block: validated.data }, { status: 201 });
	} catch (err) {
		console.error('POST office blocks error:', err?.message || err);
		return json({ error: 'Unable to create block' }, { status: 500 });
	}
}

// PUT — update an existing block's content or settings
export async function PUT(event) {
	const actor = await requireCmsAuth(event);
	if (isCmsAuthError(actor)) return actor;

	const officeId = normalizeOfficeId(event.params.officeId);
	if (!officeId) return json({ error: 'Unknown officeId' }, { status: 404 });

	let body;
	try {
		body = await event.request.json();
	} catch {
		return json({ error: 'Invalid JSON body' }, { status: 400 });
	}
	if (!body.id) return json({ error: 'Block id is required' }, { status: 400 });

	try {
		const db = await getCmsDb();
		const officeRef = getOfficeRef(db, officeId);
		const blockRef = officeRef.collection('blocks').doc(body.id);
		const existing = await getDocData(blockRef);
		if (!existing) return json({ error: 'Block not found' }, { status: 404 });

		const perm = canMutateBlock(
			actor,
			officeId,
			{
				existingLocked: existing.locked,
				nextLocked: body.locked,
				existingBlockType: existing.blockType,
				nextBlockType: body.blockType
			},
			'update'
		);
		if (!perm.allowed) return json({ error: perm.reason }, { status: 403 });

		const nextSlot = body.slot ?? existing.slot;
		const nextType = body.blockType ?? existing.blockType;
		const slotCheck = isBlockAllowedForOffice(nextType, officeId, nextSlot);
		if (!slotCheck.allowed) return json({ error: slotCheck.reason }, { status: 400 });

		const timestamp = nowIso();
		const actorName = actor.name || actor.email || actor.uid;

		const validated = validateBlock({
			...existing,
			...body,
			id: existing.id,
			slot: nextSlot,
			blockType: nextType,
			locked: actor.isSuperAdmin && typeof body.locked === 'boolean' ? body.locked : existing.locked,
			status: 'draft',
			updatedBy: actorName,
			updatedAt: timestamp
		});

		if (!validated.success) {
			return json({ error: 'Invalid block payload', details: validated.error }, { status: 400 });
		}

		await blockRef.set(validated.data);
		await officeRef.update({ workflowStatus: 'draft', updatedAt: timestamp, updatedBy: actorName });

		await logAudit(db, {
			actor,
			action: 'block.update',
			targetType: 'block',
			targetId: existing.id,
			officeId,
			summary: `Updated ${validated.data.blockType}`
		});

		return json({ block: validated.data });
	} catch (err) {
		console.error('PUT office blocks error:', err?.message || err);
		return json({ error: 'Unable to update block' }, { status: 500 });
	}
}

// PATCH — batch reorder, visibility toggle, or lock toggle (super_admin only for lock)
export async function PATCH(event) {
	const actor = await requireCmsAuth(event);
	if (isCmsAuthError(actor)) return actor;

	const officeId = normalizeOfficeId(event.params.officeId);
	if (!officeId) return json({ error: 'Unknown officeId' }, { status: 404 });

	let body;
	try {
		body = await event.request.json();
	} catch {
		return json({ error: 'Invalid JSON body' }, { status: 400 });
	}

	const timestamp = nowIso();
	const actorName = actor.name || actor.email || actor.uid;

	try {
		const db = await getCmsDb();
		const officeRef = getOfficeRef(db, officeId);

		if (Array.isArray(body.order)) {
			const perm = canMutateBlock(actor, officeId, {}, 'reorder');
			if (!perm.allowed) return json({ error: perm.reason }, { status: 403 });

			const batch = db.batch();
			for (const entry of body.order) {
				if (!entry?.id || typeof entry.order !== 'number') continue;
				const ref = officeRef.collection('blocks').doc(entry.id);
				const update = { order: entry.order, status: 'draft', updatedBy: actorName, updatedAt: timestamp };
				if (entry.slot) update.slot = entry.slot;
				batch.update(ref, update);
			}
			await batch.commit();
			await officeRef.update({ workflowStatus: 'draft', updatedAt: timestamp, updatedBy: actorName });
			return json({ ok: true, reordered: body.order.length });
		}

		if (body.id && typeof body.locked === 'boolean') {
			const perm = canMutateBlock(actor, officeId, { id: body.id }, 'toggle_lock');
			if (!perm.allowed) return json({ error: perm.reason }, { status: 403 });
			await officeRef.collection('blocks').doc(body.id).update({
				locked: body.locked,
				updatedBy: actorName,
				updatedAt: timestamp
			});
			await logAudit(db, {
				actor,
				action: body.locked ? 'block.lock' : 'block.unlock',
				targetType: 'block',
				targetId: body.id,
				officeId
			});
			return json({ ok: true, id: body.id, locked: body.locked });
		}

		return json({ error: 'Provide either `order` array or `{ id, locked }`' }, { status: 400 });
	} catch (err) {
		console.error('PATCH office blocks error:', err?.message || err);
		return json({ error: 'Unable to patch blocks' }, { status: 500 });
	}
}

// DELETE — remove an unlocked block (locked blocks require super_admin)
export async function DELETE(event) {
	const actor = await requireCmsAuth(event);
	if (isCmsAuthError(actor)) return actor;

	const officeId = normalizeOfficeId(event.params.officeId);
	if (!officeId) return json({ error: 'Unknown officeId' }, { status: 404 });

	let body;
	try {
		body = await event.request.json();
	} catch {
		return json({ error: 'Invalid JSON body' }, { status: 400 });
	}
	if (!body.id) return json({ error: 'Block id is required' }, { status: 400 });

	try {
		const db = await getCmsDb();
		const officeRef = getOfficeRef(db, officeId);
		const blockRef = officeRef.collection('blocks').doc(body.id);
		const existing = await getDocData(blockRef);
		if (!existing) return json({ error: 'Block not found' }, { status: 404 });

		const perm = canMutateBlock(actor, officeId, existing, 'delete');
		if (!perm.allowed) return json({ error: perm.reason }, { status: 403 });

		await blockRef.delete();
		await officeRef.update({
			workflowStatus: 'draft',
			updatedAt: nowIso(),
			updatedBy: actor.name || actor.email || actor.uid
		});

		await logAudit(db, {
			actor,
			action: 'block.delete',
			targetType: 'block',
			targetId: body.id,
			officeId,
			summary: `Deleted ${existing.blockType}`
		});

		return json({ ok: true, id: body.id });
	} catch (err) {
		console.error('DELETE office blocks error:', err?.message || err);
		return json({ error: 'Unable to delete block' }, { status: 500 });
	}
}
