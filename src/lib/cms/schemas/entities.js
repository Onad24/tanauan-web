// Zod schemas for canonical CMS entities, published read-store snapshots,
// and citizen submission records. Pure module (no Node/env/Firestore imports).
import { z } from 'zod';
import {
	IdSchema,
	MandateSchema,
	MediaRefSchema,
	RelatedLinkSchema,
	ReviewMetaSchema,
	ScheduleSchema,
	SlugSchema,
	StatItemSchema,
	StatusSchema
} from './common.js';
import { BlockEnvelopeSchema } from './blocks.js';

// ---------------------------------------------------------------------------
// Write-side Canonical Entities
// ---------------------------------------------------------------------------

export const OfficeCoreSchema = z.object({
	officeId: IdSchema,
	slug: SlugSchema,
	routeAliases: z.array(z.string().max(120)).default([]),
	name: z.string().trim().min(1).max(240),
	shortCode: z.string().max(40).default(''),
	category: z.string().max(160).default(''),
	tagline: z.string().max(600).default(''),
	description: z.string().max(1000).default(''),
	layoutTemplate: z.enum(['sister', 'mswdo', 'planning']).default('sister'),
	charterSlug: z.string().max(120).nullable().default(null),
	citizensCharterUrl: z.string().max(400).default('/citizens-charter'),
	typewriterWords: z.array(z.string().max(200)).default([]),
	schedule: ScheduleSchema.default({}),
	mandates: z.array(MandateSchema).default([]),
	stats: z.array(StatItemSchema).default([]),
	relatedLinks: z.array(RelatedLinkSchema).default([]),
	featuredStaffIds: z.array(z.string().max(120)).default([]),
	head: z
		.object({
			name: z.string().max(200).default(''),
			title: z.string().max(200).default(''),
			term: z.string().max(120).default('Department Head'),
			quote: z.string().max(1000).default(''),
			credentials: z.array(z.string().max(200)).default([]),
			room: z.string().max(240).default(''),
			schedule: z.string().max(240).default(''),
			image: z.string().max(500).optional()
		})
		.optional(),
	workflowStatus: StatusSchema.default('draft'),
	review: ReviewMetaSchema.default({}),
	publishedRevisionId: z.string().max(120).nullable().default(null),
	schemaVersion: z.number().int().min(1).default(1),
	updatedBy: z.string().max(160).optional(),
	createdAt: z.string().optional(),
	updatedAt: z.string().optional()
});

export const ServicePaperSchema = z.object({
	id: z.string().min(1).max(120),
	name: z.string().min(1).max(400),
	note: z.string().max(600).optional(),
	from: z.string().max(120).default('home'),
	who: z.array(z.string().max(120)).optional(),
	copies: z.string().max(120).optional()
});

export const ServiceStepSchema = z.object({
	at: z.string().max(200).default(''),
	text: z.string().min(1).max(1000),
	time: z.string().max(120).optional(),
	fee: z.string().max(120).optional(),
	person: z.string().max(200).optional()
});

export const ServiceFormLinkSchema = z.object({
	file: z.string().max(200).optional(),
	name: z.string().min(1).max(300),
	url: z.string().max(600).optional(),
	assetId: z.string().max(120).optional()
});

