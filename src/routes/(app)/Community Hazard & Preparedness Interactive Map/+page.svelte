<script>
	import Hero from '$lib/municipality/Hero.svelte';
	import NextPage from '$lib/municipality/NextPage.svelte';

	const maps = [
		{
			name: 'Tsunami hazard',
			desc: 'High-risk zones, inundation levels, and safe elevation areas',
			url: '/Tsunami/index.html'
		},
		{
			name: 'Evacuation centers',
			desc: 'Primary temporary shelters, safe zones, and routing paths',
			url: '/Evac Center/index.html'
		},
		{
			name: 'Population density',
			desc: 'Barangay population matrix, heat zones, and demographic spread',
			url: '/Population/index.html'
		},
		{
			name: 'Flood',
			desc: 'Low, moderate, and high flood areas',
			url: '/images/hazard-maps/flood.webp',
			width: 2274,
			height: 1564,
			about:
				'Red areas can flood more than 1 meter deep, purple areas 0.5 to 1 meter, and yellow areas less than 0.5 meters.',
			source: 'Mines and Geosciences Bureau'
		},
		{
			name: 'Landslide',
			desc: 'Slopes that can give way in heavy rain',
			url: '/images/hazard-maps/landslide.webp',
			width: 2274,
			height: 1547,
			about:
				'Red slopes have a high chance of a landslide after heavy rain, and purple slopes a moderate one. Brown marks where loose soil and rock can flow downhill.',
			source: 'Mines and Geosciences Bureau'
		},
		{
			// Hidden until the corrected map is provided.
			hidden: true,
			name: 'Storm surge',
			desc: 'Coast that a surge can flood',
			url: '/images/hazard-maps/storm-surge.webp',
			width: 2274,
			height: 1557,
			about:
				'Red marks the coast where a storm surge can bring water more than 1 meter and up to 4 meters deep.',
			source: 'PAGASA'
		},
		{
			name: 'Liquefaction',
			desc: 'Ground that can soften in an earthquake',
			url: '/images/hazard-maps/liquefaction.webp',
			width: 2274,
			height: 1566,
			about:
				'In a strong earthquake, wet and loose ground can behave like liquid. Red areas have a high chance of this, and purple areas a moderate one.',
			source: 'PHIVOLCS'
		},
		{
			name: 'Ground shaking',
			desc: 'Expected strength of a strong earthquake',
			url: '/images/hazard-maps/ground-shaking.webp',
			width: 2663,
			height: 1611,
			about:
				'All of Tanauan is rated high, with shaking of up to Intensity VII on the PHIVOLCS earthquake scale. This map also names every barangay.',
			source: 'PHIVOLCS'
		}
	];
	let active = $state(maps[0]);

	let checklist = $state([
		{ item: 'Drinking water (at least 3 liters per person)', checked: false },
		{ item: 'Non-perishable canned food and can opener', checked: false },
		{ item: 'First aid kit and maintenance medicines', checked: false },
		{ item: 'Flashlight, portable radio, and extra batteries', checked: false },
		{ item: 'Whistle (for signaling)', checked: false },
		{ item: 'Waterproof pouch for important documents (ID, land titles)', checked: false },
		{ item: 'Sanitary items (soap, alcohol, masks)', checked: false },
		{ item: 'Power bank and phone chargers', checked: false }
	]);
	let packed = $derived(checklist.filter((c) => c.checked).length);

	const hotlines = [
		{ name: 'MDRRMO Rescue', phone: '+63 917 808 2232' },
		{ name: 'Tanauan Police (PNP)', phone: '+63 998 598 6378' },
		{ name: 'Tanauan Fire (BFP)', phone: '+63 917 110 5980' },
		{ name: 'Leyte Provincial Disaster', phone: '(053) 321-4688' }
	];
</script>

<svelte:head>
	<title>Community Hazard & Interactive Maps | Municipality of Tanauan, Leyte</title>
	<meta
		name="description"
		content="Access live GIS mapping including Tsunami Inundation, Evacuation Center routes, and demographic heat maps of Tanauan, Leyte."
	/>
</svelte:head>

