/** The forms an office uploads in the admin. A failed request only leaves them out. */
export async function officeForms(department) {
	const response = await fetch(`/api/others?department=${encodeURIComponent(department)}`).catch(
		() => null
	);
	const saved = response?.ok ? ((await response.json()).posts ?? []) : [];
	return saved
		.filter((item) => item.type === 'Downloadable Forms')
		.flatMap((item) =>
			(item.media ?? []).map((url) => ({
				url,
				name: decodeURIComponent(url.split('/').pop())
					.replace(/^\d+_/, '')
					.replace(/\.\w+$/, '')
					.replaceAll('_', ' ')
			}))
		);
}
