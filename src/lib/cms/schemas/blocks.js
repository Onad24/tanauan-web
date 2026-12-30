// Zod discriminated-union schemas for all 18 CMS block types:
// - 9 office.* domain widget blocks (mapping all 39 municipal office pages)
// - 9 core.* site-wide reusable CMS blocks (admin-added sections & non-office pages)
// Pure module: no Node/env/Firestore imports.
import { z } from 'zod';
import { IdSchema, MediaRefSchema, SlotSchema, StatItemSchema, StatusSchema } from './common.js';

// ---------------------------------------------------------------------------
// 1. Office-Specific Domain Widget Blocks (9)
// ---------------------------------------------------------------------------

export const OfficeServicePickerDataSchema = z.object({
	variant: z.string().trim().min(1).max(80).default('default'),
	heading: z.string().max(240).optional(),
	needId: z.string().max(120).optional(),
	highlightProgramIds: z.array(z.string().max(120)).default([]),
	interactiveTabs: z
		.array(
			z.object({
				id: z.string().min(1).max(120),
				label: z.string().min(1).max(120),
				summary: z.string().max(600).optional()
			})
		)
		.default([]),
	notes: z.record(z.string(), z.string().max(600)).default({})
});

export const OfficeTeamRosterDataSchema = z.object({
	heading: z.string().max(240).optional(),
	style: z.enum(['units', 'crew', 'team']).default('units'),
	groups: z
		.array(
			z.object({
				id: z.string().min(1).max(120),
				name: z.string().min(1).max(200),
				description: z.string().max(600).optional(),
				staffIds: z.array(z.string().max(120)).default([]),
				members: z
					.array(
						z.object({
							id: z.string().min(1).max(120),
							name: z.string().min(1).max(200),
							title: z.string().max(240).default(''),
							photo: z.string().max(500).optional()
						})
					)
					.default([])
			})
		)
		.default([])
});

export const OfficeWeeklyScheduleDataSchema = z.object({
	heading: z.string().max(240).optional(),
	scheduleKind: z
		.enum(['collection', 'clinic', 'market', 'slaughter', 'generic'])
		.default('generic'),
	days: z
		.array(
			z.object({
				day: z.string().min(1).max(60),
				label: z.string().max(160).optional(),
				notes: z.string().max(500).optional(),
				stops: z
					.array(
						z.object({
							primary: z.string().min(1).max(200),
							secondary: z.string().max(240).optional(),
							time: z.string().max(120).optional(),
							details: z.string().max(400).optional()
						})
					)
					.default([])
			})
		)
		.default([]),
	items: z.array(z.record(z.string(), z.unknown())).default([])
});

export const OfficeFeeCalculatorDataSchema = z.object({
	heading: z.string().max(240).optional(),
	calculatorKind: z
		.enum([
			'treasurer_cashier',
			'treasurer_quarters',
			'planning_clearance',
			'registrar_fees',
			'assessor_lot',
			'table'
		])
		.default('table'),
	currency: z.string().max(10).default('PHP'),
	rateTables: z
		.array(
			z.object({
				id: z.string().min(1).max(120),
				title: z.string().min(1).max(200),
				rows: z
					.array(
						z.object({
							id: z.string().max(120).optional(),
							label: z.string().min(1).max(300),
							amount: z.union([z.number(), z.string()]).nullable().optional(),
							note: z.string().max(400).optional(),
							extra: z.record(z.string(), z.unknown()).optional()
						})
					)
					.default([])
			})
		)
		.default([]),
	tiers: z
		.array(
			z.object({
				id: z.string().min(1).max(120),
				label: z.string().min(1).max(200),
				// `upTo: null` represents unbounded upper tier (JSON/Firestore cannot store Infinity).
				brackets: z
					.array(
						z.object({
							upTo: z.number().nonnegative().nullable(),
							fee: z.number().nonnegative(),
							over: z.number().nonnegative().optional(),
							rate: z.number().nonnegative().optional()
						})
					)
					.default([])
			})
		)
		.default([]),
	notes: z.array(z.string().max(600)).default([]),
	config: z.record(z.string(), z.unknown()).default({})
});

