import { json } from '@sveltejs/kit';
import { requireCmsAuth, isCmsAuthError, canReviewGlobal } from '$lib/cms/auth.js';
import { COLLECTIONS, getCmsDb, getDocData, nowIso } from '$lib/cms/db.js';
import { validateBlock } from '$lib/cms/schemas/blocks.js';
import { isCoreBlock } from '$lib/cms/registry.js';
import { logAudit } from '$lib/cms/publisher.js';

// POST — add a core.* block to a page
export async function POST(event) {
	const actor = await requireCmsAuth(event);
	if (isCmsAuthError(actor)) return actor;
	if (!canReviewGlobal(actor)) return json({ error: 'Forbidden' }, { status: 403 });

	let body;
	try {
		body = await event.request.json();
	} catch {
		return json({ error: 'Invalid JSON body' }, { status: 400 });
	}

	if (!isCoreBlock(body.blockType) && !actor.isSuperAdmin) {
		return json({ error: 'Only core.* blocks can be added to non-office pages' }, { status: 400 });
	}

	const id = body.id || `pblk_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
	const timestamp = nowIso();
	const actorName = actor.name || actor.email || actor.uid;

	const validated = validateBlock({
		...body,
		id,
		slot: body.slot || 'body',
		schemaVersion: 1,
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
		const pageRef = db.collection(COLLECTIONS.PAGES).doc(event.params.pageId);
		await pageRef.collection('blocks').doc(id).set(validated.data);
		await pageRef.update({ workflowStatus: 'draft', updatedAt: timestamp });
		await logAudit(db, {
			actor,
			action: 'page_block.create',
			targetType: 'page_block',
			targetId: id,
			summary: `Added ${validated.data.blockType} to page ${event.params.pageId}`
		});
		return json({ block: validated.data }, { status: 201 });
	} catch (err) {
		console.error('POST page blocks error:', err?.message || err);
		return json({ error: 'Unable to create page block' }, { status: 500 });
	}
}

// PUT — update a page block
export async function PUT(event) {
	const actor = await requireCmsAuth(event);
	if (isCmsAuthError(actor)) return actor;
	if (!canReviewGlobal(actor)) return json({ error: 'Forbidden' }, { status: 403 });

	let body;
	try {
		body = await event.request.json();
	} catch {
		return json({ error: 'Invalid JSON body' }, { status: 400 });
	}
	if (!body.id) return json({ error: 'id is required' }, { status: 400 });

	try {
		const db = await getCmsDb();
		const pageRef = db.collection(COLLECTIONS.PAGES).doc(event.params.pageId);
		const blockRef = pageRef.collection('blocks').doc(body.id);
		const existing = await getDocData(blockRef);
		if (!existing) return json({ error: 'Block not found' }, { status: 404 });

		const timestamp = nowIso();
		const validated = validateBlock({
			...existing,
			...body,
			id: existing.id,
			status: 'draft',
			updatedBy: actor.name || actor.email || actor.uid,
			updatedAt: timestamp
		});
		if (!validated.success) {
			return json({ error: 'Invalid block payload', details: validated.error }, { status: 400 });
		}

		await blockRef.set(validated.data);
		await pageRef.update({ workflowStatus: 'draft', updatedAt: timestamp });
		return json({ block: validated.data });
	} catch (err) {
		console.error('PUT page blocks error:', err?.message || err);
		return json({ error: 'Unable to update page block' }, { status: 500 });
	}
}

// PATCH — reorder page blocks
export async function PATCH(event) {
	const actor = await requireCmsAuth(event);
	if (isCmsAuthError(actor)) return actor;
	if (!canReviewGlobal(actor)) return json({ error: 'Forbidden' }, { status: 403 });

	let body;
	try {
		body = await event.request.json();
	} catch {
		return json({ error: 'Invalid JSON body' }, { status: 400 });
	}
	if (!Array.isArray(body.order)) {
		return json({ error: 'order array is required' }, { status: 400 });
	}

	try {
		const db = await getCmsDb();
		const pageRef = db.collection(COLLECTIONS.PAGES).doc(event.params.pageId);
		const batch = db.batch();
		const timestamp = nowIso();
		for (const item of body.order) {
			if (!item?.id || typeof item.order !== 'number') continue;
			batch.update(pageRef.collection('blocks').doc(item.id), {
				order: item.order,
				updatedAt: timestamp
			});
		}
		await batch.commit();
		await pageRef.update({ workflowStatus: 'draft', updatedAt: timestamp });
		return json({ ok: true, reordered: body.order.length });
	} catch (err) {
		console.error('PATCH page blocks error:', err?.message || err);
		return json({ error: 'Unable to reorder page blocks' }, { status: 500 });
	}
}

// DELETE — remove a page block
export async function DELETE(event) {
	const actor = await requireCmsAuth(event);
	if (isCmsAuthError(actor)) return actor;
	if (!canReviewGlobal(actor)) return json({ error: 'Forbidden' }, { status: 403 });

	let body;
	try {
		body = await event.request.json();
	} catch {
		return json({ error: 'Invalid JSON body' }, { status: 400 });
	}
	if (!body.id) return json({ error: 'id is required' }, { status: 400 });

	try {
		const db = await getCmsDb();
		const pageRef = db.collection(COLLECTIONS.PAGES).doc(event.params.pageId);
		await pageRef.collection('blocks').doc(body.id).delete();
		await pageRef.update({ workflowStatus: 'draft', updatedAt: nowIso() });
		return json({ ok: true, id: body.id });
	} catch (err) {
		console.error('DELETE page blocks error:', err?.message || err);
		return json({ error: 'Unable to delete page block' }, { status: 500 });
	}
}
