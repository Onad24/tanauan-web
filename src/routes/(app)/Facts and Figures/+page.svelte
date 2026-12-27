<script>
	import Hero from '$lib/municipality/Hero.svelte';
	import NextPage from '$lib/municipality/NextPage.svelte';

	const general = [
		{ title: 'Land area', value: '78.15 km²', desc: 'Coastal zones, plains, and rolling hills' },
		{ title: 'Barangays', value: '54', desc: 'Urban, rural, and coastal communities' },
		{
			title: 'Projected population',
			value: '57,300+',
			desc: 'Calculated based on average growth metrics'
		},
		{ title: 'Mother tongue', value: 'Waray-Waray', desc: 'Spoken by 98% of families' },
		{ title: 'Elevation', value: '4.5 meters', desc: 'Average height above sea level' },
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
		{ title: 'Schools', value: '52', desc: 'Public schools and colleges' },
		{ title: 'Electrified', value: '100%', desc: 'All 54 barangays fully energized' },
		{ title: 'Roads', value: '185.4 km', desc: 'Concreted provincial and municipal roads' },
		{
			title: 'Health stations',
			value: '18',
			desc: 'Barangay health stations and maternity clinics'
		}
	];
</script>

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
		</div>
	</section>

	<NextPage href="/Awards and Citations" title="Awards and citations" />
</div>
