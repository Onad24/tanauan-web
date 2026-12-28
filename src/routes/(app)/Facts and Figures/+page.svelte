<script>
	import Hero from '$lib/municipality/Hero.svelte';
	import NextPage from '$lib/municipality/NextPage.svelte';
	import { grow } from '$lib/municipality/motion.js';

	const general = [
		{ title: 'Land area', value: '78.41 km²', desc: 'Coastal zones, plains, and rolling hills' },
		{ title: 'Barangays', value: '54', desc: 'Urban, rural, and coastal communities' },
		{
			title: 'Population',
			value: '57,455',
			desc: 'Counted in the 2020 census'
		},
		{ title: 'Mother tongue', value: 'Waray-Waray', desc: 'Spoken by 98% of families' },
		{ title: 'Elevation', value: 'About 7 meters', desc: 'Average height above sea level' },
		{
			title: 'Tourists a year',
			value: '15,000+',
			desc: 'Drawn to historic sites and skimboarding parks'
		}
	];

	const economy = [
		{ title: 'Annual revenue, 2023', value: '₱745 million', desc: 'Local revenue and NTA shares' },
		{
			title: 'Registered businesses',
			value: '1,200+',
			desc: 'From commercial retail to light manufacturing'
		},
		{ title: 'Municipal class', value: '2nd class', desc: 'Based on income brackets' },
		{
			title: 'Primary industry',
			value: 'Agriculture and fishery',
			desc: 'Supported by extensive coastal zones and flatlands'
		}
	];

	const services = [
		{ title: 'Schools', value: '44', desc: 'Public: 39 elementary, 4 high schools, and EVSU' },
		{ title: 'Electrified', value: '100%', desc: 'All 54 barangays fully energized' },
		{
			title: 'Roads',
			value: '120.6 km',
			desc: 'About 95% concrete, from national to barangay roads'
		},
		{
			title: 'Health stations',
			value: '5',
			desc: 'Barangay health stations, plus the Rural Health Unit'
		}
	];

	// Everything below comes from the Comprehensive Land Use Plan (CLUP) 2025–2034.
	const crops = [
		{ name: 'Rice', value: 2728 },
		{ name: 'Coconut', value: 1950 },
		{ name: 'Corn', value: 200 },
		{ name: 'Root crops', value: 140 },
		{ name: 'Vegetables', value: 90 }
	];
	const animals = [
		{ name: 'Poultry', value: 55780 },
		{ name: 'Pigs', value: 7048 },
		{ name: 'Carabaos', value: 2263 },
		{ name: 'Cows', value: 1330 },
		{ name: 'Goats', value: 726 }
	];
	const boats = [
		{ name: 'Bislig', value: 135 },
		{ name: 'San Roque', value: 115 },
		{ name: 'Santa Cruz', value: 81 },
		{ name: 'Cabuynan', value: 60 },
		{ name: 'Santo Niño', value: 21 },
		{ name: 'Magay', value: 15 }
	];
	const species = [
		{ local: 'Sagision', english: 'Threadfin bream' },
		{ local: 'Langkoy', english: 'Hairtail' },
		{ local: 'Masag', english: 'Blue swimming crab' },
		{ local: 'Tapisok', english: 'Spotted sardinella' },
		{ local: 'Tambong', english: 'Ponyfish' }
	];
	const shops = [
		{ name: 'Public Market', value: 227 },
		{ name: 'San Roque', value: 145 },
		{ name: 'Buntay', value: 131 },
		{ name: 'Canramos', value: 57 },
		{ name: 'Cabuynan', value: 50 },
		{ name: 'Santo Niño', value: 48 }
	];
	const rides = [
		{ name: 'Pedicabs', value: 525 },
		{ name: 'Motorcabs', value: 461 },
		{ name: 'E-trikes', value: 398 },
		{ name: 'Motopots', value: 25 },
		{ name: 'Single motorcycle taxis', value: 16 }
	];
	const students = [
		{ name: 'Public elementary', value: 8198 },
		{ name: 'High school', value: 6664 },
		{ name: 'EVSU Tanauan Campus', value: 2076 }
	];
	const highSchools = [
		{ name: 'Tanauan National High School', value: 3023 },
		{ name: 'Tanauan School of Craftsmanship and Home Industries', value: 2352 },
		{ name: 'Kiling National High School', value: 605 },
		{ name: 'Tanauan School of Arts and Trades', value: 465 },
		{ name: 'Assumption Academy', value: 219 }
	];
	const unitStaff = [
		{ name: 'Midwives', value: 4 },
		{ name: 'Nurses', value: 2 },
		{ name: 'Sanitary inspectors', value: 2 },
		{ name: 'Ambulance drivers', value: 2 },
		{ name: 'Clerks and utility staff', value: 2 },
		{ name: 'Doctor', value: 1 },
		{ name: 'Dentist', value: 1 },
		{ name: 'Dental aide', value: 1 },
		{ name: 'Medical technologist', value: 1 }
	];
	const healthWorkers = [
		{ name: 'Calsadahay', value: 24 },
		{ name: 'Solano', value: 20 },
		{ name: 'Cabuynan', value: 18 },
		{ name: 'Malaguicay', value: 17 },
		{ name: 'Salvador', value: 12 }
	];
