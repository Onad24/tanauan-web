<script>
	import { onMount } from 'svelte';
	import Hero from '$lib/municipality/Hero.svelte';
	import NextPage from '$lib/municipality/NextPage.svelte';
	import { grow } from '$lib/municipality/motion.js';

	const categories = ['All', 'Greetings', 'Dining & Shopping', 'Directions', 'Useful Expressions'];

	const phrases = [
		{
			english: 'Good morning',
			tagalog: 'Magandang umaga',
			waray: 'Maupay nga aga',
			category: 'Greetings'
		},
		{
			english: 'Good afternoon',
			tagalog: 'Magandang hapon',
			waray: 'Maupay nga kulop',
			category: 'Greetings'
		},
		{
			english: 'Good evening',
			tagalog: 'Magandang gabi',
			waray: 'Maupay nga gab-i',
			category: 'Greetings'
		},
		{
			english: 'Thank you very much',
			tagalog: 'Maraming salamat',
			waray: 'Damo nga salamat',
			category: 'Useful Expressions'
		},
		{
			english: 'How are you?',
			tagalog: 'Kumusta ka?',
			waray: 'Kumusta ka?',
			category: 'Greetings'
		},
		{
			english: 'I am fine, thank you',
			tagalog: 'Mabuti naman, salamat',
			waray: 'Maupay man, salamat',
			category: 'Useful Expressions'
		},
		{
			english: 'What is your name?',
			tagalog: 'Ano ang pangalan mo?',
			waray: 'Ano ang ngaran mo?',
			category: 'Greetings'
		},
		{
			english: 'How much is this?',
			tagalog: 'Magkano ito?',
			waray: 'Tagpira ini?',
			category: 'Dining & Shopping'
		},
		{
			english: 'Where is the municipal hall?',
			tagalog: 'Saan ang munisipyo?',
			waray: 'Hain an munisipyo?',
			category: 'Directions'
		},
		{
			english: 'Delicious',
			tagalog: 'Masarap',
			waray: 'Makarasa',
			category: 'Dining & Shopping'
		},
		{ english: 'Yes', tagalog: 'Oo', waray: 'Oo', category: 'Useful Expressions' },
		{ english: 'No', tagalog: 'Hindi', waray: 'Dire', category: 'Useful Expressions' },
		{
			english: 'Goodbye',
			tagalog: 'Paalam',
			waray: 'Sige una na ako / Babay',
			category: 'Greetings'
		}
	];

	const fluency = [
		{ name: 'Waray-Waray', role: 'Native language', pct: 98.5 },
		{ name: 'Filipino / Tagalog', role: 'National language', pct: 92.0 },
		{ name: 'English', role: 'Commerce and higher education', pct: 85.5 }
	];

	let search = $state('');
	let category = $state('All');
	let query = $derived(search.trim().toLowerCase());
	let found = $derived(
		phrases.filter(
			(p) =>
				(category === 'All' || p.category === category) &&
				[p.english, p.tagalog, p.waray].some((text) => text.toLowerCase().includes(query))
		)
	);

	// The page greets visitors in Waray for the time of day in Tanauan
	let greeting = $state(phrases[0]);
	onMount(() => {
		const hour = (new Date().getUTCHours() + 8) % 24;
		greeting = phrases[hour >= 4 && hour < 12 ? 0 : hour >= 12 && hour < 18 ? 1 : 2];
	});
</script>

<svelte:head>
	<title>Language & Communication | Municipality of Tanauan, Leyte</title>
	<meta
		name="description"
		content="Linguistic profile of Tanauan, Leyte. Learn about Waray-Waray, Filipino, and English usage, including an interactive language phrasebook."
	/>
</svelte:head>

