<script>
	import Hero from '$lib/municipality/Hero.svelte';
	import NextPage from '$lib/municipality/NextPage.svelte';

	// From the Comprehensive Land Use Plan, chapter 1
	const work = [
		{
			title: 'Community projects',
			text: 'Supports community-driven development, including projects backed by the Asian Development Bank.'
		},
		{ title: 'Senior citizens', text: 'Supports efforts for the welfare of older residents.' },
		{
			title: 'Free computer training',
			text: 'Asked for donated computers and printers for the community e-Center, which offers free ICT programs.'
		}
	];

	const mayors = [
		{ name: 'Benito Saavedra', term: 'Appointed after Liberation' },
		{ name: 'Rufo Cumpio', term: '1945' },
		{ name: 'Dionisio Boco', term: '1946, and later the first elected mayor after Liberation' },
		{
			name: 'Pelagio O. Tecson',
			term: '1946 to 1947, and again from the Martial Law period to the EDSA Revolution'
		},
		{ name: 'Felix Cortez', term: 'Appointed officer in charge on February 25, 1986' },
		{ name: 'Charles R. Avila', term: 'Elected on February 1, 1988' },
		{ name: 'Rodolfo L. Cinco', term: 'Succeeded Mayor Avila, who joined a national office in 1991' },
		{ name: 'Roque A. Tiu', term: '1992 to 1998, and three more terms from 2001' },
		{ name: 'Mark Roa Gimenez', term: '1998 to 2001' },
		{ name: 'Agapito P. Pagayanan, Jr.', term: 'Succeeded Mayor Tiu' },
		{ name: 'Pelagio Tecson, Jr.', term: '2013 to 2022' },
		{ name: 'Ma. Gina E. Merilo', term: '2022 to present' }
	];
</script>

<svelte:head>
	<title>Mayor’s Corner | Municipality of Tanauan, Leyte</title>
	<meta
		name="description"
		content="Meet Mayor Ma. Gina E. Merilo of Tanauan, Leyte, find the Mayor’s Office, and see who has led the town since Liberation."
	/>
</svelte:head>

<div class="bg-white text-ink">
	<Hero
		title="Hon. Ma. Gina E. Merilo"
		lead="Municipal Mayor of Tanauan since 2022."
		image="/Tourism/municipyo/municipyo-2.jpg"
	>
		{#snippet aside()}
			<img
				src="/Elected Officials/1.webp"
				alt="Mayor Ma. Gina E. Merilo in front of the municipal seal"
				class="w-64 rounded-lg md:w-80"
			/>
		{/snippet}
	</Hero>

	<section class="pt-12 pb-24 md:pt-16 md:pb-36">
		<div class="mx-auto max-w-6xl px-6">
			<h2 class="font-serif text-4xl font-bold md:text-6xl">Serving Tanauan</h2>
			<p class="mt-8 max-w-3xl text-lg leading-relaxed text-ink/80 md:text-xl">
				Tanauan elected Gina Merilo as mayor in May 2022. Before that, the mayor served as a
				provincial board member for the first district of Leyte.
			</p>
			<dl class="mt-14 grid gap-12 md:grid-cols-3">
				{#each work as item}
					<div class="border-t border-ink/20 pt-6">
						<dt class="text-2xl font-semibold text-lagoon">{item.title}</dt>
						<dd class="mt-3 text-lg leading-relaxed text-ink/80">{item.text}</dd>
					</div>
				{/each}
			</dl>
		</div>
	</section>

	<section class="bg-lagoon py-24 text-white md:py-32">
		<div class="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-2 md:gap-20">
			<div>
				<h2 class="font-serif text-4xl font-bold md:text-5xl">Visit the Mayor’s Office</h2>
				<a
					href="/Departments/Mayors-Office"
					class="mt-8 inline-block rounded-full bg-gold px-6 py-3 font-semibold text-ink transition-colors hover:bg-white focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-white"
					>See the office’s services</a
				>
			</div>
			<dl class="space-y-8 text-lg">
				<div>
					<dt class="font-semibold text-gold">Where</dt>
					<dd class="mt-1 leading-relaxed">
						2nd floor, Tanauan Municipal Hall, Real Street, Tanauan, Leyte
					</dd>
				</div>
				<div>
					<dt class="font-semibold text-gold">When</dt>
					<dd class="mt-1 leading-relaxed">Monday to Friday, 8:00 AM to 5:00 PM</dd>
				</div>
			</dl>
		</div>
	</section>

	<section class="py-24 md:py-36">
		<div class="mx-auto max-w-6xl px-6">
			<h2 class="font-serif text-4xl font-bold md:text-6xl">Mayors since Liberation</h2>
			<ol class="mt-14">
				{#each mayors as item}
					<li class="grid gap-1 border-t border-ink/20 py-6 md:grid-cols-2 md:gap-12">
						<p class="text-xl font-semibold md:text-2xl">{item.name}</p>
						<p class="text-lg leading-relaxed text-ink/80">{item.term}</p>
					</li>
				{/each}
			</ol>
			<p class="mt-10 text-ink/75">
				Source: Tanauan Comprehensive Land Use Plan 2025–2034.
			</p>
		</div>
	</section>

	<NextPage href="/Barangays" title="Barangays" />
</div>
