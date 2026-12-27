<script>
	import Hero from '$lib/municipality/Hero.svelte';
	import NextPage from '$lib/municipality/NextPage.svelte';

	let { data } = $props();
	const rows = $derived(data?.rows || []);

	const milestones = [
		{
			year: '1998',
			title: 'Most Peaceful Municipality',
			desc: 'Recognized by the Philippine National Police (PNP) Region VIII for outstanding peace and order maintenance.'
		},
		{
			year: '2006',
			title: 'Most Business-Friendly Municipality',
			desc: 'Awarded during the Philippine Business Conference for streamlined business permitting and economic support.'
		},
		{
			year: '2015',
			title: 'Seal of Good Housekeeping',
			desc: 'Conferred by the Department of the Interior and Local Government (DILG) for transparency and fiscal management.'
		},
		{
			year: '2018',
			title: 'Seal of Good Local Governance',
			desc: 'The prestigious SGLG award from the DILG, recognizing performance across financial, disaster readiness, and social protection areas.'
		},
		{
			year: '2020',
			title: 'Top 5 Most Competitive Municipality',
			desc: 'Ranked nationwide among 2nd Class Municipalities by the DTI Cities and Municipalities Competitiveness Index (CMCI).'
		}
	];

	let year = $state('All');
	let issuer = $state('All');

	const unique = (values) => [...new Set(values.filter(Boolean))];
	let years = $derived(unique(rows.map((a) => a.year?.toString())).sort((a, b) => b - a));
	let issuers = $derived(unique(rows.map((a) => a.awarding_body)).sort());
	let shown = $derived(
		rows.filter(
			(a) =>
				(year === 'All' || a.year?.toString() === year) &&
				(issuer === 'All' || a.awarding_body === issuer)
		)
	);

	const photo = (award) => award.media?.toString().split(',')[0] ?? '';
	const selectStyle =
		'mt-2 block w-full rounded-lg border border-ink/50 bg-white px-4 py-3 text-lg focus:border-lagoon focus:ring-2 focus:ring-lagoon focus:outline-none';
</script>

<svelte:head>
	<title>Awards & Distinctions | Municipality of Tanauan, Leyte</title>
	<meta
		name="description"
		content="Discover the milestones, national achievements, and citations received by the Municipality of Tanauan, Leyte, Philippines."
	/>
</svelte:head>

<div class="bg-white text-ink">
	<Hero
		title="Awards and citations"
		lead="{rows.length +
			milestones.length} recognitions for good governance, civic excellence, and community work since 1998."
		image="/Tourism/plaza/plaza-1.jpg"
		into="deep"
	/>

	<section class="bg-ink pt-16 pb-24 text-white md:pt-24 md:pb-36">
		<div class="mx-auto max-w-6xl px-6">
			<h2 class="font-serif text-4xl font-bold md:text-6xl">Milestones</h2>
			<ol class="mt-14">
				{#each milestones as award}
					<li
						class="grid gap-x-16 gap-y-3 border-t border-white/25 py-10 md:grid-cols-[auto_1fr] md:py-14"
					>
						<p class="font-serif text-6xl leading-none font-bold text-gold md:w-80 md:text-9xl">
							{award.year}
						</p>
						<div class="md:pt-3">
							<h3 class="text-2xl font-semibold md:text-3xl">{award.title}</h3>
							<p class="mt-3 max-w-xl text-lg leading-relaxed">{award.desc}</p>
						</div>
					</li>
				{/each}
			</ol>
		</div>
	</section>

	<section class="py-24 md:py-36">
		<div class="mx-auto max-w-6xl px-6">
			<div class="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
				<h2 class="font-serif text-4xl font-bold md:text-6xl">Recent citations</h2>
				{#if rows.length}
					<div class="grid gap-4 sm:grid-cols-2 lg:w-[30rem]">
						<label class="font-medium"
							>Year
							<select bind:value={year} class={selectStyle}>
								<option value="All">All years</option>
								{#each years as y}<option value={y}>{y}</option>{/each}
							</select>
						</label>
						<label class="font-medium"
							>Given by
							<select bind:value={issuer} class={selectStyle}>
								<option value="All">Everyone</option>
								{#each issuers as i}<option value={i}>{i}</option>{/each}
							</select>
						</label>
					</div>
				{/if}
			</div>

			<div class="mt-14 grid gap-x-12 gap-y-16 md:grid-cols-2">
				{#each shown as award}
					<article>
						{#if photo(award)}
							<img
								src={photo(award)}
								alt=""
								loading="lazy"
								class="mb-6 aspect-3/2 w-full rounded-lg bg-mist object-cover"
							/>
						{/if}
						<h3 class="text-2xl leading-snug font-semibold">{award.award}</h3>
						<p class="mt-2 font-medium text-lagoon">{award.awarding_body}, {award.year}</p>
						{#if award.description}
							<p class="mt-3 text-lg leading-relaxed text-ink/80">{award.description}</p>
						{/if}
					</article>
				{:else}
					<p class="text-lg md:col-span-2">
						{#if rows.length}
							No citation matches both choices.
							<button
								type="button"
								onclick={() => (year = issuer = 'All')}
								class="cursor-pointer font-medium text-lagoon underline underline-offset-4"
								>Show all citations</button
							>
						{:else}
							Recent citations can't be shown right now. Reload the page in a few minutes to try
							again.
						{/if}
					</p>
				{/each}
			</div>
		</div>
	</section>

	<NextPage href="/Tax and Fees" title="Tax and fees" />
</div>
