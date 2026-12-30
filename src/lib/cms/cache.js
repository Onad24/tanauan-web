// Edge caching headers and Cloudflare Cache-Tag purging on publish.

export function publicCacheHeaders(
	tags = [],
	{ sMaxAge = 300, staleWhileRevalidate = 86400 } = {}
) {
	const headers = {
		'Cache-Control': `public, max-age=60, s-maxage=${sMaxAge}, stale-while-revalidate=${staleWhileRevalidate}`
	};
	if (Array.isArray(tags) && tags.length > 0) {
		headers['Cache-Tag'] = tags.filter(Boolean).join(',');
	}
	return headers;
}

/**
 * Purges Cloudflare edge cache by Cache-Tag when credentials are configured.
 * Safely no-ops in local dev or Vercel previews.
 */
export async function purgeEdgeCache(tags = []) {
	const cleanTags = [...new Set((tags || []).filter(Boolean))];
	if (cleanTags.length === 0) return { purged: false, reason: 'no-tags' };

	let zoneId = process.env.CLOUDFLARE_ZONE_ID || '';
	let apiToken = process.env.CLOUDFLARE_API_TOKEN || '';

	try {
		const { env } = await import('$env/dynamic/private');
		zoneId = env.CLOUDFLARE_ZONE_ID || zoneId;
		apiToken = env.CLOUDFLARE_API_TOKEN || apiToken;
	} catch {
		// Running outside SvelteKit (e.g., CLI seed script / node --test)
	}

	if (!zoneId || !apiToken) {
		return { purged: false, reason: 'not-configured', tags: cleanTags };
	}

	try {
		const res = await fetch(
			`https://api.cloudflare.com/client/v4/zones/${encodeURIComponent(zoneId)}/purge_cache`,
			{
				method: 'POST',
				headers: {
					Authorization: `Bearer ${apiToken}`,
					'Content-Type': 'application/json'
				},
				body: JSON.stringify({ tags: cleanTags })
			}
		);
		if (!res.ok) {
			const text = await res.text().catch(() => '');
			console.warn('Cloudflare cache purge failed:', res.status, text);
			return { purged: false, reason: `http-${res.status}`, tags: cleanTags };
		}
		return { purged: true, tags: cleanTags };
	} catch (err) {
		console.warn('Cloudflare cache purge error:', err?.message || err);
		return { purged: false, reason: err?.message || 'network-error', tags: cleanTags };
	}
}