export const OfficeProcessStagesDataSchema = z.object({
	heading: z.string().max(240).optional(),
	subtitle: z.string().max(500).optional(),
	stages: z
		.array(
			z.object({
				id: z.string().min(1).max(120),
				order: z.number().int().nonnegative().optional(),
				title: z.string().min(1).max(240),
				time: z.string().max(120).optional(),
				description: z.string().max(1000).optional(),
				actor: z.string().max(200).optional(),
				href: z.string().max(400).optional(),
				requirements: z.array(z.string().max(400)).default([])
			})
		)
		.default([])
});

export const OfficeEmergencyResponseDataSchema = z.object({
	heading: z.string().max(240).optional(),
	hotlines: z.array(z.string().min(1).max(60)).default([]),
	radioFrequency: z.string().max(60).optional(),
	evacuationContact: z.string().max(160).optional(),
	playbooks: z
		.array(
			z.object({
				id: z.string().min(1).max(120),
				name: z.string().min(1).max(200),
				guideUrl: z.string().max(500).optional(),
				stops: z
					.array(
						z.object({
							title: z.string().min(1).max(200),
							text: z.string().max(800),
							call: z.string().max(60).optional(),
							say: z.array(z.string().max(300)).default([])
						})
					)
					.default([])
			})
		)
		.default([]),
	nearestPoints: z.array(z.record(z.string(), z.unknown())).default([])
});

export const OfficeClassificationGuideDataSchema = z.object({
	heading: z.string().max(240).optional(),
	subtitle: z.string().max(500).optional(),
	categories: z
		.array(
			z.object({
				id: z.string().min(1).max(120),
				name: z.string().min(1).max(200),
				localName: z.string().max(200).optional(),
				description: z.string().max(800).optional(),
				color: z.string().max(40).optional(),
				items: z.array(z.string().max(300)).default([]),
				rules: z.array(z.string().max(400)).default([])
			})
		)
		.default([])
});

export const OfficeFacilityDirectoryDataSchema = z.object({
	heading: z.string().max(240).optional(),
	directoryKind: z
		.enum(['doors', 'plots', 'stalls', 'land_use', 'street', 'council_hall'])
		.default('doors'),
	entries: z
		.array(
			z.object({
				id: z.string().min(1).max(120),
				name: z.string().min(1).max(200),
				location: z.string().max(240).optional(),
				description: z.string().max(800).optional(),
				status: z.string().max(80).optional(),
				href: z.string().max(400).optional(),
				details: z.record(z.string(), z.unknown()).default({}),
				coordinates: z
					.object({
						lat: z.number(),
						lng: z.number()
					})
					.optional()
			})
		)
		.default([])
});

export const OfficeShowcaseGalleryDataSchema = z.object({
	heading: z.string().max(240).optional(),
	subtitle: z.string().max(500).optional(),
	layout: z.enum(['grid', 'album', 'highlight']).default('grid'),
	items: z
		.array(
			z.object({
				id: z.string().min(1).max(120),
				title: z.string().min(1).max(240),
				caption: z.string().max(600).optional(),
				date: z.string().max(60).optional(),
				badge: z.string().max(80).optional(),
				media: MediaRefSchema
			})
		)
		.default([])
});

// ---------------------------------------------------------------------------
// 2. Site-Wide Reusable Core CMS Blocks (9)
// ---------------------------------------------------------------------------

export const CoreHeroDataSchema = z.object({
	title: z.string().trim().min(1).max(240),
	subtitle: z.string().max(600).default(''),
	eyebrow: z.string().max(120).optional(),
	media: MediaRefSchema.optional(),
	ctas: z
		.array(
			z.object({
				label: z.string().trim().min(1).max(80),
				href: z.string().trim().min(1).max(500),
				style: z.enum(['primary', 'secondary', 'link']).default('primary')
			})
		)
		.default([])
});

