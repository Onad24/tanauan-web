// Block Component Registry metadata (contract between backend CMS, Admin UI, and SvelteKit SDUI renderer).
// Pure module: no Node/env/Firestore imports.

/**
 * Every `blockType` maps 1:1 to a Zod schema in `src/lib/cms/schemas/blocks.js`
 * and to a Svelte component in the frontend Component Registry.
 */
export const BLOCK_REGISTRY = [
	// --- 9 Office Domain Widget Blocks ---
	{
		blockType: 'office.service_picker',
		label: 'Service Guide Picker',
		category: 'office',
		description: 'Interactive hero selector bound to this office’s canonical services list.',
		allowedSlots: ['opening', 'before_services', 'custom_sections'],
		defaultLocked: true,
		allowedOfficeIds: '*',
		fields: [
			{ name: 'variant', type: 'text', label: 'Widget Variant' },
			{ name: 'heading', type: 'text', label: 'Heading' },
			{ name: 'needId', type: 'text', label: 'Default Service Group ID' },
			{ name: 'highlightProgramIds', type: 'string_list', label: 'Highlighted Service IDs' },
			{ name: 'interactiveTabs', type: 'object_list', label: 'Interactive Tabs' },
			{ name: 'notes', type: 'key_value', label: 'Paper Note Overrides' }
		]
	},
	{
		blockType: 'office.team_roster',
		label: 'Office Units & Team Roster',
		category: 'office',
		description: 'Grouped organizational units, divisions, or crew directory referencing public staff.',
		allowedSlots: ['after_about', 'custom_sections'],
		defaultLocked: true,
		allowedOfficeIds: '*',
		fields: [
			{ name: 'heading', type: 'text', label: 'Heading' },
			{ name: 'style', type: 'select', label: 'Display Style', options: ['units', 'crew', 'team'] },
			{ name: 'groups', type: 'object_list', label: 'Units / Groups' }
		]
	},
	{
		blockType: 'office.weekly_schedule',
		label: 'Weekly / Zonal Schedule',
		category: 'office',
		description: 'Day-by-day collection routes, clinic hours, market schedules, or slaughter intake.',
		allowedSlots: ['opening', 'before_services', 'after_about', 'custom_sections'],
		defaultLocked: true,
		allowedOfficeIds: '*',
		fields: [
			{ name: 'heading', type: 'text', label: 'Heading' },
			{
				name: 'scheduleKind',
				type: 'select',
				label: 'Schedule Type',
				options: ['collection', 'clinic', 'market', 'slaughter', 'generic']
			},
			{ name: 'days', type: 'object_list', label: 'Daily Schedules' }
		]
	},
	{
		blockType: 'office.fee_calculator',
		label: 'Fee / Tax Calculator & Schedule',
		category: 'office',
		description: 'Parameterized rates, tiered fee brackets, and discount quarters.',
		allowedSlots: ['opening', 'before_services', 'after_about', 'custom_sections'],
		defaultLocked: true,
		allowedOfficeIds: '*',
		fields: [
			{ name: 'heading', type: 'text', label: 'Heading' },
			{
				name: 'calculatorKind',
				type: 'select',
				label: 'Calculator Kind',
				options: [
					'treasurer_cashier',
					'treasurer_quarters',
					'planning_clearance',
					'registrar_fees',
					'assessor_lot',
					'table'
				]
			},
			{ name: 'rateTables', type: 'object_list', label: 'Rate Tables' },
			{ name: 'tiers', type: 'object_list', label: 'Tiered Fee Brackets' },
			{ name: 'notes', type: 'string_list', label: 'Footnotes' }
		]
	},
	{
		blockType: 'office.process_stages',
		label: 'Process & Workflow Stages',
		category: 'office',
		description: 'Ordered step-by-step workflow (permits, procurement bids, ordinances, clearance).',
		allowedSlots: ['opening', 'before_services', 'after_about', 'custom_sections'],
		defaultLocked: true,
		allowedOfficeIds: '*',
		fields: [
			{ name: 'heading', type: 'text', label: 'Heading' },
			{ name: 'subtitle', type: 'text', label: 'Subtitle' },
			{ name: 'stages', type: 'object_list', label: 'Stages' }
		]
	},
	{
		blockType: 'office.emergency_response',
		label: 'Emergency Hotlines & Playbooks',
		category: 'office',
		description: 'Hotlines, radio frequencies, evacuation numbers, and step-by-step response flows.',
		allowedSlots: ['opening', 'before_services', 'after_about', 'custom_sections'],
		defaultLocked: true,
		allowedOfficeIds: ['mdrrmo'],
		fields: [
			{ name: 'hotlines', type: 'string_list', label: 'Hotline Numbers' },
			{ name: 'radioFrequency', type: 'text', label: 'Radio Frequency' },
			{ name: 'evacuationContact', type: 'text', label: 'Evacuation Hotline' },
			{ name: 'playbooks', type: 'object_list', label: 'Response Playbooks' }
		]
	},
	{
		blockType: 'office.classification_guide',
		label: 'Classification / Eligibility Guide',
		category: 'office',
		description: 'Categorized sorting, waste bins, scholarship eligibility, or coverage rules.',
		allowedSlots: ['opening', 'before_services', 'after_about', 'custom_sections'],
		defaultLocked: true,
		allowedOfficeIds: '*',
		fields: [
			{ name: 'heading', type: 'text', label: 'Heading' },
			{ name: 'subtitle', type: 'text', label: 'Subtitle' },
			{ name: 'categories', type: 'object_list', label: 'Categories' }
		]
	},
	{
		blockType: 'office.facility_directory',
		label: 'Facility / Desk / Spatial Directory',
		category: 'office',
		description: 'Hall doors, cemetery plots, market stalls, council seats, or land-use zones.',
		allowedSlots: ['opening', 'before_services', 'after_about', 'custom_sections'],
		defaultLocked: true,
		allowedOfficeIds: '*',
		fields: [
			{ name: 'heading', type: 'text', label: 'Heading' },
			{
				name: 'directoryKind',
				type: 'select',
				label: 'Directory Type',
				options: ['doors', 'plots', 'stalls', 'land_use', 'street', 'council_hall']
			},
			{ name: 'entries', type: 'object_list', label: 'Entries' }
		]
	},
	{
		blockType: 'office.showcase_gallery',
		label: 'Office Showcase & Awards Gallery',
		category: 'office',
		description: 'Curated program photos, field activities, tourism albums, or office awards.',
		allowedSlots: ['opening', 'before_services', 'after_about', 'custom_sections'],
		defaultLocked: false,
		allowedOfficeIds: '*',
		fields: [
			{ name: 'heading', type: 'text', label: 'Heading' },
			{ name: 'layout', type: 'select', label: 'Layout', options: ['grid', 'album', 'highlight'] },
			{ name: 'items', type: 'object_list', label: 'Items' }
		]
	},

	// --- 9 Reusable Core CMS Blocks ---
	{
		blockType: 'core.hero',
		label: 'Hero Banner',
		category: 'core',
		description: 'Top-of-page banner with headline, subtitle, optional image, and CTAs.',
		allowedSlots: ['opening', 'body', 'custom_sections'],
		defaultLocked: false,
		allowedOfficeIds: '*',
		fields: [
			{ name: 'title', type: 'text', label: 'Title', required: true },
			{ name: 'subtitle', type: 'textarea', label: 'Subtitle' },
			{ name: 'eyebrow', type: 'text', label: 'Eyebrow' },
			{ name: 'media', type: 'media', label: 'Background Image' },
			{ name: 'ctas', type: 'object_list', label: 'Buttons' }
		]
	},
	{
		blockType: 'core.rich_text',
		label: 'Rich Text Section',
		category: 'core',
		description: 'Structured narrative section or callout notice.',
		allowedSlots: ['before_services', 'after_about', 'custom_sections', 'body'],
		defaultLocked: false,
		allowedOfficeIds: '*',
		fields: [
			{ name: 'heading', type: 'text', label: 'Heading' },
			{ name: 'body', type: 'textarea', label: 'Body Content', required: true },
			{ name: 'alignment', type: 'select', label: 'Alignment', options: ['left', 'center'] },
			{ name: 'callout', type: 'boolean', label: 'Highlight as Callout' }
		]
	},
	{
		blockType: 'core.stats_grid',
		label: 'Key Statistics Grid',
		category: 'core',
		description: 'Numeric metrics with optional suffixes and labels.',
		allowedSlots: ['before_services', 'after_about', 'custom_sections', 'body'],
		defaultLocked: false,
		allowedOfficeIds: '*',
		fields: [
			{ name: 'heading', type: 'text', label: 'Heading' },
			{ name: 'items', type: 'object_list', label: 'Stat Items' }
		]
	},
	{
		blockType: 'core.card_collection',
		label: 'Card Collection',
		category: 'core',
		description: 'Custom section displaying cards in grid, featured, list, or compact layout.',
		allowedSlots: ['custom_sections', 'body', 'after_about'],
		defaultLocked: false,
		allowedOfficeIds: '*',
		fields: [
			{ name: 'heading', type: 'text', label: 'Heading' },
			{ name: 'description', type: 'textarea', label: 'Description' },
			{
				name: 'layout',
				type: 'select',
				label: 'Layout',
				options: ['grid', 'featured', 'list', 'compact']
			},
			{ name: 'theme', type: 'object', label: 'Frame Theme' },
			{ name: 'items', type: 'object_list', label: 'Cards' }
		]
	},
	{
		blockType: 'core.faq_accordion',
		label: 'FAQ Accordion',
		category: 'core',
		description: 'Frequently asked questions grouped with optional categories.',
		allowedSlots: ['custom_sections', 'body', 'after_about'],
		defaultLocked: false,
		allowedOfficeIds: '*',
		fields: [
			{ name: 'heading', type: 'text', label: 'Heading' },
			{ name: 'items', type: 'object_list', label: 'Questions & Answers' }
		]
	},
	{
		blockType: 'core.download_list',
		label: 'Downloadable Forms & Documents',
		category: 'core',
		description: 'Official PDF forms, disclosure reports, and requirement checklists.',
		allowedSlots: ['before_services', 'after_about', 'custom_sections', 'body'],
		defaultLocked: false,
		allowedOfficeIds: '*',
		fields: [
			{ name: 'heading', type: 'text', label: 'Heading' },
			{ name: 'description', type: 'textarea', label: 'Description' },
			{ name: 'items', type: 'object_list', label: 'Documents' }
		]
	},
	{
		blockType: 'core.data_table',
		label: 'Data Table',
		category: 'core',
		description: 'Structured tabular data (taxes, climate, demographics, barangay directory).',
		allowedSlots: ['before_services', 'after_about', 'custom_sections', 'body'],
		defaultLocked: false,
		allowedOfficeIds: '*',
		fields: [
			{ name: 'heading', type: 'text', label: 'Heading' },
			{ name: 'columns', type: 'object_list', label: 'Columns' },
			{ name: 'rows', type: 'object_list', label: 'Rows' },
			{ name: 'footnote', type: 'text', label: 'Footnote' }
		]
	},
	{
		blockType: 'core.media_gallery',
		label: 'Media Gallery',
		category: 'core',
		description: 'Responsive gallery of photos with captions and alt text.',
		allowedSlots: ['custom_sections', 'body', 'after_about'],
		defaultLocked: false,
		allowedOfficeIds: '*',
		fields: [
			{ name: 'heading', type: 'text', label: 'Heading' },
			{ name: 'description', type: 'textarea', label: 'Description' },
			{ name: 'items', type: 'object_list', label: 'Gallery Items' }
		]
	},
	{
		blockType: 'core.posts_feed',
		label: 'Dynamic Posts Feed',
		category: 'core',
		description: 'Live feed of published posts/announcements filtered by office or type.',
		allowedSlots: ['custom_sections', 'body', 'after_about'],
		defaultLocked: false,
		allowedOfficeIds: '*',
		fields: [
			{ name: 'heading', type: 'text', label: 'Heading' },
			{ name: 'officeId', type: 'text', label: 'Filter Office ID' },
			{ name: 'postType', type: 'text', label: 'Filter Post Type' },
			{ name: 'sectionSlug', type: 'text', label: 'Filter Section Slug' },
			{ name: 'limit', type: 'number', label: 'Max Items' },
			{ name: 'layout', type: 'select', label: 'Layout', options: ['grid', 'list', 'carousel'] }
		]
	}
];

const BY_TYPE = new Map(BLOCK_REGISTRY.map((entry) => [entry.blockType, entry]));

export function getBlockDefinition(blockType) {
	return BY_TYPE.get(blockType) ?? null;
}

export function isCoreBlock(blockType) {
	return typeof blockType === 'string' && blockType.startsWith('core.');
}

export function isOfficeBlock(blockType) {
	return typeof blockType === 'string' && blockType.startsWith('office.');
}

/**
 * Checks whether a block type is allowed in a given office and slot.
 */
export function isBlockAllowedForOffice(blockType, officeId, slot) {
	const def = getBlockDefinition(blockType);
	if (!def) return { allowed: false, reason: `Unknown blockType: ${blockType}` };

	if (slot && !def.allowedSlots.includes(slot)) {
		return {
			allowed: false,
			reason: `Block "${blockType}" is not allowed in slot "${slot}" (allowed: ${def.allowedSlots.join(', ')})`
		};
	}

	if (def.allowedOfficeIds !== '*' && officeId && !def.allowedOfficeIds.includes(officeId)) {
		return {
			allowed: false,
			reason: `Block "${blockType}" is restricted to offices: ${def.allowedOfficeIds.join(', ')}`
		};
	}

	return { allowed: true, reason: null };
}
