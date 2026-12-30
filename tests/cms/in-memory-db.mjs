// Lightweight in-memory Firestore double for unit tests and dry-run verification.
// Supports collections, subcollections, doc get/set/update/delete, where('=='), orderBy, limit, batch.

export function createInMemoryDb() {
	const store = new Map();

	function makeDocRef(fullPath) {
		const id = fullPath.split('/').pop();
		return {
			id,
			path: fullPath,
			async get() {
				const data = store.get(fullPath);
				return {
					id,
					exists: data !== undefined,
					data: () => (data === undefined ? undefined : structuredClone(data))
				};
			},
			async set(data, opts) {
				const prev = store.get(fullPath) || {};
				const next = opts?.merge
					? { ...structuredClone(prev), ...structuredClone(data) }
					: structuredClone(data);
				store.set(fullPath, next);
			},
			async update(data) {
				const prev = store.get(fullPath);
				if (prev === undefined) throw new Error(`Document does not exist: ${fullPath}`);
				store.set(fullPath, { ...structuredClone(prev), ...structuredClone(data) });
			},
			async delete() {
				store.delete(fullPath);
			},
			collection(subName) {
				return makeCollectionRef(`${fullPath}/${subName}`);
			}
		};
	}

	function makeCollectionRef(colPath, filters = [], sortSpec = null, maxDocs = null) {
		return {
			doc(id) {
				const docId = id || `auto_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
				return makeDocRef(`${colPath}/${docId}`);
			},
			async add(data) {
				const ref = this.doc();
				await ref.set(data);
				return ref;
			},
			where(field, op, value) {
				return makeCollectionRef(colPath, [...filters, { field, op, value }], sortSpec, maxDocs);
			},
			orderBy(field, direction = 'asc') {
				return makeCollectionRef(colPath, filters, { field, direction }, maxDocs);
			},
			limit(n) {
				return makeCollectionRef(colPath, filters, sortSpec, n);
			},
			async get() {
				const prefix = `${colPath}/`;
				let entries = [];
				for (const [k, v] of store.entries()) {
					if (!k.startsWith(prefix)) continue;
					const rest = k.slice(prefix.length);
					if (rest.includes('/')) continue;
					const matches = filters.every((f) => {
						if (f.op === '==') return v?.[f.field] === f.value;
						if (f.op === 'in') return Array.isArray(f.value) && f.value.includes(v?.[f.field]);
						return true;
					});
					if (matches) entries.push({ id: rest, data: v });
				}
				if (sortSpec) {
					const dir = sortSpec.direction === 'desc' ? -1 : 1;
					entries.sort((a, b) => {
						const av = a.data?.[sortSpec.field];
						const bv = b.data?.[sortSpec.field];
						if (av === bv) return 0;
						return av > bv ? dir : -dir;
					});
				}
				if (typeof maxDocs === 'number') {
					entries = entries.slice(0, maxDocs);
				}
				const docs = entries.map((e) => ({
					id: e.id,
					exists: true,
					ref: makeDocRef(`${colPath}/${e.id}`),
					data: () => structuredClone(e.data)
				}));
				return { docs, empty: docs.length === 0, size: docs.length };
			}
		};
	}

	return {
		collection: (name) => makeCollectionRef(name),
		batch() {
			const ops = [];
			return {
				set(ref, data, opts) {
					ops.push(() => ref.set(data, opts));
				},
				update(ref, data) {
					ops.push(() => ref.update(data));
				},
				delete(ref) {
					ops.push(() => ref.delete());
				},
				async commit() {
					for (const op of ops) await op();
				}
			};
		},
		_store: store
	};
}
