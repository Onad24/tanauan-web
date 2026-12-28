<script>
	import Hero from '$lib/municipality/Hero.svelte';
	import NextPage from '$lib/municipality/NextPage.svelte';
	import { grow } from '$lib/municipality/motion.js';

	// Historical census data (1903 - 2020) from PSA
	const censuses = [
		{ year: 1903, pop: 18256, rate: null, label: 'Early census', note: 'First baseline census.' },
		{ year: 1918, pop: 18880, rate: 0.21, label: 'American period', note: '' },
		{ year: 1939, pop: 21934, rate: 0.75, label: 'Commonwealth', note: '' },
		{ year: 1948, pop: 24573, rate: 1.17, label: 'Post-war era', note: '' },
		{
			year: 1960,
			pop: 23421,
			rate: -0.42,
			label: 'Out-migration dip',
			note: 'The sole registered intercensal dip, driven by post-war outward migration.'
		},
		{
			year: 1970,
			pop: 29438,
			rate: 2.26,
			label: 'Mid-century peak',
			note: 'The fastest annual growth on record.'
		},
		{ year: 1975, pop: 30541, rate: 0.74, label: 'Mid-70s census', note: '' },
		{ year: 1980, pop: 31487, rate: 0.61, label: 'Stable expansion', note: '' },
		{ year: 1990, pop: 38033, rate: 1.91, label: 'Agrarian growth', note: '' },
		{ year: 1995, pop: 40716, rate: 1.29, label: 'Mid-90s census', note: '' },
		{ year: 2000, pop: 45056, rate: 2.2, label: 'Millennium rise', note: '' },
		{ year: 2007, pop: 47426, rate: 0.71, label: 'Mid-2000s census', note: '' },
		{
			year: 2010,
			pop: 50119,
			rate: 2.03,
			label: '50,000 milestone',
			note: 'The population passed 50,000 for the first time.'
		},
		{
			year: 2015,
			pop: 55021,
			rate: 1.79,
			label: 'Resilience era',
			note: 'Post-calamity recovery.'
		},
		{
			year: 2020,
			pop: 57455,
			rate: 0.92,
			label: 'Latest census',
			note: 'Growth stabilized at 0.92% a year.'
		}
	];

	const households = [
		{ year: 1990, pop: 38033, households: 7696, avgSize: '4.94' },
		{ year: 1995, pop: 40716, households: 8315, avgSize: '4.90' },
		{ year: 2000, pop: 45056, households: 9224, avgSize: '4.88' },
		{ year: 2007, pop: 47426, households: 10305, avgSize: '4.60' },
		{ year: 2010, pop: 50119, households: 10979, avgSize: '4.56' },
		{ year: 2015, pop: 55021, households: 13518, avgSize: '4.07' },
		{ year: 2020, pop: 57455, households: 12808, avgSize: '4.49' }
	];

	const largest = [
		{ name: 'Pago', pop: 3989, share: '6.94%', tag: 'Most populous' },
		{ name: 'Santo Niño Poblacion', pop: 3747, share: '6.52%', tag: 'Urban town center' },
		{ name: 'Canramos', pop: 3320, share: '5.78%', tag: 'Major commercial hub' },
		{ name: 'Cabuynan', pop: 3070, share: '5.34%', tag: 'Key coastal community' }
	];

	const changes = [
		{ name: 'Sacme', rate: 32.3, desc: 'The fastest growth among all 54 barangays' },
		{
			name: 'Pago',
			rate: 19.18,
			desc: 'The largest resident count, still growing by double digits'
		},
		{ name: 'San Roque', rate: -7.13, desc: 'Local readjustment and resettlement migration' },
		{
			name: 'Catigbian',
			rate: -7.28,
			desc: 'Moves toward the town center and commercial corridors'
		}
	];

	// Every barangay: 2020 census count and average yearly growth (CLUP 2025–2034, table 2)
	const barangays = [
		{ name: 'Ada', pop: 402, rate: 1.76 },
		{ name: 'Amanluran', pop: 471, rate: 0.59 },
		{ name: 'Arado', pop: 371, rate: 0.64 },
		{ name: 'Atipolo', pop: 858, rate: 2.28 },
		{ name: 'Balud', pop: 267, rate: 0.4 },
		{ name: 'Bangon', pop: 832, rate: 0.86 },
		{ name: 'Bantagan', pop: 429, rate: 0 },
		{ name: 'Baras', pop: 429, rate: 0.7 },
		{ name: 'Binolo', pop: 414, rate: 2.45 },
		{ name: 'Binongto-an', pop: 513, rate: -0.37 },
		{ name: 'Bislig', pop: 2103, rate: -8.56 },
		{ name: 'Buntay', pop: 942, rate: -1.7 },
		{ name: 'Cabalagnan', pop: 477, rate: 0.72 },
		{ name: 'Cabarasan Guti', pop: 407, rate: 0.47 },
		{ name: 'Cabonga-an', pop: 376, rate: 4.43 },
		{ name: 'Cabuynan', pop: 3070, rate: -1.82 },
		{ name: 'Cahumayhumayan', pop: 836, rate: -1 },
		{ name: 'Calogcog', pop: 1163, rate: 4.12 },
		{ name: 'Calsadahay', pop: 935, rate: 1.28 },
		{ name: 'Camire', pop: 598, rate: 1.58 },
		{ name: 'Canbalisara', pop: 706, rate: 1.85 },
		{ name: 'Canramos', pop: 3320, rate: -1.88 },
		{ name: 'Catigbian', pop: 213, rate: -7.28 },
		{ name: 'Catmon', pop: 1146, rate: 5.67 },
		{ name: 'Cogon', pop: 731, rate: 3.49 },
		{ name: 'Guindag-an', pop: 902, rate: -2.75 },
		{ name: 'Guingauan', pop: 622, rate: 0.45 },
		{ name: 'Hilagpad', pop: 402, rate: 7.35 },
		{ name: 'Kiling', pop: 1166, rate: -0.2 },
		{ name: 'Lapay', pop: 702, rate: 1.53 },
		{ name: 'Licod', pop: 1169, rate: -2.31 },
		{ name: 'Limbuhan Daku', pop: 605, rate: 3.49 },
		{ name: 'Limbuhan Guti', pop: 788, rate: 4.07 },
		{ name: 'Linao', pop: 489, rate: 2.79 },
		{ name: 'Magay', pop: 728, rate: 4.64 },
		{ name: 'Maghulod', pop: 533, rate: 2.64 },
		{ name: 'Malaguicay', pop: 1193, rate: 0.87 },
		{ name: 'Maribi', pop: 1343, rate: 7.18 },
		{ name: 'Mohon', pop: 1147, rate: -1.63 },
		{ name: 'Pago', pop: 3989, rate: 19.18 },
		{ name: 'Pasil', pop: 410, rate: 4.02 },
		{ name: 'Picas', pop: 717, rate: -0.52 },
		{ name: 'Sacme', pop: 2068, rate: 32.3 },
		{ name: 'Salvador', pop: 1259, rate: 0.6 },
		{ name: 'San Isidro', pop: 966, rate: -0.26 },
		{ name: 'San Miguel', pop: 1351, rate: -1.36 },
		{ name: 'San Roque', pop: 3541, rate: -7.13 },
		{ name: 'San Victor', pop: 1158, rate: -0.02 },
		{ name: 'Santa Cruz', pop: 732, rate: -2.36 },
		{ name: 'Santa Elena', pop: 1234, rate: 0.71 },
		{ name: 'Santo Niño', pop: 3747, rate: 1.15 },
		{ name: 'Solano', pop: 572, rate: 0.22 },
		{ name: 'Talolora', pop: 851, rate: 2.47 },
		{ name: 'Tugop', pop: 1062, rate: 1.08 }
	];
	const orders = {
		name: { label: 'A to Z', compare: (a, b) => a.name.localeCompare(b.name) },
		pop: { label: 'Most people', compare: (a, b) => b.pop - a.pop },
		rate: { label: 'Fastest growth', compare: (a, b) => b.rate - a.rate }
	};
	let order = $state('pop');
	let search = $state('');
	let showAll = $state(false);
	const plain = (text) =>
		text
			.normalize('NFD')
			.replace(/[^a-z0-9]/gi, '')
			.toLowerCase();
	let matches = $derived(
		barangays.filter((b) => plain(b.name).includes(plain(search))).toSorted(orders[order].compare)
	);
	let listed = $derived(showAll || search.trim() ? matches : matches.slice(0, 10));

	const ages = [
		{ label: '0–14 years', count: '18,420', pct: 32.1, fill: 'bg-[#6bb8c6]' },
		{ label: '15–64 years', count: '35,450', pct: 61.7, fill: 'bg-chart' },
		{ label: '65 and over', count: '3,533', pct: 6.1, fill: 'bg-ink' }
	];
	const sexes = [
		{ label: 'Male', count: '29,688', pct: 51.7, fill: 'bg-chart' },
		{ label: 'Female', count: '27,767', pct: 48.3, fill: 'bg-chart-gold' }
	];

	let measure = $state('population'); // 'population' | 'growth'
	let selected = $state(censuses.length - 1);
	let census = $derived(censuses[selected]);

	const number = (n) => n.toLocaleString('en-US');
	const percent = (rate) => `${rate > 0 ? '+' : ''}${rate.toFixed(2)}%`;

	// Growth is drawn on a -0.5% to 2.5% scale
	const ZERO = (0.5 / 3) * 100;
	const DASHBOARD =
		'https://lookerstudio.google.com/reporting/4339f855-8037-445d-9cdb-bcfb105a7556/page/p_rvelqh5qhd';
