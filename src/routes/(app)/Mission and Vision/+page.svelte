<script>
	import Hero from '$lib/municipality/Hero.svelte';
	import NextPage from '$lib/municipality/NextPage.svelte';
	import { readAlong } from '$lib/municipality/motion.js';

	const vision =
		'Tanauan by 2032, a 1st class municipality which is a premier tourism destination, education hub, and an investment haven in the province of Leyte — inhabited by a healthy and empowered citizenry living in peaceful and resilient communities; with a competitive, diversified, dynamic, and inclusive economy; a disaster-proof, quality, and adequate social support and infrastructure system; and an ecologically balanced, sustainable, and aesthetic environment — under an effective and efficient participatory and people-centered leadership with a strong political will.';

	const values = [
		{
			name: 'Integrity',
			text: 'Honest, ethical, and transparent governance with absolute fiscal accountability.'
		},
		{
			name: 'Excellence',
			text: 'Striving relentlessly for the highest quality in public delivery and citizen satisfaction.'
		},
		{
			name: 'Accountability',
			text: 'Answerable, reliable public stewardship dedicated to the welfare of all constituents.'
		},
		{
			name: 'Teamwork',
			text: 'Uniting departments, communities, and sectoral partners for synchronized progress.'
		},
		{
			name: 'Service',
			text: 'Empathetic, responsive, and people-centered care that prioritizes every citizen.'
		},
		{
			name: 'Resilience',
			text: 'Disaster-ready, proactive systems protecting lives, livelihoods, and our environment.'
		}
	];

	const policy = [
		{
			name: 'Competent leadership',
			text: 'Qualified, visionary public servants dedicated to proactive governance, policy consistency, and merit-based administrative performance.'
		},
		{
			name: 'Continuous improvement',
			text: 'Regularly modernizing municipal systems, streamlining citizen transactions, and adopting data-driven solutions for superior service delivery.'
		},
		{
			name: 'Citizen satisfaction',
			text: 'Actively listening to constituents, removing bureaucratic hurdles, and ensuring every Tanauanon experiences prompt and courteous service.'
		},
		{
			name: 'Sustainable development',
			text: 'Balancing rapid infrastructure and economic growth with environmental preservation, climate-resilient engineering, and ecological balance.'
		}
	];
</script>

<svelte:head>
	<title>Vision & Mission | Municipality of Tanauan, Leyte</title>
	<meta
		name="description"
		content="The official Vision, Mission, Core Values, and Quality Policy of the Municipal Government of Tanauan, Leyte, Philippines."
	/>
</svelte:head>

<div class="bg-white text-ink">
	<Hero
		title="Vision and mission"
		lead="The strategic compass guiding our governance, sustainable economic growth, and people-centered public service toward a resilient and thriving future."
		image="/Tourism/municipyo/municipyo-1.jpg"
		position="center 40%"
		into="deep"
	/>

	<section class="bg-ink pt-20 pb-28 text-white md:pt-28 md:pb-44">
		<div class="mx-auto max-w-6xl px-6">
			<h2 class="font-serif text-4xl font-bold text-gold md:text-6xl">Our vision</h2>
			<p
				class="mt-10 max-w-5xl text-2xl leading-relaxed font-medium md:mt-14 md:text-[2.6rem] md:leading-[1.35]"
				use:readAlong
			>
				{#each vision.split(' ') as word}<span class="word">{word}</span>{' '}{/each}
			</p>
		</div>
	</section>

	<section class="py-24 md:py-36">
		<div class="mx-auto grid max-w-6xl gap-8 px-6 md:grid-cols-[2fr_3fr] md:gap-20">
			<h2 class="font-serif text-4xl font-bold md:text-6xl">Our mission</h2>
			<p class="text-xl leading-relaxed md:text-2xl md:leading-relaxed">
				The Municipal Government of Tanauan shall take the lead in the integration and
				implementation of programs, projects, and activities; promote strong multi-sectoral level
				partnerships; and mobilize resources through a strong political will and unity of purpose.
			</p>
		</div>
	</section>

	<section class="bg-mist py-24 md:py-36">
		<div class="mx-auto max-w-6xl px-6">
			<h2 class="font-serif text-4xl font-bold md:text-6xl">Our core values</h2>
			<dl class="mt-14 grid gap-x-16 md:grid-cols-2">
				{#each values as value}
					<div class="border-t border-ink/20 py-8 md:py-10">
						<dt class="font-serif text-3xl font-bold text-lagoon md:text-4xl">{value.name}</dt>
						<dd class="mt-3 max-w-md text-lg leading-relaxed text-ink/80">{value.text}</dd>
					</div>
				{/each}
			</dl>
		</div>
	</section>

	<section class="py-24 md:py-36">
		<div class="mx-auto grid max-w-6xl gap-14 px-6 md:grid-cols-[2fr_3fr] md:gap-20">
			<div>
				<h2 class="font-serif text-4xl font-bold md:sticky md:top-32 md:text-6xl">
					Quality policy
				</h2>
			</div>
			<div class="space-y-12">
				{#each policy as item}
					<div>
						<h3 class="text-2xl font-semibold">{item.name}</h3>
						<p class="mt-3 text-lg leading-relaxed text-ink/80">{item.text}</p>
					</div>
				{/each}
			</div>
		</div>
	</section>

	<NextPage href="/History" title="History" />
</div>