<div class="bg-white text-ink">
	<Hero
		title="Know where to go"
		lead="Hazard zones, evacuation centers, and emergency numbers for Tanauan. Check them before you need them."
		image="/Tourism/skimboarding/dagat-1.jpg"
	/>

	<section class="pt-10 pb-20 md:pb-28" aria-labelledby="call">
		<div class="mx-auto max-w-6xl px-6">
			<h2 id="call" class="font-serif text-4xl font-bold md:text-6xl">In an emergency, call</h2>
			<ul class="mt-10 grid gap-x-16 md:grid-cols-2">
				{#each hotlines as line}
					<li class="border-t border-ink/20">
						<a
							href="tel:{line.phone.replace(/[^+\d]/g, '')}"
							class="group flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lagoon"
						>
							<span class="text-lg">{line.name}</span>
							<span
								class="text-2xl font-semibold text-lagoon tabular-nums decoration-gold decoration-2 underline-offset-8 group-hover:underline"
								>{line.phone}</span
							>
						</a>
					</li>
				{/each}
			</ul>
			<p class="mt-4 text-ink/75">Save these numbers on your phone today.</p>
		</div>
	</section>

	<section class="bg-lagoon py-20 text-white md:py-28">
		<div class="mx-auto max-w-7xl px-6">
			<h2 class="font-serif text-4xl font-bold md:text-6xl">The maps</h2>
			<div
				class="mt-10 grid grid-cols-2 gap-2 lg:grid-cols-4"
				role="group"
				aria-label="Choose a map"
			>
				{#each maps.filter((m) => !m.hidden) as map}
					<button
						type="button"
						onclick={() => (active = map)}
						aria-pressed={active.url === map.url}
						class="flex cursor-pointer flex-col justify-start rounded-lg px-4 py-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold md:px-5 md:py-4 {active.url ===
						map.url
							? 'bg-white text-ink'
							: 'hover:bg-white/10'}"
					>
						<span class="block text-lg font-semibold md:text-xl">{map.name}</span>
						<span class="mt-1 hidden leading-snug md:block">{map.desc}</span>
					</button>
				{/each}
			</div>
			{#if active.about}
				<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
				<div
					class="mt-4 overflow-x-auto rounded-lg bg-white p-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold md:p-6"
					role="region"
					aria-label="{active.name} map"
					tabindex="0"
				>
					{#key active.url}
						<img
							src={active.url}
							width={active.width}
							height={active.height}
							alt="{active.name} map of Tanauan. {active.about}"
							class="h-auto w-full max-w-none min-w-[44rem]"
						/>
					{/key}
				</div>
				<p class="mt-3 md:hidden">Swipe sideways to see the whole map and its legend.</p>
				<p class="mt-6 max-w-3xl text-lg leading-relaxed" aria-live="polite">
					{active.about}
					Hazard data from {active.source}, published in the Tanauan Comprehensive Land Use Plan
					2025–2034.
				</p>
			{:else}
				<iframe
					src={active.url}
					allow="fullscreen"
					title="{active.name} map of Tanauan"
					class="mt-4 h-[75vh] min-h-[28rem] w-full rounded-lg border-0 bg-white"
				></iframe>
			{/if}
			<div class="mt-6 flex flex-col gap-6 md:flex-row md:justify-between md:gap-16">
				<p class="max-w-3xl leading-relaxed">
					All hazard indicators and routes shown are configured by the Tanauan Local Planning and
					Development Coordinator. In a live emergency, follow the instructions broadcast directly
					by the MDRRMO.
				</p>
				<a
					href={active.url}
					target="_blank"
					class="shrink-0 font-medium text-gold underline underline-offset-4"
					>Open this map full screen</a
				>
			</div>
		</div>
	</section>

	<section class="py-24 md:py-36">
		<div class="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-[2fr_3fr] md:gap-20">
			<div>
				<h2 class="font-serif text-4xl font-bold md:text-6xl">Pack your go bag</h2>
				<p class="mt-6 text-lg text-ink/80" aria-live="polite">
					{packed === checklist.length
						? 'Everything is packed. Keep it by the door.'
						: `${packed} of ${checklist.length} packed`}
				</p>
				<div class="mt-4 h-2 rounded-full bg-mist" aria-hidden="true">
					<div
						class="h-full rounded-full bg-chart transition-[width] duration-300"
						style="width: {(packed / checklist.length) * 100}%"
					></div>
				</div>
			</div>
			<ul>
				{#each checklist as check}
					<li class="border-b border-ink/20">
						<label class="flex cursor-pointer items-center gap-5 py-5 text-lg">
							<input
								type="checkbox"
								bind:checked={check.checked}
								class="h-6 w-6 shrink-0 cursor-pointer accent-lagoon"
							/>
							<span class={check.checked ? 'text-ink/65 line-through' : ''}>{check.item}</span>
						</label>
					</li>
				{/each}
			</ul>
		</div>
	</section>

	<NextPage href="/Facts and Figures" title="Facts and figures" />
</div>