</script>

<svelte:head>
	<title>Demographics | Municipality of Tanauan, Leyte</title>
	<meta
		name="description"
		content="Comprehensive demographic profile, historical growth rates from 1903 to 2020, household projections, and notable barangay population highlights of the Municipality of Tanauan, Leyte."
	/>
</svelte:head>

{#snippet stacked(parts, name)}
	<div>
		<h3 class="text-xl font-semibold">{name}</h3>
		<div class="mt-5 flex h-6 gap-0.5" aria-hidden="true">
			{#each parts as part}
				<div
					use:grow
					class="{part.fill} first:rounded-l last:rounded-r"
					style="flex: {part.pct}"
				></div>
			{/each}
		</div>
		<dl class="mt-5 space-y-3">
			{#each parts as part}
				<div class="flex items-baseline gap-3 text-lg">
					<span class="h-3 w-3 shrink-0 rounded-full {part.fill}" aria-hidden="true"></span>
					<dt class="flex-1">{part.label}</dt>
					<dd class="tabular-nums"><strong>{part.pct}%</strong></dd>
					<dd class="w-20 text-right text-ink/75 tabular-nums">{part.count}</dd>
				</div>
			{/each}
		</dl>
	</div>
{/snippet}

<div class="bg-white text-ink">
	<Hero
		title="57,455 Tanauanons"
		lead="Counted in the 2020 Census: 3.23% of the people of Leyte and 1.26% of Eastern Visayas, living in 54 barangays on the province's eastern coast."
		image="/Tourism/pasaka/pasaka-hero.webp"
		position="center 70%"
	/>

	<section class="pt-12 pb-24 md:pt-16 md:pb-32">
		<dl class="mx-auto grid max-w-6xl gap-10 px-6 sm:grid-cols-3">
			<div>
				<dd class="font-serif text-5xl font-bold text-lagoon md:text-6xl">733</dd>
				<dt class="mt-2 text-lg font-semibold">people per km²</dt>
				<dd class="mt-1 text-ink/75">1,898 per square mile</dd>
			</div>
			<div>
				<dd class="font-serif text-5xl font-bold text-lagoon md:text-6xl">78.41</dd>
				<dt class="mt-2 text-lg font-semibold">km² of land</dt>
				<dd class="mt-1 text-ink/75">30.27 square miles, 1.24% of Leyte's area</dd>
			</div>
			<div>
				<dd class="font-serif text-5xl font-bold text-lagoon md:text-6xl">12,808</dd>
				<dt class="mt-2 text-lg font-semibold">households</dt>
				<dd class="mt-1 text-ink/75">About 4.49 people each, up 66.4% in number since 1990</dd>
			</div>
		</dl>
	</section>

	<!-- Census explorer -->
	<section class="bg-mist py-24 md:py-32">
		<div class="mx-auto max-w-6xl px-6">
			<h2 class="font-serif text-4xl font-bold md:text-6xl">117 years of counting</h2>
			<p class="mt-5 max-w-xl text-lg leading-relaxed text-ink/80">
				Fifteen censuses from 1903 to 2020. Pick a year to see its numbers.
			</p>

			<div class="mt-12 flex flex-wrap items-end justify-between gap-8">
				<div aria-live="polite">
					<p class="text-lg font-semibold">{census.year}: {census.label}</p>
					<p class="mt-1 font-serif text-5xl font-bold text-lagoon md:text-7xl">
						{number(census.pop)}
					</p>
					<p class="mt-2 text-lg text-ink/80">
						{census.rate === null ? '' : `${percent(census.rate)} a year since the last census. `}
						{census.note}
					</p>
				</div>
				<div class="flex rounded-lg bg-white p-1" role="group" aria-label="What the chart shows">
					{#each [['population', 'Population'], ['growth', 'Yearly growth']] as [value, label]}
						<button
							type="button"
							onclick={() => (measure = value)}
							aria-pressed={measure === value}
							class="cursor-pointer rounded-md px-5 py-2.5 font-medium transition-colors {measure ===
							value
								? 'bg-lagoon text-white'
								: 'hover:bg-mist'}">{label}</button
						>
					{/each}
				</div>
			</div>

			<div
				class="mt-10 flex h-72 border-ink/30 md:h-96 {measure === 'population' ? 'border-b' : ''}"
			>
				{#each censuses as item, i}
					<button
						type="button"
						onclick={() => (selected = i)}
						onmouseenter={() => (selected = i)}
						onfocus={() => (selected = i)}
						aria-pressed={selected === i}
						aria-label="{item.year}: {number(item.pop)} people{item.rate === null
							? ''
							: `, ${percent(item.rate)} a year`}"
						class="relative h-full flex-1 cursor-pointer rounded-sm focus-visible:outline-2 focus-visible:outline-ink"
					>
						{#if measure === 'population'}
							<span
								class="absolute bottom-0 left-1/2 w-3/5 max-w-6 -translate-x-1/2 rounded-t transition-colors {selected ===
								i
									? 'bg-ink'
									: 'bg-chart'}"
								style="height: {(item.pop / 60000) * 100}%"
							></span>
						{:else}
							<span
								class="absolute inset-x-0 h-px bg-ink/30"
								style="bottom: {ZERO}%"
								aria-hidden="true"
							></span>
							{#if item.rate !== null}
								<span
									class="absolute left-1/2 w-3/5 max-w-6 -translate-x-1/2 {item.rate < 0
										? 'rounded-b bg-chart-fall'
										: 'rounded-t ' + (selected === i ? 'bg-ink' : 'bg-chart')}"
									style="height: {(Math.abs(item.rate) / 3) * 100}%; {item.rate < 0
										? `top: ${100 - ZERO}%`
										: `bottom: ${ZERO}%`}"
								></span>
							{/if}
						{/if}
					</button>
				{/each}
			</div>
			<div class="mt-3 flex text-center text-sm tabular-nums" aria-hidden="true">
				{#each censuses as item, i}
					<span
						class="flex-1 {selected === i
							? 'font-bold'
							: i === 0 || i === censuses.length - 1
								? 'text-ink/75'
								: 'invisible text-ink/75 lg:visible'}"
						><span class="inline-block w-0 -translate-x-4 whitespace-nowrap">{item.year}</span
						></span
					>
				{/each}
			</div>

			<details class="mt-10">
				<summary class="w-fit cursor-pointer font-medium text-lagoon underline underline-offset-4"
					>See every census as a table</summary
				>
				<div class="mt-6 overflow-x-auto">
					<table class="w-full min-w-md text-left tabular-nums">
						<thead>
							<tr class="border-b border-ink/30">
								<th class="py-2 pr-4">Year</th>
								<th class="py-2 pr-4">Period</th>
								<th class="py-2 pr-4 text-right">Population</th>
								<th class="py-2 text-right">Growth per year</th>
							</tr>
						</thead>
						<tbody>
							{#each censuses as item}
								<tr class="border-b border-ink/10">
									<td class="py-2 pr-4 font-semibold">{item.year}</td>
									<td class="py-2 pr-4">{item.label}</td>
									<td class="py-2 pr-4 text-right">{number(item.pop)}</td>
									<td class="py-2 text-right"
										>{item.rate === null ? 'Baseline' : percent(item.rate)}</td
									>
								</tr>
							{/each}
						</tbody>
					</table>
				</div>
			</details>
		</div>
	</section>

	<section class="py-24 md:py-36">
		<div class="mx-auto max-w-6xl px-6">
			<h2 class="font-serif text-4xl font-bold md:text-6xl">More homes, smaller families</h2>
			<p class="mt-6 max-w-3xl text-lg leading-relaxed text-ink/80">
				Between 1990 and 2015, households rose from 7,696 to 13,518 (up 75.6%) as families divided
				and homes were built, while the average size went from 4.94 down to 4.07 people. By 2020,
				Tanauan counted 12,808 households averaging 4.49 people.
			</p>
			<table class="mt-14 w-full text-left text-lg tabular-nums">
				<thead class="text-base text-ink/75">
					<tr>
						<th class="pb-3 font-medium">Year</th>
						<th class="pb-3 font-medium">Households</th>
						<th class="hidden pb-3 text-right font-medium sm:table-cell">Population</th>
						<th class="pb-3 text-right font-medium">People per home</th>
					</tr>
				</thead>
				<tbody>
					{#each households as row}
						<tr class="border-t border-ink/20">
							<td class="w-16 py-4 pr-4 font-semibold md:w-28">{row.year}</td>
							<td class="w-1/2 py-4 pr-4">
								<span class="flex items-center gap-3">
									<span class="hidden flex-1 md:block">
										<span
											use:grow
											class="block h-3 rounded-r bg-chart"
											style="width: {(row.households / 14000) * 100}%"
										></span>
									</span>
									<span class="w-16">{number(row.households)}</span>
								</span>
							</td>
							<td class="hidden py-4 text-right sm:table-cell">{number(row.pop)}</td>
							<td class="py-4 text-right">{row.avgSize}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	</section>

	<section class="bg-mist py-24 md:py-36">
		<div class="mx-auto max-w-6xl px-6">
			<h2 class="font-serif text-4xl font-bold md:text-6xl">Around the barangays</h2>
			<div class="mt-14 grid gap-16 lg:grid-cols-2 lg:gap-20">
				<div>
					<h3 class="text-2xl font-semibold">Where most people live</h3>
					<ol class="mt-8 space-y-7">
						{#each largest as item}
							<li>
								<div class="flex items-baseline justify-between gap-4">
									<span class="text-lg font-semibold">{item.name}</span>
									<span class="text-lg tabular-nums">{number(item.pop)}</span>
								</div>
								<div
									use:grow
									class="mt-2 h-3 rounded-r bg-chart"
									style="width: {(item.pop / 4000) * 100}%"
								></div>
								<p class="mt-2 text-ink/75">{item.tag}, {item.share} of Tanauan</p>
							</li>
						{/each}
					</ol>
				</div>
				<div>
					<h3 class="text-2xl font-semibold">Growing and shrinking</h3>
					<ul class="mt-8 space-y-7">
						{#each changes as item}
							<li class="grid grid-cols-[7.5rem_1fr] items-baseline gap-4">
								<span
									class="font-serif text-2xl font-bold {item.rate < 0
										? 'text-[#a33f20]'
										: 'text-lagoon'}">{percent(item.rate)}</span
								>
								<div>
									<p class="text-lg font-semibold">{item.name}</p>
									<p class="mt-1 text-ink/75">{item.desc}</p>
								</div>
							</li>
						{/each}
					</ul>
				</div>
			</div>
		</div>
	</section>

	<section class="py-24 md:py-36">
		<div class="mx-auto max-w-6xl px-6">
			<h2 class="font-serif text-4xl font-bold md:text-6xl">All 54 barangays</h2>
			<div class="mt-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
				<label class="block md:w-80">
					<span class="font-medium">Find a barangay</span>
					<input
						type="search"
						bind:value={search}
						class="mt-2 block w-full rounded-lg border border-ink/50 bg-white px-4 py-3 text-lg focus:border-lagoon focus:ring-2 focus:ring-lagoon focus:outline-none"
					/>
				</label>
				<div class="flex flex-wrap gap-2" role="group" aria-label="Sort the barangays">
					{#each Object.entries(orders) as [key, { label }]}
						<button
							type="button"
							onclick={() => (order = key)}
							aria-pressed={order === key}
							class="cursor-pointer rounded-lg px-4 py-2.5 font-medium transition-colors {order ===
							key
								? 'bg-lagoon text-white'
								: 'bg-mist hover:bg-[#cfe1e3]'}">{label}</button
						>
					{/each}
				</div>
			</div>
			{#if listed.length}
				<table class="mt-10 w-full text-left text-lg tabular-nums">
					<thead class="text-base text-ink/75">
						<tr>
							<th scope="col" class="pb-3 font-medium">Barangay</th>
							<th scope="col" class="pb-3 text-right font-medium">People</th>
							<th scope="col" class="pb-3 pl-4 text-right font-medium">Growth per year</th>
						</tr>
					</thead>
					<tbody>
						{#each listed as item (item.name)}
							<tr class="border-t border-ink/15">
								<th scope="row" class="py-3.5 font-semibold">{item.name}</th>
								<td class="py-3.5 text-right">{number(item.pop)}</td>
								<td class="py-3.5 pl-4 text-right {item.rate < 0 ? 'text-[#a33f20]' : ''}"
									>{percent(item.rate)}</td
								>
							</tr>
						{/each}
					</tbody>
				</table>
			{:else}
				<p class="mt-10 text-lg">
					No barangay matches “{search}”. Check the spelling and try again.
				</p>
			{/if}
			{#if !search.trim()}
				<button
					type="button"
					onclick={() => (showAll = !showAll)}
					class="mt-8 cursor-pointer rounded-lg bg-lagoon px-6 py-3 font-medium text-white transition-colors hover:bg-deep"
					>{showAll ? 'Show only 10' : 'Show all 54'}</button
				>
			{/if}
		</div>
	</section>

	<section class="bg-lagoon py-24 text-white md:py-36">
		<div class="mx-auto max-w-6xl px-6">
			<h2 class="font-serif text-4xl font-bold md:text-6xl">Literacy and poverty</h2>
			<dl class="mt-14 grid gap-14 md:grid-cols-2 md:gap-20">
				<div class="flex flex-col-reverse justify-end">
					<dt class="mt-4 max-w-md text-lg leading-relaxed">
						of the 42,107 people aged 10 and over can read and write a simple message
					</dt>
					<dd class="font-serif text-6xl font-bold text-gold md:text-8xl">99%</dd>
				</div>
				<div class="flex flex-col-reverse justify-end">
					<dt class="mt-4 max-w-md text-lg leading-relaxed">
						households across the 54 barangays are counted as poor
					</dt>
					<dd class="font-serif text-6xl font-bold text-gold md:text-8xl">4,071</dd>
				</div>
			</dl>
			<p class="mt-14 leading-relaxed">Source: Tanauan Comprehensive Land Use Plan 2025–2034.</p>
		</div>
	</section>

	<section class="py-24 md:py-36">
		<div class="mx-auto max-w-6xl px-6">
			<h2 class="font-serif text-4xl font-bold md:text-6xl">Age and sex</h2>
			<p class="mt-6 max-w-3xl text-lg leading-relaxed text-ink/80">
				Most residents, 35,450 people, are of working age. For every 100 women and girls there are
				106.9 men and boys.
			</p>
			<div class="mt-14 grid gap-16 md:grid-cols-2 md:gap-20">
				{@render stacked(ages, 'By age')}
				{@render stacked(sexes, 'By sex')}
			</div>
		</div>
	</section>

	<section class="bg-mist py-24 md:py-32">
		<div class="mx-auto max-w-6xl px-6">
			<div class="flex flex-wrap items-end justify-between gap-6">
				<h2 class="font-serif text-4xl font-bold md:text-6xl">Explore the data</h2>
				<a
					href={DASHBOARD}
					target="_blank"
					rel="noopener noreferrer"
					class="font-medium text-lagoon underline underline-offset-4"
					>Open the dashboard full screen</a
				>
			</div>
			<iframe
				src={DASHBOARD.replace('/reporting/', '/embed/reporting/')}
				title="Tanauan, Leyte demographics dashboard"
				loading="lazy"
				allowfullscreen
				sandbox="allow-storage-access-by-user-activation allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
				class="mt-10 h-[70vh] min-h-[28rem] w-full rounded-lg border-0 bg-white"
			></iframe>
			<p class="mt-8 max-w-3xl leading-relaxed text-ink/75">
				Source: Philippine Statistics Authority (PSA), Censuses of Population and Housing,
				1903–2020, and the Municipality of Tanauan. Barangay, age, and sex figures are from the 2020
				Census.
			</p>
		</div>
	</section>

	<NextPage href="/Climate" title="Climate" />
</div>