export const CoreRichTextDataSchema = z.object({
	heading: z.string().max(240).optional(),
	body: z.string().min(1).max(20000),
	alignment: z.enum(['left', 'center']).default('left'),
	callout: z.boolean().default(false)
});

export const CoreStatsGridDataSchema = z.object({
	heading: z.string().max(240).optional(),
	items: z.array(StatItemSchema).default([])
});

export const CoreCardCollectionDataSchema = z.object({
	heading: z.string().max(240).optional(),
	description: z.string().max(800).optional(),
	layout: z.enum(['grid', 'featured', 'list', 'compact']).default('grid'),
	cardStyle: z.string().max(60).default('default'),
	theme: z
		.object({
			bgColor: z.string().max(40).default('#ffffff'),
			hasBorder: z.boolean().default(false),
			borderColor: z.string().max(40).default('#e2e8f0')
		})
		.default({ bgColor: '#ffffff', hasBorder: false, borderColor: '#e2e8f0' }),
	items: z
		.array(
			z.object({
				id: z.string().min(1).max(120),
				title: z.string().min(1).max(240),
				summary: z.string().max(1000).optional(),
				tag: z.string().max(80).optional(),
				date: z.string().max(60).optional(),
				link: z.string().max(500).optional(),
				media: MediaRefSchema.optional()
			})
		)
		.default([])
});

export const CoreFaqAccordionDataSchema = z.object({
	heading: z.string().max(240).optional(),
	items: z
		.array(
			z.object({
				id: z.string().min(1).max(120),
				question: z.string().min(1).max(400),
				answer: z.string().min(1).max(4000),
				category: z.string().max(120).optional()
			})
		)
		.default([])
});

export const CoreDownloadListDataSchema = z.object({
	heading: z.string().max(240).optional(),
	description: z.string().max(800).optional(),
	items: z
		.array(
			z.object({
				id: z.string().min(1).max(120),
				index: z.string().max(20).optional(),
				category: z.string().max(160).optional(),
				title: z.string().min(1).max(300),
				type: z.string().max(160).optional(),
				description: z.string().max(1500).optional(),
				format: z.string().max(120).optional(),
				fileSize: z.string().max(40).optional(),
				url: z.string().min(1).max(600),
				downloadUrl: z.string().max(600).optional(),
				htmlUrl: z.string().max(600).optional(),
				assetId: z.string().max(120).optional(),
				requirements: z.array(z.string().max(600)).default([])
			})
		)
		.default([])
});

export const CoreDataTableDataSchema = z.object({
	heading: z.string().max(240).optional(),
	description: z.string().max(800).optional(),
	columns: z
		.array(
			z.object({
				key: z.string().min(1).max(80),
				label: z.string().min(1).max(160),
				align: z.enum(['left', 'center', 'right']).default('left')
			})
		)
		.min(1),
	rows: z
		.array(z.record(z.string(), z.union([z.string(), z.number(), z.boolean(), z.null()])))
		.default([]),
	footnote: z.string().max(600).optional()
});

export const CoreMediaGalleryDataSchema = z.object({
	heading: z.string().max(240).optional(),
	description: z.string().max(800).optional(),
	items: z
		.array(
			z.object({
				id: z.string().min(1).max(120),
				caption: z.string().max(400).optional(),
				media: MediaRefSchema
			})
		)
		.default([])
});

export const CorePostsFeedDataSchema = z.object({
	heading: z.string().max(240).optional(),
	officeId: z.string().max(120).optional(),
	postType: z.string().max(80).optional(),
	sectionSlug: z.string().max(120).optional(),
	limit: z.number().int().min(1).max(50).default(12),
	layout: z.enum(['grid', 'list', 'carousel']).default('grid')
});

