<script>
	import { barangayData } from '$lib/config';
	import Hero from '$lib/municipality/Hero.svelte';
	import NextPage from '$lib/municipality/NextPage.svelte';

	const displayName = (key) => key.replaceAll('_', '-');
	// Some records still hold stand-in image addresses that no longer load
	const isPhoto = (url) => url && !url.includes('via.placeholder.com');

	const barangays = Object.entries(barangayData)
		.map(([key, item]) => ({
			...item,
			name: displayName(key),
			cover: isPhoto(item.bgImage) ? item.bgImage : '',
			photos: (item.images ?? []).filter((url) => isPhoto(url) && url !== item.logo)
		}))
		.sort((a, b) => a.name.localeCompare(b.name));

	let search = $state('');
	let query = $derived(search.trim().toLowerCase());
	let found = $derived(barangays.filter((b) => b.name.toLowerCase().includes(query)));
	let groups = $derived(
		found.reduce((all, b) => {
			const letter = b.name[0].toUpperCase();
			if (all.at(-1)?.letter !== letter) all.push({ letter, items: [] });
			all.at(-1).items.push(b);
			return all;
		}, [])
	);

	let selected = $state(null);
	let dialog = $state();
	let results = $state();

	function open(barangay) {
		selected = barangay;
		dialog.showModal();
		dialog.scrollTop = 0;
	}
</script>

<svelte:head>
	<title>Barangays of Tanauan | Municipality of Tanauan, Leyte</title>
	<meta
		name="description"
		content="Official registry of the 54 barangays in the Municipality of Tanauan, Leyte, Philippines. Explore local history, leadership, population, and community portals."
	/>
</svelte:head>

