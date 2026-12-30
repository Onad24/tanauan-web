// Shared Zod schemas for CMS primitives. Pure module (no Node/env imports).
import { z } from 'zod';

export const IdSchema = z
	.string()
	.trim()
	.min(1)
	.max(120)
	.regex(/^[a-zA-Z0-9._:-]+$/, 'Invalid identifier characters');

export const SlugSchema = z
	.string()
	.trim()
	.min(1)
	.max(120)
	.regex(/^[a-z0-9]+(?:[/-][a-z0-9]+)*$/, 'Slug must be lowercase alphanumeric with hyphens/slashes');

export const StatusSchema = z.enum([
	'draft',
	'pending_review',
	'published',
	'rejected',
	'archived'
]);

export const SlotSchema = z.enum([
	'opening',
	'before_services',
	'after_about',
	'custom_sections',
	'body'
]);

export const IsoDateStringSchema = z.string().min(4).max(40);

export const MediaRefSchema = z.object({
	assetId: z.string().trim().min(1).optional(),
	url: z.string().trim().min(1),
	avifUrl: z.string().trim().optional(),
	alt: z.string().max(300).default(''),
	caption: z.string().max(500).optional(),
	mimeType: z.string().max(100).optional()
});

export const ScheduleSchema = z.object({
	hours: z.string().max(240).default(''),
	location: z.string().max(400).default(''),
	near: z.string().max(200).optional(),
	contactNumber: z.string().max(160).default(''),
	contactNumbers: z.array(z.string().max(80)).default([]),
	email: z.string().max(160).default(''),
	helpline: z.string().max(240).default('')
});

export const MandateSchema = z.object({
	index: z.string().max(20).optional(),
	code: z.string().max(40).optional(),
	title: z.string().trim().min(1).max(240),
	description: z.string().max(2000).default(''),
	tag: z.string().max(80).optional(),
	details: z.array(z.string().max(500)).default([])
});

export const RelatedLinkSchema = z.object({
	label: z.string().trim().min(1).max(160),
	href: z.string().trim().min(1).max(500)
});

export const ReviewMetaSchema = z.object({
	submittedBy: z.string().max(160).nullable().optional(),
	submittedAt: IsoDateStringSchema.nullable().optional(),
	reviewedBy: z.string().max(160).nullable().optional(),
	reviewedAt: IsoDateStringSchema.nullable().optional(),
	reviewNote: z.string().max(1000).nullable().optional()
});

export const StatItemSchema = z.object({
	value: z.string().trim().min(1).max(40),
	suffix: z.string().max(20).default(''),
	label: z.string().trim().min(1).max(120),
	description: z.string().max(300).default('')
});