export const ServiceSchema = z.object({
	id: IdSchema,
	officeId: IdSchema,
	needGroup: z.string().max(120).default('general'),
	needQuestion: z.string().max(240).optional(),
	programId: z.string().max(120),
	label: z.string().min(1).max(200),
	title: z.string().min(1).max(300),
	processingTime: z.string().max(160).default(''),
	feeText: z.string().max(240).default('Free'),
	classification: z.string().max(120).optional(),
	who: z
		.object({
			question: z.string().min(1).max(240),
			options: z.array(z.tuple([z.string().min(1), z.string().min(1)])).min(1)
		})
		.optional(),
	by: z.record(z.string(), z.record(z.string(), z.unknown())).optional(),
	papers: z.array(ServicePaperSchema).default([]),
	stepsAfter: z.array(ServiceStepSchema).default([]),
	assignedStaffIds: z.array(z.string().max(120)).default([]),
	forms: z.array(ServiceFormLinkSchema).default([]),
	note: z.string().max(1000).optional(),
	source: z.string().max(400).optional(),
	keywords: z.array(z.string().max(80)).default([]),
	showInCharter: z.boolean().default(true),
	showInOfficeGuide: z.boolean().default(true),
	order: z.number().int().nonnegative().default(0),
	status: StatusSchema.default('published'),
	schemaVersion: z.number().int().min(1).default(1),
	updatedBy: z.string().max(160).optional(),
	createdAt: z.string().optional(),
	updatedAt: z.string().optional()
});

export const StaffSchema = z.object({
	id: IdSchema,
	officeId: IdSchema,
	localId: z.string().max(120).optional(),
	name: z.string().trim().min(1).max(200),
	title: z.string().max(240).default(''),
	unit: z.string().max(160).optional(),
	credentials: z.array(z.string().max(200)).default([]),
	quote: z.string().max(1000).optional(),
	room: z.string().max(240).optional(),
	schedule: z.string().max(240).optional(),
	portrait: MediaRefSchema.optional(),
	isDepartmentHead: z.boolean().default(false),
	active: z.boolean().default(true),
	order: z.number().int().nonnegative().default(0),
	schemaVersion: z.number().int().min(1).default(1),
	updatedBy: z.string().max(160).optional(),
	createdAt: z.string().optional(),
	updatedAt: z.string().optional()
});

export const MediaAssetSchema = z.object({
	id: IdSchema,
	officeId: z.string().max(120).default('global'),
	bucket: z.enum(['posts', 'users', 'assets', 'forms']),
	storagePath: z.string().min(1).max(500),
	publicUrl: z.string().url().max(1000),
	fileName: z.string().min(1).max(240),
	mimeType: z.string().min(1).max(120),
	sizeBytes: z.number().int().nonnegative(),
	width: z.number().int().positive().optional(),
	height: z.number().int().positive().optional(),
	alt: z.string().max(300).default(''),
	referencedBy: z.array(z.string().max(200)).default([]),
	uploadedBy: z.string().max(160),
	createdAt: z.string().optional()
});

export const PageCoreSchema = z.object({
	pageId: IdSchema,
	slug: SlugSchema,
	title: z.string().trim().min(1).max(240),
	description: z.string().max(1000).default(''),
	category: z.string().max(120).default('general'),
	workflowStatus: StatusSchema.default('draft'),
	review: ReviewMetaSchema.default({}),
	publishedRevisionId: z.string().max(120).nullable().default(null),
	schemaVersion: z.number().int().min(1).default(1),
	updatedBy: z.string().max(160).optional(),
	createdAt: z.string().optional(),
	updatedAt: z.string().optional()
});

export const PostSchema = z.object({
	id: IdSchema,
	officeId: z.string().max(120).default('global'),
	department: z.string().max(160).default(''),
	header: z.string().trim().min(1).max(300),
	content: z.string().max(20000).default(''),
	type: z.string().max(80).default(''),
	sectionSlug: z.string().max(120).default(''),
	sectionLabel: z.string().max(160).default(''),
	cardStyle: z.string().max(60).default('default'),
	isFeatured: z.boolean().default(false),
	link: z.string().max(600).default(''),
	media: z.array(z.string().max(1000)).default([]),
	mediaAssetIds: z.array(z.string().max(120)).default([]),
	status: z.enum(['draft', 'pending', 'approved', 'rejected', 'archived']).default('pending'),
	review: ReviewMetaSchema.default({}),
	submittedBy: z.string().max(160).default(''),
	approvedBy: z.string().max(160).nullable().default(null),
	publishedAt: z.string().nullable().optional(),
	date_added: z.string().optional()
});

