#!/usr/bin/env node
// Idempotent CMS seed & dry-run validation CLI.
// Extracts REAL data from:
//   - src/lib/deptDefaults.js
//   - all 25 src/lib/offices/*/content.js modules (using an in-memory Vite glob shim; zero edits to source files)
//   - src/lib/charter/services.js
//
// Usage:
//   node scripts/seed-cms.mjs --dry-run    # Validates 100% of offices against Zod & prints size report (no credentials needed)
//   node scripts/seed-cms.mjs --apply      # Seeds Firestore & publishes initial revisions (requires PRIVATE_FIREBASE_SERVICE_ACCOUNT)

import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import vm from 'node:vm';

import { CANONICAL_OFFICES, normalizeOfficeId, slugifyKey } from '../src/lib/cms/officeIds.js';
import { OfficeCoreSchema, ServiceSchema, StaffSchema } from '../src/lib/cms/schemas/entities.js';
import { validateBlock } from '../src/lib/cms/schemas/blocks.js';
import { publishOffice } from '../src/lib/cms/publisher.js';
import { DEPT_DEFAULTS, getDeptDefaults } from '../src/lib/deptDefaults.js';
import { offices as CHARTER_OFFICES, services as CHARTER_SERVICES } from '../src/lib/charter/services.js';

const ROOT = process.cwd();
const APPLY = process.argv.includes('--apply');

// ---------------------------------------------------------------------------
// Minimal in-memory Firestore double for --dry-run publish verification
// ---------------------------------------------------------------------------
function createDryRunDb() {
	const store = new Map();

	function makeDocRef(fullPath) {
		return {
			id: fullPath.split('/').pop(),
			path: fullPath,
			async get() {
				const data = store.get(fullPath);
				return {
					id: fullPath.split('/').pop(),
					exists: data !== undefined,
					data: () => (data === undefined ? undefined : structuredClone(data))
				};
			},
			async set(data, opts) {
				const prev = store.get(fullPath) || {};
				const next = opts?.merge ? { ...prev, ...structuredClone(data) } : structuredClone(data);
				store.set(fullPath, next);
			},
			async update(data) {
				const prev = store.get(fullPath);
				if (prev === undefined) throw new Error(`update missing doc: ${fullPath}`);
				store.set(fullPath, { ...prev, ...structuredClone(data) });
			},
			async delete() {
				store.delete(fullPath);
			},
			collection(sub) {
				return makeCollectionRef(`${fullPath}/${sub}`);
			}
		};
	}

	function makeCollectionRef(colPath, filters = []) {
		return {
			doc(id) {
				const docId = id || `auto_${Math.random().toString(36).slice(2, 10)}`;
				return makeDocRef(`${colPath}/${docId}`);
			},
			where(field, op, value) {
				return makeCollectionRef(colPath, [...filters, { field, op, value }]);
			},
			async get() {
				const prefix = `${colPath}/`;
				const docs = [];
				for (const [k, v] of store.entries()) {
					if (!k.startsWith(prefix)) continue;
					const rest = k.slice(prefix.length);
					if (rest.includes('/')) continue; // skip nested subcollections
					const matches = filters.every((f) => {
						if (f.op === '==') return v?.[f.field] === f.value;
						return true;
					});
					if (matches) {
						docs.push({
							id: rest,
							exists: true,
							data: () => structuredClone(v)
						});
					}
				}
				return { docs, empty: docs.length === 0, size: docs.length };
			}
		};
	}

	return {
		collection: (name) => makeCollectionRef(name),
		_store: store
	};
}

