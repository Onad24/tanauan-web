import { json } from '@sveltejs/kit';
import { BLOCK_REGISTRY } from '$lib/cms/registry.js';
import { CANONICAL_OFFICES } from '$lib/cms/officeIds.js';
import { publicCacheHeaders } from '$lib/cms/cache.js';

// GET /api/cms/registry
// Publishes the block registry contract & canonical office catalog for Admin UI and Frontend SDUI.
export async function GET() {
	return json(
		{
			schemaVersion: 1,
			blocks: BLOCK_REGISTRY,
			offices: CANONICAL_OFFICES.map(({ officeId, routeDir, charterSlug, layoutTemplate, displayName, aliases }) => ({
				officeId,
				routeDir,
				charterSlug,
				layoutTemplate,
				displayName,
				aliases
			}))
		},
		{ headers: publicCacheHeaders(['cms:registry'], { sMaxAge: 3600, staleWhileRevalidate: 86400 }) }
	);
}
