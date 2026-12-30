// Schema Versioning Pattern: pure read-time upcasters.
// Every stored CMS document carries `schemaVersion`. When schemas evolve, add an upcaster
// `v -> v+1` here so legacy Firestore documents upgrade transparently on read without downtime.

export const CURRENT_SCHEMA_VERSION = 1;

const BLOCK_UPCASTERS = {
	// Example for future use:
	// 1: (block) => ({ ...block, schemaVersion: 2, data: { ...block.data } })
};

const OFFICE_UPCASTERS = {};
const PAGE_UPCASTERS = {};
const SERVICE_UPCASTERS = {};

function runUpcasters(doc, upcasters, targetVersion = CURRENT_SCHEMA_VERSION) {
	if (!doc || typeof doc !== 'object') return doc;
	let current = { ...doc };
	let version = Number.isInteger(current.schemaVersion) && current.schemaVersion >= 1
		? current.schemaVersion
		: 1;

	while (version < targetVersion) {
		const fn = upcasters[version];
		if (!fn) break;
		current = fn(current);
		version = Number.isInteger(current.schemaVersion) ? current.schemaVersion : version + 1;
	}

	current.schemaVersion = version;
	return current;
}

export function upcastBlock(block) {
	return runUpcasters(block, BLOCK_UPCASTERS);
}

export function upcastOffice(office) {
	return runUpcasters(office, OFFICE_UPCASTERS);
}

export function upcastPage(page) {
	return runUpcasters(page, PAGE_UPCASTERS);
}

export function upcastService(service) {
	return runUpcasters(service, SERVICE_UPCASTERS);
}