// ---------------------------------------------------------------------------
// Safe loader for src/lib/offices/*/content.js without modifying source files.
// Replaces Vite's `import.meta.glob(...)` and resolves relative ESM imports in memory.
// ---------------------------------------------------------------------------
function loadOfficeContentModule(moduleName, cache = new Map()) {
	if (!moduleName) return null;
	if (cache.has(moduleName)) return cache.get(moduleName);
	const filePath = path.join(ROOT, 'src', 'lib', 'offices', moduleName, 'content.js');
	if (!fs.existsSync(filePath)) return null;

	// Placeholder prevents circular loops
	cache.set(moduleName, null);

	let code = fs.readFileSync(filePath, 'utf8');

	// Replace Vite import.meta.glob calls with a deterministic placeholder map
	code = code.replace(
		/import\.meta\.glob\s*\([^)]*\)/g,
		`new Proxy({}, { get: (_t, key) => '/__asset__/${moduleName}/' + String(key).replace(/^\\.\\//, '') })`
	);

	// Rewrite static default asset imports (e.g. `import form from './forms/file.png?url';`)
	code = code.replace(
		/import\s+([a-zA-Z0-9_$]+)\s+from\s+['"]([^'"]+)['"]\s*;?/g,
		(_m, ident, rel) => `const ${ident} = ${JSON.stringify(`/__asset__/${moduleName}/${rel.replace(/^\.\//, '').replace(/\?.*$/, '')}`)};`
	);

	// Rewrite static ESM named import statements into in-memory sibling resolution
	code = code.replace(
		/import\s*\{([^}]*)\}\s*from\s*['"]([^'"]+)['"]\s*;?/g,
		(_m, specs, rel) => {
			if (rel.endsWith('/photos.js') || rel === './photos.js') {
				return `const { ${specs} } = { portrait: (name) => '/__asset__/${moduleName}/photos/' + name };`;
			}
			const clean = rel.replace(/^\.\.\//, '').replace(/\/content\.js$/, '').replace(/\.js$/, '');
			return `const { ${specs} } = __loadSibling(${JSON.stringify(rel)}, ${JSON.stringify(clean)});`;
		}
	);

	// Collect export names and rewrite ESM exports to CommonJS return object for vm execution
	const exportNames = [];
	code = code.replace(/export\s+(const|let|var)\s+([a-zA-Z0-9_$]+)/g, (_m, kw, name) => {
		exportNames.push(name);
		return `${kw} ${name}`;
	});
	code = code.replace(/export\s+function\s+([a-zA-Z0-9_$]+)/g, (_m, name) => {
		exportNames.push(name);
		return `function ${name}`;
	});

	const __loadSibling = (rel, clean) => {
		const targetFile = path.resolve(path.dirname(filePath), rel);
		if (targetFile.endsWith('/content.js')) {
			const siblingName = path.basename(path.dirname(targetFile));
			return loadOfficeContentModule(siblingName, cache) || {};
		}
		if (fs.existsSync(targetFile) && targetFile.endsWith('.js')) {
			let sibCode = fs.readFileSync(targetFile, 'utf8');
			const sibExports = [];
			sibCode = sibCode.replace(/export\s+(const|let|var)\s+([a-zA-Z0-9_$]+)/g, (_m, kw, n) => {
				sibExports.push(n);
				return `${kw} ${n}`;
			});
			sibCode = sibCode.replace(/export\s+function\s+([a-zA-Z0-9_$]+)/g, (_m, n) => {
				sibExports.push(n);
				return `function ${n}`;
			});
			const sibBox = { module: { exports: {} }, exports: {}, Proxy, Set, Map, Date, Math, Number, String, Array, Object, JSON };
			vm.runInNewContext(`${sibCode}\nmodule.exports = { ${sibExports.join(', ')} };`, sibBox, { filename: targetFile });
			return sibBox.module.exports;
		}
		return loadOfficeContentModule(clean, cache) || {};
	};

	const wrapped = `${code}\nmodule.exports = { ${exportNames.join(', ')} };`;
	const sandbox = {
		module: { exports: {} },
		exports: {},
		console,
		__loadSibling,
		Proxy,
		Set,
		Map,
		Date,
		Math,
		Number,
		String,
		Array,
		Object,
		JSON
	};
	vm.runInNewContext(wrapped, sandbox, { filename: filePath });
	cache.set(moduleName, sandbox.module.exports);
	return sandbox.module.exports;
}

function replaceInfinity(value) {
	if (value === Infinity || value === -Infinity) return null;
	if (Array.isArray(value)) return value.map(replaceInfinity);
	if (value && typeof value === 'object') {
		const out = {};
		for (const [k, v] of Object.entries(value)) out[k] = replaceInfinity(v);
		return out;
	}
	return value;
}

function safeStr(val, max = 500) {
	if (val === null || val === undefined) return '';
	return String(val).slice(0, max);
}

function extractBookFromModule(mod, meta) {
	if (!mod) return null;
	const candidates = [
		mod[meta.contentModule],
		mod.tourism,
		mod.council,
		mod.vice,
		mod.permits,
		mod.registrar,
		mod.slaughter,
		mod.health
	];
	for (const c of candidates) {
		if (c && typeof c === 'object' && (Array.isArray(c.needs) || Array.isArray(c.staff))) {
			return c;
		}
	}
	return null;
}

function buildOfficeBundle(meta, contentCache) {
	const defaults = getDeptDefaults(meta.deptDefaultsKey) || getDeptDefaults(meta.routeDir) || {};
	const mod = meta.contentModule ? contentCache.get(meta.contentModule) : null;
	const book = extractBookFromModule(mod, meta);
	const now = new Date().toISOString();

	const office = {
		officeId: meta.officeId,
		slug: meta.officeId,
		routeAliases: [...new Set([slugifyKey(meta.routeDir), ...meta.aliases.map(slugifyKey)])],
		name: safeStr(defaults.officeName || meta.displayName, 240),
		shortCode: safeStr(defaults.officeCode || '', 40),
		category: safeStr(defaults.category || '', 160),
		tagline: safeStr(defaults.tagline || '', 600),
		description: safeStr(defaults.tagline || meta.displayName, 1000),
		layoutTemplate: meta.layoutTemplate,
		charterSlug: meta.charterSlug,
		citizensCharterUrl: safeStr(
			defaults.citizensCharterUrl || (meta.charterSlug ? `/citizens-charter/${meta.charterSlug}` : '/citizens-charter'),
			400
		),
		typewriterWords: Array.isArray(defaults.typewriterWords)
			? defaults.typewriterWords.filter(Boolean).map((w) => safeStr(w, 200))
			: [],
		schedule: {
			hours: safeStr(defaults.schedule?.hours || '', 240),
			location: safeStr(defaults.schedule?.location || 'Tanauan Municipal Hall, Real St., Tanauan, Leyte', 400),
			contactNumber: safeStr(defaults.schedule?.contactNumber || '', 160),
			contactNumbers: Array.isArray(mod?.hotlines) ? mod.hotlines.map(String) : [],
			email: safeStr(defaults.schedule?.email || '', 160),
			helpline: safeStr(defaults.schedule?.helpline || '', 240)
		},
		mandates: Array.isArray(defaults.mandates)
			? defaults.mandates
					.filter((m) => m && m.title)
					.map((m) => ({
						index: m.index ? safeStr(m.index, 20) : undefined,
						code: m.code ? safeStr(m.code, 40) : undefined,
						title: safeStr(m.title, 240),
						description: safeStr(m.description || '', 2000),
						tag: m.tag ? safeStr(m.tag, 80) : undefined,
						details: Array.isArray(m.details) ? m.details.map((d) => safeStr(d, 500)) : []
					}))
			: [],
		stats: Array.isArray(defaults.stats)
			? defaults.stats
					.filter((s) => s && s.value !== undefined && s.label)
					.map((s) => ({
						value: safeStr(s.value, 40),
						suffix: safeStr(s.suffix || '', 20),
						label: safeStr(s.label, 120),
						description: safeStr(s.description || '', 300)
					}))
			: [],
		relatedLinks: [{ label: 'All offices', href: '/Offices' }],
		featuredStaffIds: [],
		head: defaults.head
			? {
					name: safeStr(defaults.head.name || '', 200),
					title: safeStr(defaults.head.title || '', 200),
					term: safeStr(defaults.head.term || 'Department Head', 120),
					quote: safeStr(defaults.head.quote || '', 1000),
					credentials: Array.isArray(defaults.head.credentials)
						? defaults.head.credentials.map((c) => safeStr(c, 200))
						: [],
					room: safeStr(defaults.head.room || '', 240),
					schedule: safeStr(defaults.head.schedule || '', 240),
					...(defaults.head.image ? { image: safeStr(defaults.head.image, 500) } : {})
				}
			: undefined,
		workflowStatus: 'draft',
		review: {},
		publishedRevisionId: null,
		schemaVersion: 1,
		updatedBy: 'seed-cli',
		createdAt: now,
		updatedAt: now
	};

	// --- Staff (deduped by localId or name) ---
	const staff = [];
	const seenStaff = new Set();
	const rawStaffList = [
		...(Array.isArray(book?.staff) ? book.staff : []),
		...(Array.isArray(mod?.staff) ? mod.staff : []),
		...(Array.isArray(mod?.clerks) ? mod.clerks : [])
	];
	for (const s of rawStaffList) {
		if (!s || !s.name) continue;
		const localId = slugifyKey(s.id || s.name);
		if (!localId || seenStaff.has(localId)) continue;
		seenStaff.add(localId);
		staff.push({
			id: `${meta.officeId}_staff_${localId}`,
			officeId: meta.officeId,
			localId,
			name: safeStr(s.name, 200),
			title: safeStr(s.title || s.role || '', 240),
			unit: s.unit ? safeStr(s.unit, 160) : undefined,
			credentials: [],
			isDepartmentHead: false,
			active: true,
			order: staff.length,
			schemaVersion: 1,
			updatedBy: 'seed-cli',
			createdAt: now,
			updatedAt: now
		});
	}

	// --- Services (merge office `content.js` needs + Citizen's Charter services) ---
	const services = [];
	const seenServiceKeys = new Set();

	if (Array.isArray(book?.needs)) {
		for (const need of book.needs) {
			for (const prog of need?.programs || []) {
				if (!prog || !prog.title) continue;
				const progId = slugifyKey(prog.id || prog.label || prog.title);
				const svcId = `${meta.officeId}_${progId}`;
				if (seenServiceKeys.has(svcId)) continue;
				seenServiceKeys.add(svcId);

				const rawForms = prog.form ? (Array.isArray(prog.form) ? prog.form : [prog.form]) : [];
				services.push({
					id: svcId,
					officeId: meta.officeId,
					needGroup: slugifyKey(need.id || 'general') || 'general',
					needQuestion: need.question ? safeStr(need.question, 240) : undefined,
					programId: progId,
					label: safeStr(prog.label || prog.title, 200),
					title: safeStr(prog.title, 300),
					processingTime: safeStr(prog.time || '', 160),
					feeText: safeStr(prog.fee || 'Free', 240),
					...(prog.who?.question && Array.isArray(prog.who?.options)
						? {
								who: {
									question: safeStr(prog.who.question, 240),
									options: prog.who.options.map(([k, v]) => [safeStr(k, 80), safeStr(v, 160)])
								}
							}
						: {}),
					...(prog.by ? { by: replaceInfinity(prog.by) } : {}),
					papers: Array.isArray(prog.papers)
						? prog.papers
								.filter((p) => p && p.name)
								.map((p, idx) => ({
									id: slugifyKey(p.id || `paper-${idx}`),
									name: safeStr(p.name, 400),
									...(p.note ? { note: safeStr(p.note, 600) } : {}),
									from: safeStr(p.from || 'home', 120),
									...(Array.isArray(p.who) ? { who: p.who.map(String) } : {})
								}))
						: [],
					stepsAfter: Array.isArray(prog.after)
						? prog.after
								.filter((st) => st && (st.text || typeof st === 'string'))
								.map((st) =>
									typeof st === 'string'
										? { at: office.name, text: safeStr(st, 1000) }
										: { at: safeStr(st.at || '', 200), text: safeStr(st.text, 1000) }
								)
						: [],
					assignedStaffIds: Array.isArray(prog.staff) ? prog.staff.map(String) : [],
					forms: rawForms
						.filter((f) => f && f.name)
						.map((f) => ({
							...(f.file ? { file: safeStr(f.file, 200) } : {}),
							name: safeStr(f.name, 300),
							...(f.url ? { url: safeStr(f.url, 600) } : {})
						})),
					...(prog.note ? { note: safeStr(prog.note, 1000) } : {}),
					showInCharter: Boolean(meta.charterSlug),
					showInOfficeGuide: true,
					order: services.length,
					status: 'draft',
					schemaVersion: 1,
					updatedBy: 'seed-cli',
					createdAt: now,
					updatedAt: now
				});
			}
		}
	}

	// Attach any Citizen's Charter services not already present in content.js
	if (meta.charterSlug && Array.isArray(CHARTER_SERVICES)) {
		const charterMatches = CHARTER_SERVICES.filter(
			(cs) => normalizeOfficeId(cs.office) === meta.officeId || slugifyKey(cs.office) === slugifyKey(meta.charterSlug)
		);
		for (const cs of charterMatches) {
			const progId = slugifyKey(cs.id || cs.name || cs.title || `svc-${services.length}`);
			const svcId = `${meta.officeId}_charter_${progId}`;
			if (seenServiceKeys.has(svcId)) continue;
			seenServiceKeys.add(svcId);
			services.push({
				id: svcId,
				officeId: meta.officeId,
				needGroup: 'charter',
				programId: progId,
				label: safeStr(cs.name || cs.title, 200),
				title: safeStr(cs.title || cs.name, 300),
				processingTime: safeStr(cs.time || cs.processingTime || '', 160),
				feeText: safeStr(cs.fee || cs.fees || 'See charter', 240),
				classification: cs.kind ? safeStr(cs.kind, 120) : undefined,
				papers: Array.isArray(cs.requirements)
					? cs.requirements.slice(0, 40).map((r, i) => ({
							id: `req-${i}`,
							name: safeStr(typeof r === 'string' ? r : r?.text || r?.name || '', 400),
							from: safeStr(typeof r === 'object' && r?.where ? r.where : 'home', 120)
						})).filter((p) => p.name)
					: [],
				stepsAfter: Array.isArray(cs.steps)
					? cs.steps.slice(0, 30).map((st) =>
							typeof st === 'string'
								? { at: office.name, text: safeStr(st, 1000) }
								: {
										at: safeStr(st.where || st.office || '', 200),
										text: safeStr(st.action || st.text || st.step || 'Proceed to counter', 1000),
										...(st.time ? { time: safeStr(st.time, 120) } : {}),
										...(st.fee ? { fee: safeStr(st.fee, 120) } : {}),
										...(st.person ? { person: safeStr(st.person, 200) } : {})
									}
						)
					: [],
				assignedStaffIds: [],
				forms: [],
				keywords: Array.isArray(cs.words) ? cs.words.slice(0, 30).map((w) => safeStr(w, 80)) : [],
				showInCharter: true,
				showInOfficeGuide: false,
				order: services.length,
				status: 'draft',
				schemaVersion: 1,
				updatedBy: 'seed-cli',
				createdAt: now,
				updatedAt: now
			});
		}
	}

	// --- Typed Dynamic Zone Blocks ---
	const blocks = [];
	const pushBlock = (blockType, slot, data, locked = true) => {
		const id = `${meta.officeId}_${blockType.replace(/\./g, '_')}_${blocks.length}`;
		blocks.push({
			id,
			slot,
			blockType,
			schemaVersion: 1,
			order: blocks.length * 10,
			visible: true,
			locked,
			status: 'draft',
			data: replaceInfinity(data),
			createdBy: 'seed-cli',
			updatedBy: 'seed-cli',
			createdAt: now,
			updatedAt: now
		});
	};

	// Office-specific domain blocks detected from module exports
	if (Array.isArray(mod?.week) && meta.officeId === 'menro') {
		pushBlock('office.weekly_schedule', 'opening', {
			heading: 'Garbage collection schedule',
			scheduleKind: 'collection',
			days: mod.week.map((d) => ({
				day: safeStr(d.day, 60),
				stops: (d.stops || []).map((st) => ({
					primary: safeStr(st[0], 200),
					...(st[1] ? { secondary: safeStr(st[1], 240) } : {})
				}))
			}))
		});
	}

	if (Array.isArray(mod?.bins) && meta.officeId === 'menro') {
		pushBlock('office.classification_guide', 'before_services', {
			heading: 'Waste segregation guide',
			categories: mod.bins.map((b) => ({
				id: slugifyKey(b.id || b.name),
				name: safeStr(b.name, 200),
				...(b.local ? { localName: safeStr(b.local, 200) } : {}),
				items: Array.isArray(b.items) ? b.items.map((i) => safeStr(i, 300)) : []
			}))
		});
	}

	if (Array.isArray(mod?.hotlines) && meta.officeId === 'mdrrmo') {
		pushBlock('office.emergency_response', 'opening', {
			heading: 'Emergency response hotlines',
			hotlines: mod.hotlines.map(String),
			radioFrequency: mod.radio ? safeStr(mod.radio, 60) : undefined,
			evacuationContact: mod.evacuationCall ? safeStr(mod.evacuationCall, 160) : undefined,
			playbooks: Array.isArray(mod.roads)
				? mod.roads.map((r) => ({
						id: slugifyKey(r.id || r.name),
						name: safeStr(r.name, 200),
						...(r.guide?.url ? { guideUrl: safeStr(r.guide.url, 500) } : {}),
						stops: (r.stops || []).map((st) => ({
							title: safeStr(st.title, 200),
							text: safeStr(st.text, 800),
							...(st.call ? { call: safeStr(st.call, 60) } : {}),
							say: Array.isArray(st.say) ? st.say.map((s) => safeStr(s, 300)) : []
						}))
					}))
				: []
		});
	}

	if (Array.isArray(mod?.buildingTypes) && meta.officeId === 'planning') {
		pushBlock('office.fee_calculator', 'before_services', {
			heading: 'Locational clearance fee schedule',
			calculatorKind: 'planning_clearance',
			currency: 'PHP',
			tiers: mod.buildingTypes.map((bt) => ({
				id: slugifyKey(bt.id || bt.label),
				label: safeStr(bt.label, 200),
				brackets: (bt.tiers || []).map((t) => ({
					upTo: t.upTo === Infinity ? null : Number(t.upTo),
					fee: Number(t.fee),
					...(t.over !== undefined ? { over: Number(t.over) } : {})
				}))
			})),
			config: {
				certificationFeePerHectare: mod.CERTIFICATION_FEE ?? 500,
				clearanceTime: mod.CLEARANCE_TIME ?? '20 to 30 minutes'
			}
		});
	}

	if (Array.isArray(mod?.fees) && meta.officeId === 'civil-registrar') {
		pushBlock('office.fee_calculator', 'after_about', {
			heading: 'Civil registry fees',
			calculatorKind: 'registrar_fees',
			currency: 'PHP',
			rateTables: [
				{
					id: 'registrar_schedule',
					title: 'Statutory & Certification Fees',
					rows: mod.fees.slice(0, 60).map((f, i) => ({
						id: `fee-${i}`,
						label: safeStr(f.name || f.title || f.label || `Fee ${i + 1}`, 300),
						amount: f.amount ?? f.fee ?? null,
						note: f.note ? safeStr(f.note, 400) : undefined
					}))
				}
			]
		});
	}

	if (meta.officeId === 'treasurer') {
		pushBlock('office.fee_calculator', 'opening', {
			heading: 'Cashier & tax calculator',
			calculatorKind: 'treasurer_cashier',
			currency: 'PHP',
			notes: [
				'Individual cedula: ₱5 basic + ₱1 per ₱1,000 income (capped at ₱5,000).',
				'Business cedula: ₱500 basic + ₱2 per ₱5,000 gross receipts/property value (capped at ₱10,000).',
				'Real property tax: 20% discount when paid in Q1 with no unpaid arrears.'
			]
		});
	}

	if (Array.isArray(mod?.stages) && meta.officeId === 'procurement') {
		pushBlock('office.process_stages', 'opening', {
			heading: 'Procurement stages',
			stages: mod.stages.map((st, i) => ({
				id: `stage-${i}`,
				order: i,
				title: safeStr(typeof st === 'string' ? st : st.title || st.name || `Stage ${i + 1}`, 240),
				description: typeof st === 'object' && st.text ? safeStr(st.text, 1000) : undefined
			}))
		});
	}

	if (Array.isArray(mod?.steps) && meta.officeId === 'legislative-staff') {
		pushBlock('office.process_stages', 'opening', {
			heading: 'Legislative record steps',
			stages: mod.steps.map((st, i) => ({
				id: `step-${i}`,
				order: i,
				title: safeStr(typeof st === 'string' ? st : st.title || st.name || `Step ${i + 1}`, 240),
				description: typeof st === 'object' && st.text ? safeStr(st.text, 1000) : undefined
			}))
		});
	}

	if (Array.isArray(mod?.doors) && meta.officeId === 'mayor') {
		pushBlock('office.facility_directory', 'opening', {
			heading: "Doors at the Mayor's Office",
			directoryKind: 'doors',
			entries: mod.doors.map((d, i) => ({
				id: slugifyKey(d.id || d.name || `door-${i}`),
				name: safeStr(d.name || d.title || `Door ${i + 1}`, 200),
				description: d.text || d.description ? safeStr(d.text || d.description, 800) : undefined,
				href: d.href ? safeStr(d.href, 400) : undefined
			}))
		});
	}

	if (Array.isArray(mod?.plots) && meta.officeId === 'cemetery') {
		pushBlock('office.facility_directory', 'opening', {
			heading: 'Municipal cemetery plots',
			directoryKind: 'plots',
			entries: mod.plots.map((p, i) => ({
				id: slugifyKey(p.id || p.name || `plot-${i}`),
				name: safeStr(p.name || p.label || `Plot ${i + 1}`, 200),
				description: p.note || p.text ? safeStr(p.note || p.text, 800) : undefined,
				details: replaceInfinity(typeof p === 'object' ? p : { value: p })
			}))
		});
	}

	// Default service picker for offices with services when no custom opening widget was pushed
	if (!blocks.some((b) => b.slot === 'opening')) {
		pushBlock('office.service_picker', 'opening', {
			variant: meta.officeId,
			heading: office.name,
			needId: book?.needs?.[0]?.id || undefined
		});
	}

	// Team roster block from units or crew exports
	const rawGroups = Array.isArray(mod?.units)
		? mod.units
		: Array.isArray(mod?.crew)
			? mod.crew
			: null;
	if (rawGroups && rawGroups.length > 0) {
		pushBlock('office.team_roster', 'after_about', {
			heading: Array.isArray(mod?.units) ? 'Units in this office' : 'Team & field crew',
			style: Array.isArray(mod?.units) ? 'units' : 'crew',
			groups: rawGroups.map((g, i) => ({
				id: slugifyKey(g.name || g.title || `group-${i}`),
				name: safeStr(g.name || g.title || `Group ${i + 1}`, 200),
				staffIds: Array.isArray(g.people)
					? g.people.map((p) => (typeof p === 'string' ? p : slugifyKey(p?.id || p?.name || ''))).filter(Boolean)
					: [],
				members: Array.isArray(g.people)
					? g.people
							.filter((p) => p && typeof p === 'object' && p.name)
							.map((p) => ({
								id: slugifyKey(p.id || p.name),
								name: safeStr(p.name, 200),
								title: safeStr(p.title || '', 240)
							}))
					: []
			}))
		});
	}

	// Reusable core blocks from deptDefaults (unlocked so office_editor can manage/reorder)
	if (office.stats.length > 0) {
		pushBlock(
			'core.stats_grid',
			'custom_sections',
			{ heading: 'Office at a glance', items: office.stats },
			false
		);
	}

	if (Array.isArray(defaults.downloadableForms) && defaults.downloadableForms.length > 0) {
		pushBlock(
			'core.download_list',
			'custom_sections',
			{
				heading: 'Downloadable forms & checklists',
				items: defaults.downloadableForms.map((f, i) => ({
					id: `${meta.officeId}_form_${i + 1}`,
					...(f.index ? { index: safeStr(f.index, 20) } : {}),
					...(f.category ? { category: safeStr(f.category, 160) } : {}),
					title: safeStr(f.title, 300),
					...(f.type ? { type: safeStr(f.type, 160) } : {}),
					...(f.description ? { description: safeStr(f.description, 1500) } : {}),
					...(f.format ? { format: safeStr(f.format, 120) } : {}),
					...(f.fileSize ? { fileSize: safeStr(f.fileSize, 40) } : {}),
					url: safeStr(f.url || f.downloadUrl || '#', 600),
					...(f.downloadUrl ? { downloadUrl: safeStr(f.downloadUrl, 600) } : {}),
					...(f.htmlUrl ? { htmlUrl: safeStr(f.htmlUrl, 600) } : {}),
					requirements: Array.isArray(f.requirements)
						? f.requirements.map((r) => safeStr(r, 600))
						: []
				}))
			},
			false
		);
	}

	return { office, blocks, services, staff };
}

export async function runSeed({ apply = false, targetDb = null, quiet = false } = {}) {
	const contentCache = new Map();
	for (const meta of CANONICAL_OFFICES) {
		if (meta.contentModule && !contentCache.has(meta.contentModule)) {
			loadOfficeContentModule(meta.contentModule, contentCache);
		}
	}

	const db = targetDb || (apply ? await loadLiveDb() : createDryRunDb());
	const systemActor = { uid: 'seed-cli', name: 'CMS Seed CLI', role: 'super_admin', isSuperAdmin: true, isInformationOfficer: false, isOfficeEditor: false, assignedOfficeIds: ['*'] };

	const report = {
		mode: apply ? 'apply' : 'dry-run',
		officesProcessed: 0,
		totalBlocks: 0,
		totalServices: 0,
		totalStaff: 0,
		errors: [],
		sizes: []
	};

	for (const meta of CANONICAL_OFFICES) {
		const bundle = buildOfficeBundle(meta, contentCache);
		const oRes = OfficeCoreSchema.safeParse(bundle.office);
		if (!oRes.success) {
			report.errors.push({ officeId: meta.officeId, scope: 'office', issues: oRes.error.issues });
			continue;
		}
		for (const b of bundle.blocks) {
			const bRes = validateBlock(b);
			if (!bRes.success) {
				report.errors.push({ officeId: meta.officeId, scope: `block:${b.id}`, issues: bRes.error });
			}
		}
		for (const s of bundle.services) {
			const sRes = ServiceSchema.safeParse(s);
			if (!sRes.success) {
				report.errors.push({ officeId: meta.officeId, scope: `service:${s.id}`, issues: sRes.error.issues });
			}
		}
		for (const m of bundle.staff) {
			const mRes = StaffSchema.safeParse(m);
			if (!mRes.success) {
				report.errors.push({ officeId: meta.officeId, scope: `staff:${m.id}`, issues: mRes.error.issues });
			}
		}

		// Write bundle
		const officeRef = db.collection('offices').doc(meta.officeId);
		await officeRef.set(bundle.office);
		for (const b of bundle.blocks) {
			await officeRef.collection('blocks').doc(b.id).set(b);
		}
		for (const s of bundle.services) {
			await db.collection('services').doc(s.id).set(s);
		}
		for (const m of bundle.staff) {
			await db.collection('staff').doc(m.id).set(m);
		}

		// Materialize published snapshot & verify size budget
		const snapshot = await publishOffice(
			db,
			{ officeId: meta.officeId, actor: systemActor, summary: 'Initial CMS seed' },
			{ purgeEdgeCache: async () => ({ purged: false, reason: 'seed' }) }
		);
		const bytes = Buffer.byteLength(JSON.stringify(snapshot), 'utf8');

		report.officesProcessed++;
		report.totalBlocks += bundle.blocks.length;
		report.totalServices += bundle.services.length;
		report.totalStaff += bundle.staff.length;
		report.sizes.push({
			officeId: meta.officeId,
			bytes,
			kb: Number((bytes / 1024).toFixed(1)),
			blocks: bundle.blocks.length,
			services: bundle.services.length,
			staff: bundle.staff.length
		});
	}

	report.sizes.sort((a, b) => b.bytes - a.bytes);
	report.maxKb = report.sizes[0]?.kb ?? 0;
	report.avgKb = report.sizes.length
		? Number((report.sizes.reduce((s, r) => s + r.kb, 0) / report.sizes.length).toFixed(1))
		: 0;

	if (!quiet) {
		console.log(`=== CMS Seed Report (${report.mode}) ===`);
		console.log(
			`Offices: ${report.officesProcessed}/${CANONICAL_OFFICES.length} | Blocks: ${report.totalBlocks} | Services: ${report.totalServices} | Staff: ${report.totalStaff}`
		);
		console.log(
			`Snapshot size — Avg: ${report.avgKb} KB | Max: ${report.maxKb} KB (${((report.maxKb / 1024) * 100).toFixed(2)}% of Firestore 1 MiB limit)`
		);
		console.log('Top 10 largest materialized office snapshots:');
		for (const row of report.sizes.slice(0, 10)) {
			console.log(
				`  ${row.officeId.padEnd(24)} | ${String(row.kb).padStart(5)} KB | ${row.blocks} blocks | ${row.services} services | ${row.staff} staff`
			);
		}
		if (report.errors.length > 0) {
			console.error(`Validation errors (${report.errors.length}):`);
			console.error(JSON.stringify(report.errors.slice(0, 5), null, 2));
		} else {
			console.log('Validation errors: 0');
		}
	}

	return report;
}

async function loadLiveDb() {
	const { initializeApp, cert, getApps } = await import('firebase-admin/app');
	const { getFirestore } = await import('firebase-admin/firestore');

	let serviceAccount = null;
	const rawVal = process.env.PRIVATE_FIREBASE_SERVICE_ACCOUNT || process.env.FIREBASE_SERVICE_ACCOUNT;
	if (rawVal) {
		const trimmed = rawVal.trim();
		if (trimmed.startsWith('{')) {
			serviceAccount = JSON.parse(trimmed);
		} else {
			serviceAccount = JSON.parse(Buffer.from(trimmed, 'base64').toString('utf8'));
		}
	} else if (process.env.FIREBASE_SERVICE_ACCOUNT_PATH) {
		const resolved = path.resolve(process.env.FIREBASE_SERVICE_ACCOUNT_PATH);
		serviceAccount = JSON.parse(fs.readFileSync(resolved, 'utf8'));
	}

	if (!serviceAccount) {
		throw new Error(
			'Missing Firebase credentials. Run with: node --env-file=.env scripts/seed-cms.mjs --apply'
		);
	}

	const app = getApps().length ? getApps()[0] : initializeApp({ credential: cert(serviceAccount) });
	const db = getFirestore(app);
	db.settings({ ignoreUndefinedProperties: true });
	return db;
}

if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
	runSeed({ apply: APPLY })
		.then((r) => {
			if (r.errors.length > 0) process.exit(1);
		})
		.catch((err) => {
			console.error('Seed failed:', err);
			process.exit(1);
		});
}