// ---------------------------------------------------------------------------
// 3. Discriminated Union + Block Envelope
// ---------------------------------------------------------------------------

export const BlockPayloadSchema = z.discriminatedUnion('blockType', [
	z.object({ blockType: z.literal('office.service_picker'), data: OfficeServicePickerDataSchema }),
	z.object({ blockType: z.literal('office.team_roster'), data: OfficeTeamRosterDataSchema }),
	z.object({ blockType: z.literal('office.weekly_schedule'), data: OfficeWeeklyScheduleDataSchema }),
	z.object({ blockType: z.literal('office.fee_calculator'), data: OfficeFeeCalculatorDataSchema }),
	z.object({ blockType: z.literal('office.process_stages'), data: OfficeProcessStagesDataSchema }),
	z.object({
		blockType: z.literal('office.emergency_response'),
		data: OfficeEmergencyResponseDataSchema
	}),
	z.object({
		blockType: z.literal('office.classification_guide'),
		data: OfficeClassificationGuideDataSchema
	}),
	z.object({
		blockType: z.literal('office.facility_directory'),
		data: OfficeFacilityDirectoryDataSchema
	}),
	z.object({
		blockType: z.literal('office.showcase_gallery'),
		data: OfficeShowcaseGalleryDataSchema
	}),
	z.object({ blockType: z.literal('core.hero'), data: CoreHeroDataSchema }),
	z.object({ blockType: z.literal('core.rich_text'), data: CoreRichTextDataSchema }),
	z.object({ blockType: z.literal('core.stats_grid'), data: CoreStatsGridDataSchema }),
	z.object({ blockType: z.literal('core.card_collection'), data: CoreCardCollectionDataSchema }),
	z.object({ blockType: z.literal('core.faq_accordion'), data: CoreFaqAccordionDataSchema }),
	z.object({ blockType: z.literal('core.download_list'), data: CoreDownloadListDataSchema }),
	z.object({ blockType: z.literal('core.data_table'), data: CoreDataTableDataSchema }),
	z.object({ blockType: z.literal('core.media_gallery'), data: CoreMediaGalleryDataSchema }),
	z.object({ blockType: z.literal('core.posts_feed'), data: CorePostsFeedDataSchema })
]);

export const BlockEnvelopeMetaSchema = z.object({
	id: IdSchema,
	slot: SlotSchema.default('custom_sections'),
	schemaVersion: z.number().int().min(1).default(1),
	order: z.number().int().nonnegative().default(0),
	visible: z.boolean().default(true),
	locked: z.boolean().default(false),
	status: StatusSchema.default('draft'),
	reviewNote: z.string().max(1000).nullable().optional(),
	createdBy: z.string().max(160).optional(),
	updatedBy: z.string().max(160).optional(),
	createdAt: z.string().optional(),
	updatedAt: z.string().optional()
});

export const BlockEnvelopeSchema = BlockEnvelopeMetaSchema.and(BlockPayloadSchema);

/**
 * Validates any block object (envelope + discriminated payload).
 * Returns `{ success, data, error }` with flattened field issues on failure.
 */
export function validateBlock(input) {
	const result = BlockEnvelopeSchema.safeParse(input);
	if (result.success) {
		return { success: true, data: result.data, error: null };
	}
	return {
		success: false,
		data: null,
		error: result.error.issues.map((i) => ({
			path: i.path.join('.'),
			message: i.message,
			code: i.code
		}))
	};
}

export function validateBlockPayload(blockType, data) {
	const result = BlockPayloadSchema.safeParse({ blockType, data });
	if (result.success) {
		return { success: true, data: result.data, error: null };
	}
	return {
		success: false,
		data: null,
		error: result.error.issues.map((i) => ({
			path: i.path.join('.'),
			message: i.message,
			code: i.code
		}))
	};
}