</script>

{#snippet bars(title, rows)}
	{@const most = Math.max(...rows.map((row) => row.value))}
	<div>
		<h3 class="text-2xl font-semibold">{title}</h3>
		<dl class="mt-6 space-y-5">
			{#each rows as row}
				<div>
					<div class="flex items-baseline justify-between gap-6 text-lg">
						<dt>{row.name}</dt>
						<dd class="font-semibold tabular-nums">{row.value.toLocaleString('en-US')}</dd>
					</div>
					<div class="mt-2 h-3" aria-hidden="true">
						<div
							use:grow
							class="h-full min-w-0.5 rounded-r bg-chart"
							style:width="{(row.value / most) * 100}%"
						></div>
					</div>
				</div>
			{/each}
		</dl>
	</div>
{/snippet}

{#snippet list(title, rows)}
	<div>
		<h3 class="text-2xl font-semibold">{title}</h3>
		<dl class="mt-6">
			{#each rows as row}
				<div class="flex items-baseline justify-between gap-6 border-t border-ink/15 py-3 text-lg">
					<dt>{row.name}</dt>
					<dd class="font-semibold tabular-nums">{row.value.toLocaleString('en-US')}</dd>
				</div>
			{/each}
		</dl>
	</div>
{/snippet}

<svelte:head>
	<title>Facts & Figures | Municipality of Tanauan, Leyte</title>
	<meta
		name="description"
		content="Municipal statistics, land area, economic data, demographics, and infrastructure facts of the Municipality of Tanauan, Leyte, Philippines."
	/>
</svelte:head>

<div class="bg-white text-ink">
	<Hero
		title="Facts and figures"
		lead="Tanauan in numbers: its land, its economy, and the services that reach its people."
		image="/AERIAL DRONE SHOTS/Transpo-hub.webp"
	/>

	<section class="pt-12 pb-24 md:pt-16 md:pb-36">
		<div class="mx-auto max-w-6xl px-6">
			<h2 class="font-serif text-4xl font-bold md:text-6xl">At a glance</h2>
			<dl class="mt-12">
				{#each general as fact}
					<div
						class="grid gap-x-10 gap-y-1 border-t border-ink/20 py-6 md:grid-cols-[1fr_1.4fr_1.4fr] md:items-baseline"
					>
						<dt class="text-lg">{fact.title}</dt>
						<dd class="text-3xl font-semibold text-lagoon md:text-4xl">{fact.value}</dd>
						<dd class="text-lg text-ink/75">{fact.desc}</dd>
					</div>
				{/each}
			</dl>
		</div>
	</section>

	<section class="bg-lagoon py-24 text-white md:py-36">
		<div class="mx-auto grid max-w-6xl gap-14 px-6 md:grid-cols-[2fr_3fr] md:gap-20">
			<h2 class="font-serif text-4xl font-bold md:text-6xl">Economy</h2>
			<dl class="space-y-12">
				{#each economy as fact}
					<div>
						<dt class="text-lg">{fact.title}</dt>
						<dd class="mt-1 text-4xl font-semibold text-gold md:text-6xl">{fact.value}</dd>
						<dd class="mt-2 text-lg">{fact.desc}</dd>
					</div>
				{/each}
			</dl>
		</div>
	</section>

	<section class="py-24 md:py-36">
		<div class="mx-auto max-w-6xl px-6">
			<h2 class="font-serif text-4xl font-bold md:text-6xl">Farming</h2>
			<p class="mt-6 max-w-2xl text-lg leading-relaxed">
				Rice covers more than half of the town’s 5,108 hectares of cropland. Farmers harvested about
				13,172 metric tons of it in 2024, and irrigation reaches about 1,192 hectares.
			</p>
			<div class="mt-14 grid gap-16 md:grid-cols-2 md:gap-20">
				{@render bars('Cropland in hectares', crops)}
				{@render list('Farm animals', animals)}
			</div>
		</div>
	</section>

	<section class="bg-mist py-24 md:py-36">
		<div class="mx-auto max-w-6xl px-6">
			<h2 class="font-serif text-4xl font-bold md:text-6xl">Fishing</h2>
			<p class="mt-6 max-w-2xl text-lg leading-relaxed">
				Fishers in six coastal barangays have 427 registered boats.
			</p>
			<div class="mt-14 grid gap-16 md:grid-cols-2 md:gap-20">
				{@render bars('Registered boats', boats)}
				<div>
					<h3 class="text-2xl font-semibold">Most common catch in 2024</h3>
					<dl class="mt-6">
						{#each species as fish}
							<div
								class="flex items-baseline justify-between gap-6 border-t border-ink/15 py-3 text-lg"
							>
								<dt class="font-semibold">{fish.local}</dt>
								<dd class="text-right">{fish.english}</dd>
							</div>
						{/each}
					</dl>
				</div>
			</div>
		</div>
	</section>

	<section class="py-24 md:py-36">
		<div class="mx-auto max-w-6xl px-6">
			<h2 class="font-serif text-4xl font-bold md:text-6xl">Shops and transport</h2>
			<p class="mt-6 max-w-2xl text-lg leading-relaxed">
				The Public Market is the center of trade, followed by San Roque and Buntay. Pedicabs and
				motorcabs are the most common ways to get around.
			</p>
			<div class="mt-14 grid gap-16 md:grid-cols-2 md:gap-20">
				{@render bars('Places with the most shops, 2024', shops)}
				{@render list('Registered vehicles for hire, 2023', rides)}
			</div>
		</div>
	</section>

	<section class="bg-mist py-24 md:py-36">
		<div class="mx-auto max-w-6xl px-6">
			<h2 class="font-serif text-4xl font-bold md:text-6xl">Services and infrastructure</h2>
			<dl class="mt-14 grid gap-x-16 gap-y-14 sm:grid-cols-2">
				{#each services as fact}
					<div class="flex flex-col">
						<dt class="order-2 mt-2 text-xl font-semibold">{fact.title}</dt>
						<dd class="order-1 font-serif text-6xl font-bold text-lagoon md:text-7xl">
							{fact.value}
						</dd>
						<dd class="order-3 mt-1 text-lg text-ink/75">{fact.desc}</dd>
					</div>
				{/each}
			</dl>
		</div>
	</section>

	<section class="py-24 md:py-36">
		<div class="mx-auto max-w-6xl px-6">
			<h2 class="font-serif text-4xl font-bold md:text-6xl">Students</h2>
			<p class="mt-6 max-w-2xl text-lg leading-relaxed">
				Tanauan National High School is the largest school in town. Eastern Visayas State University
				(EVSU) offers college courses at its campus in San Miguel.
			</p>
			<div class="mt-14 grid gap-16 md:grid-cols-2 md:gap-20">
				{@render bars('Students by level', students)}
				{@render list('High school students', highSchools)}
				<p class="text-ink/75 md:col-span-2">
					EVSU’s figure is for the first semester of 2019–2020. Private elementary schools are not
					included.
				</p>
			</div>
		</div>
	</section>

	<section class="bg-mist py-24 md:py-36">
		<div class="mx-auto max-w-6xl px-6">
			<h2 class="font-serif text-4xl font-bold md:text-6xl">Health workers</h2>
			<p class="mt-6 max-w-2xl text-lg leading-relaxed">
				The Rural Health Unit in Canramos is the main health center. Each of the barangay health
				stations listed here also has a midwife.
			</p>
			<div class="mt-14 grid gap-16 md:grid-cols-2 md:gap-20">
				{@render list('Rural Health Unit staff', unitStaff)}
				{@render bars('Barangay health workers by station', healthWorkers)}
			</div>
		</div>
	</section>

	<section class="py-20 md:py-24">
		<div class="mx-auto max-w-6xl px-6 text-lg leading-relaxed">
			<p class="max-w-3xl">
				These figures are updated periodically with the Local Planning and Development Coordinator
				(MPDC). For more detail, see
				<a href="/Geography" class="font-medium text-lagoon underline underline-offset-4"
					>Geography</a
				>
				and
				<a href="/Demographics" class="font-medium text-lagoon underline underline-offset-4"
					>Demographics</a
				>.
			</p>
			<p class="mt-6 max-w-3xl">
				The land area, elevation, road, school, health, farming, fishing, shop, transport, and
				student figures come from the Tanauan Comprehensive Land Use Plan 2025–2034.
			</p>
		</div>
	</section>

	<NextPage href="/Awards and Citations" title="Awards and citations" />
</div>