<div class="bg-white text-ink">
	<Hero
		title={greeting.waray}
		lead="That's “{greeting.english.toLowerCase()}” in Waray-Waray, the language of Tanauan. Here is how the town speaks, and a phrasebook to help you join in."
		image="/images/singers.png"
	/>

	<section class="pt-12 pb-24 md:pt-16 md:pb-36">
		<div class="mx-auto max-w-6xl px-6">
			<h2 class="font-serif text-4xl font-bold md:text-6xl">Say it in Waray</h2>

			<div class="mt-10 flex flex-col gap-5">
				<label class="max-w-xl">
					<span class="font-medium">Search in English, Tagalog, or Waray</span>
					<input
						type="search"
						bind:value={search}
						placeholder="Try “thank you”"
						class="mt-2 w-full rounded-lg border border-ink/50 bg-white px-4 py-3 text-lg placeholder:text-ink/65 focus:border-lagoon focus:ring-2 focus:ring-lagoon focus:outline-none"
					/>
				</label>
				<div class="flex flex-wrap gap-2" role="group" aria-label="Phrase topics">
					{#each categories as name}
						<button
							type="button"
							onclick={() => (category = name)}
							aria-pressed={category === name}
							class="cursor-pointer rounded-lg px-4 py-2.5 font-medium transition-colors {category ===
							name
								? 'bg-lagoon text-white'
								: 'bg-mist hover:bg-[#cfe1e3]'}">{name}</button
						>
					{/each}
				</div>
			</div>

			<ul class="mt-10" aria-live="polite">
				{#each found as phrase (phrase.english)}
					<li
						class="grid gap-1 border-t border-ink/20 py-5 md:grid-cols-[3fr_2fr_2fr] md:items-baseline md:gap-8"
					>
						<span lang="war" class="text-2xl font-semibold text-lagoon md:text-3xl"
							>{phrase.waray}</span
						>
						<span class="text-lg">{phrase.english}</span>
						<span lang="tl" class="text-lg text-ink/75">{phrase.tagalog}</span>
					</li>
				{:else}
					<li class="border-t border-ink/20 py-10 text-lg">
						No phrase matches your search.
						<button
							type="button"
							onclick={() => {
								search = '';
								category = 'All';
							}}
							class="cursor-pointer font-medium text-lagoon underline underline-offset-4"
							>Show all phrases</button
						>
					</li>
				{/each}
			</ul>
		</div>
	</section>

	<section class="bg-mist py-24 md:py-36">
		<div class="mx-auto max-w-6xl px-6">
			<h2 class="font-serif text-4xl font-bold md:text-6xl">The soul of Tanauan</h2>
			<div class="mt-10 grid gap-8 text-lg leading-relaxed text-ink/80 md:grid-cols-2 md:gap-16">
				<p>
					<strong class="text-ink">Waray-Waray</strong>, specifically the Leyte-Waray dialect, is
					the native mother tongue spoken by virtually the entire population of Tanauan. It serves
					as the bedrock of everyday social interaction, commerce, folk culture, and familial bonds.
					It belongs to the Austronesian (Malayo-Polynesian) language family.
				</p>
				<p>
					Known for its expressive phonetic cadence and extensive vocabulary, Waray-Waray connects
					contemporary Tanauanons directly to their ancestral roots across Eastern Visayas. It is
					spoken in homes, primary school classrooms, and community civic assemblies.
				</p>
			</div>

			<h3 class="mt-20 text-2xl font-semibold">Who can use each language</h3>
			<dl class="mt-8 max-w-4xl space-y-8">
				{#each fluency as item}
					<div>
						<dt class="flex flex-wrap items-baseline gap-x-3 text-lg">
							<strong>{item.name}</strong>
							<span class="text-ink/75">{item.role}</span>
						</dt>
						<dd class="mt-2 flex items-center gap-4">
							<span class="flex-1">
								<span use:grow class="block h-4 rounded-r bg-chart" style="width: {item.pct}%"
								></span>
							</span>
							<span class="w-14 text-right text-lg font-semibold tabular-nums"
								>{item.pct.toFixed(1)}%</span
							>
						</dd>
					</div>
				{/each}
			</dl>
			<p class="mt-8 max-w-3xl text-ink/75">
				Estimates derived from municipal educational records and regional demographic profiles.
			</p>
		</div>
	</section>

	<section class="py-24 md:py-36">
		<div class="mx-auto grid max-w-6xl gap-16 px-6 md:grid-cols-2 md:gap-20">
			<div>
				<h2 class="font-serif text-3xl font-bold md:text-4xl">In the classroom</h2>
				<div class="mt-6 space-y-5 text-lg leading-relaxed text-ink/80">
					<p>
						In line with the Department of Education (DepEd), Tanauan elementary schools implement
						the Mother Tongue-Based Multilingual Education (MTB-MLE) curriculum.
					</p>
					<p>
						From Kindergarten through Grade 3, Waray-Waray is the primary medium of instruction, so
						young learners build solid literacy, cognitive foundations, and cultural pride before
						gradually moving to Filipino and English in the intermediate grades.
					</p>
				</div>
			</div>
			<div>
				<h2 class="font-serif text-3xl font-bold md:text-4xl">In government and media</h2>
				<div class="mt-6 space-y-5 text-lg leading-relaxed text-ink/80">
					<p>
						Local public consultations, health advisories, and disaster alerts are widely
						communicated in Waray-Waray so they are understood across all 54 barangays.
					</p>
					<p>
						Official municipal documents, ordinances, and inter-agency correspondence are kept in
						English, while regional media use bilingual broadcasts for accessible civic information.
					</p>
				</div>
			</div>
		</div>
	</section>

	<NextPage href="/Officials" title="Officials" />
</div>