export const NavigationGroupSchema = z.object({
	id: IdSchema,
	group: z.string().trim().min(1).max(160),
	category: z.string().max(80).default('local'),
	order: z.number().int().nonnegative().default(0),
	offices: z
		.array(
			z.object({
				officeId: z.string().max(120).optional(),
				name: z.string().min(1).max(200),
				href: z.string().min(1).max(400),
				visible: z.boolean().default(true)
			})
		)
		.default([])
});

// ---------------------------------------------------------------------------
// Read-Side Materialized Snapshots (Content Store)
// ---------------------------------------------------------------------------

export const PublishedOfficeSnapshotSchema = z.object({
	officeId: IdSchema,
	slug: SlugSchema,
	revisionId: IdSchema,
	schemaVersion: z.number().int().min(1).default(1),
	publishedAt: z.string(),
	publishedBy: z.string().max(160),
	office: OfficeCoreSchema,
	blocks: z.array(BlockEnvelopeSchema).default([]),
	services: z.array(ServiceSchema).default([]),
	staff: z.array(StaffSchema).default([]),
	book: z
		.object({
			key: z.string(),
			source: z.string().optional(),
			places: z.record(z.string(), z.unknown()).default({}),
			needs: z.array(z.record(z.string(), z.unknown())).default([]),
			staff: z.array(z.record(z.string(), z.unknown())).default([])
		})
		.optional()
});

export const PublishedPageSnapshotSchema = z.object({
	pageId: IdSchema,
	slug: SlugSchema,
	revisionId: IdSchema,
	schemaVersion: z.number().int().min(1).default(1),
	publishedAt: z.string(),
	publishedBy: z.string().max(160),
	page: PageCoreSchema,
	blocks: z.array(BlockEnvelopeSchema).default([])
});

export const PublishedCharterSnapshotSchema = z.object({
	charterSlug: SlugSchema,
	officeId: IdSchema,
	officeName: z.string().min(1).max(240),
	place: z.string().max(400).default(''),
	revisionId: IdSchema,
	publishedAt: z.string(),
	services: z.array(ServiceSchema).default([])
});

// ---------------------------------------------------------------------------
// Citizen Submissions & CRM-Lite
// ---------------------------------------------------------------------------

const RatingScoreSchema = z.number().int().min(1).max(5);

export const SurveySubmissionSchema = z.object({
	office: z.string().trim().min(1).max(200),
	officeId: z.string().max(120).nullable().optional(),
	clientType: z.string().trim().min(1).max(120).default('Citizen / Resident'),
	serviceTransacted: z.string().trim().max(240).default(''),
	ratings: z.object({
		timeliness: RatingScoreSchema,
		accuracy: RatingScoreSchema,
		courtesy: RatingScoreSchema,
		cleanliness: RatingScoreSchema,
		overall: RatingScoreSchema
	}),
	comments: z.string().max(4000).default(''),
	citizenName: z.string().max(160).default(''),
	contactNumber: z.string().max(60).default(''),
	status: z.enum(['new', 'reviewed', 'archived']).default('new'),
	notes: z.string().max(1000).default(''),
	createdAt: z.string().optional()
});

export const LicensingRequestSchema = z.object({
	name: z.string().trim().min(1, 'Name is required').max(200),
	contact: z.string().trim().max(160).default(''),
	purpose: z.string().trim().min(1, 'Purpose is required').max(300),
	preferredDate: z
		.string()
		.trim()
		.regex(/^\d{4}-\d{2}-\d{2}$/, 'preferredDate must be YYYY-MM-DD')
		.nullable()
		.optional(),
	status: z.enum(['new', 'scheduled', 'completed', 'cancelled']).default('new'),
	notes: z.string().max(1000).default(''),
	createdAt: z.string().optional()
});