<div class="bg-white text-ink">
	<Hero
		title="The {barangays.length} barangays"
		lead="Every barangay has a story behind its name. Find yours to read its history and see who to contact."
		image="/AERIAL DRONE SHOTS/Tanauan Arial View.webp"
	>
		<label class="mt-10 block max-w-xl">
			<span class="text-lg font-medium">Find a barangay</span>
			<input
				type="search"
				bind:value={search}
				placeholder="Bislig, Pago, San Roque…"
				onkeydown={(e) => e.key === 'Enter' && results.scrollIntoView()}
				class="mt-2 w-full rounded-lg border-0 bg-white px-5 py-4 text-lg text-ink placeholder:text-ink/65 focus:ring-4 focus:ring-gold focus:outline-none"
			/>
		</label>
	</Hero>

	<section bind:this={results} class="scroll-mt-16 pt-12 pb-24 md:pt-16 md:pb-36">
		<div class="mx-auto max-w-6xl px-6">
			<p class="text-lg text-ink/80" aria-live="polite">
				{query
					? `${found.length} of ${barangays.length} barangays match`
					: `All ${barangays.length} barangays, A to Z`}
			</p>

			{#each groups as group (group.letter)}
				<div
					class="mt-8 grid grid-cols-[2.5rem_1fr] gap-4 border-t border-ink/20 pt-8 md:grid-cols-[9rem_1fr]"
				>
					<h2
						class="self-start font-serif text-4xl leading-none font-bold text-lagoon md:sticky md:top-32 md:text-7xl"
					>
						{group.letter}
					</h2>
					<ul class="grid gap-x-8 gap-y-2 sm:grid-cols-2">
						{#each group.items as barangay (barangay.name)}
							<li>
								<button
									type="button"
									onclick={() => open(barangay)}
									class="group flex w-full cursor-pointer items-center gap-4 rounded-lg px-3 py-3 text-left transition-colors hover:bg-mist focus-visible:outline-2 focus-visible:outline-lagoon"
								>
									{#if barangay.logo}
										<img
											src={barangay.logo}
											alt=""
											loading="lazy"
											class="h-12 w-12 object-contain"
										/>
									{/if}
									<span>
										<span
											class="block text-xl font-semibold decoration-gold decoration-2 underline-offset-4 group-hover:underline md:text-2xl"
											>{barangay.name}</span
										>
										<span class="mt-0.5 block text-ink/75"
											>Punong Barangay {barangay.captain || 'to be updated'}</span
										>
									</span>
								</button>
							</li>
						{/each}
					</ul>
				</div>
			{:else}
				<p class="mt-8 border-t border-ink/20 pt-8 text-xl">
					No barangay is called “{search}”. Check the spelling, or
					<button
						type="button"
						onclick={() => (search = '')}
						class="cursor-pointer font-medium text-lagoon underline underline-offset-4"
						>show all barangays</button
					>.
				</p>
			{/each}
		</div>
	</section>

	<NextPage
		href="/Community Hazard & Preparedness Interactive Map"
		title="Hazard and preparedness map"
	/>
</div>

<!-- Clicking outside the panel lands on the dialog element itself -->
<dialog
	bind:this={dialog}
	onclick={(e) => e.target === dialog && dialog.close()}
	aria-labelledby="barangay-name"
	class="m-auto max-h-[88dvh] w-[min(56rem,calc(100vw-2rem))] max-w-none overflow-y-auto overscroll-contain rounded-xl bg-white text-ink shadow-2xl"
>
	{#if selected}
		<div
			class="sticky top-0 z-10 flex items-center gap-5 bg-lagoon px-6 py-5 text-white md:px-10 md:py-7"
		>
			{#if selected.logo}
				<img
					src={selected.logo}
					alt="Official seal of Barangay {selected.name}"
					class="h-16 w-16 object-contain"
				/>
			{/if}
			<h2 id="barangay-name" class="flex-1 font-serif text-2xl font-bold md:text-4xl">
				{selected.name}
			</h2>
			<button
				type="button"
				onclick={() => dialog.close()}
				class="cursor-pointer rounded-lg px-4 py-2 font-medium underline underline-offset-4 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-gold"
				>Close</button
			>
		</div>

		{#if selected.cover}
			<img
				src={selected.cover}
				alt="Barangay {selected.name}"
				class="max-h-80 w-full object-cover"
				onerror={(e) => e.currentTarget.remove()}
			/>
		{/if}

		<div class="px-6 py-8 md:px-10 md:py-10">
			<dl class="grid gap-6 sm:grid-cols-2">
				<div>
					<dt class="text-ink/75">Punong Barangay</dt>
					<dd class="mt-1 text-xl font-semibold">{selected.captain || 'To be updated'}</dd>
				</div>
				<div>
					<dt class="text-ink/75">Population (2020 census)</dt>
					<dd class="mt-1 text-xl font-semibold">{selected.population || 'To be updated'}</dd>
				</div>
			</dl>

			<h3 class="mt-10 text-2xl font-semibold">History</h3>
			<p class="mt-4 max-w-prose text-lg leading-relaxed whitespace-pre-line text-ink/80">
				{selected.history ||
					'The history of this barangay is kept in the local archives and cultural tourism registry of Tanauan, Leyte.'}
			</p>

			{#if selected.photos.length}
				<div class="mt-10 grid grid-cols-2 gap-4">
					{#each selected.photos as photo}
						<img
							src={photo}
							alt="Barangay {selected.name}"
							loading="lazy"
							class="aspect-4/3 w-full rounded-lg object-cover"
							onerror={(e) => e.currentTarget.remove()}
						/>
					{/each}
				</div>
			{/if}

			<div
				class="mt-10 flex flex-wrap gap-x-8 gap-y-4 border-t border-ink/20 pt-6 text-lg font-medium"
			>
				{#if selected.contact}
					<a
						class="break-all text-lagoon underline underline-offset-4"
						href="mailto:{selected.contact}">{selected.contact}</a
					>
				{/if}
				{#if selected.facebook}
					<a
						class="text-lagoon underline underline-offset-4"
						href={selected.facebook}
						target="_blank"
						rel="noopener noreferrer">Facebook page</a
					>
				{/if}
				{#if selected.website}
					<a
						class="text-lagoon underline underline-offset-4"
						href={selected.website}
						target="_blank"
						rel="noopener noreferrer">Website</a
					>
				{/if}
			</div>
		</div>
	{/if}
</dialog>

<style>
	dialog::backdrop {
		background: rgb(6 32 44 / 0.75);
	}
	:global(html:has(dialog[open])) {
		overflow: hidden;
	}
</style>
