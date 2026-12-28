<script>
	import { onMount } from 'svelte';
	import { slide } from 'svelte/transition';
	import { readAlong } from '$lib/municipality/motion.js';
	import Ride from '$lib/tourism/skimboarding/Ride.svelte';
	import Tide from '$lib/tourism/skimboarding/Tide.svelte';
	import Spots from '$lib/tourism/skimboarding/Spots.svelte';
	import Moves from '$lib/tourism/skimboarding/Moves.svelte';
	import Gallery from '$lib/tourism/skimboarding/Gallery.svelte';
	import { stretch } from '$lib/tourism/skimboarding/motion.js';
	import {
		accommodations,
		community,
		directions,
		essentials,
		faqs,
		timeline
	} from '$lib/tourism/skimboarding/data.js';

	const statement =
		'Skimboarding is a variation of surfing. Unlike surfing, which depends on big waves, it can be done for as long as there are waves. Riders skim the surface on the shore break, when the wave crashes and recedes to the sea. That is where the sport gets its name.';

	const [, whyTanauan, , whatToBring] = essentials;

	const conditions = [
		['Waves', 'Year-round'],
		['Water', '26-30°C'],
		['Beach spots', '15+'],
		['Riders', '500+']
	];

	const seasons = [
		{
			months: 'March to June',
			name: 'Prime season',
			text: 'The main skimboarding season in Tanauan.'
		},
		{
			months: 'July to October',
			name: 'Bigger swells',
			text: 'The Habagat, or southwest monsoon, brings larger swells for advanced riders.'
		},
		{
			months: 'November to February',
			name: 'Good for learning',
			text: 'Moderate conditions that are perfect for a first lesson.'
		}
	];

	// Wave height through the year, January to December. A drawing, not measured data.
	const heights = [15, 15, 22, 25, 25, 23, 36, 45, 45, 38, 18, 15];
	/** Rolling swell with peaked crests, like real water: points circle as the wave passes. */
	function swell(shift, base, size) {
		const height = (x) => {
			const m = Math.min(11, Math.max(0, x / 100 - 0.5));
			const i = Math.floor(m);
			return heights[i] + ((heights[i + 1] ?? heights[i]) - heights[i]) * (m - i);
		};
		let d = 'M-60 200';
		for (let x = -60; x <= 1260; x += 4) {
			const turn = (x + shift) * 0.0628;
			const a = height(x) * size;
			d += `L${(x - a * 0.36 * Math.sin(turn) + a * 0.16 * Math.cos(turn)).toFixed(1)} ${(base - a * Math.cos(turn)).toFixed(1)}`;
		}
		return d + 'L1260 200Z';
	}

	const routes = [
		{
			from: 'From Manila',
			ways: [
				['Fastest', directions.fromManila.fastest],
				['Budget', directions.fromManila.budget]
			]
		},
		{
			from: 'From Cebu',
			ways: [
				['Fastest', directions.fromCebu.fastest],
				['Scenic', directions.fromCebu.scenic]
			]
		}
	];

	let year = $state(0);
	let entries = $state([]);
	let openFaq = $state(-1);

	onMount(() => {
		const watch = new IntersectionObserver(
			(seen) => {
				for (const e of seen) if (e.isIntersecting) year = entries.indexOf(e.target);
			},
			{ rootMargin: '-45% 0px -50% 0px' }
		);
		entries.forEach((el) => watch.observe(el));
		return () => watch.disconnect();
	});
</script>

<svelte:head>
	<title>Skimboarding in Tanauan | Leyte, Philippines</title>
	<meta
		name="description"
		content="Skimboard in Tanauan, Leyte, the Skimboarding Capital of the Philippines. Find the beaches, the best months, the basic moves, and how to get there."
	/>
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link
		rel="stylesheet"
		href="https://fonts.googleapis.com/css2?family=Anybody:ital,wdth,wght@1,50..150,500..900&display=swap"
	/>
</svelte:head>

<main class="skim">
	<Ride />

	<section class="about" id="discover">
		<h2 class="statement" use:readAlong>
			{#each statement.split(' ') as word, i (i)}<span class="word">{word}</span>{' '}{/each}
		</h2>
		<div class="about-row">
			<div class="why">
				<h3 class="slant">Why Tanauan?</h3>
				<p>{whyTanauan.content}</p>
			</div>
			<dl>
				{#each conditions as [label, value] (label)}
					<div>
						<dt>{label}</dt>
						<dd>{value}</dd>
					</div>
				{/each}
			</dl>
		</div>
	</section>
	<Tide above="#5a514d" below="#f3fbfa" />

	<section class="when">
		<h2 class="slant title" use:stretch>When to ride</h2>
		<svg class="year" viewBox="0 0 1200 200" preserveAspectRatio="none" aria-hidden="true">
			<path d={swell(46, 88, 0.8)} fill="#a9e4e0" />
			<path d={swell(20, 108, 0.95)} fill="#35c4be" />
			<path d={swell(74, 140, 0.8)} fill="#0b5c63" />
		</svg>
		<div class="months" aria-hidden="true">
			{#each ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] as m (m)}
				<span>{m}</span>
			{/each}
		</div>
		<div class="seasons">
			{#each seasons as s (s.name)}
				<div>
					<h3 class="slant">{s.name}</h3>
					<p class="when-months">{s.months}</p>
					<p>{s.text}</p>
				</div>
			{/each}
		</div>
		<div class="yearly">
			<div>
				<h3 class="slant">Yearly events</h3>
				<p>
					Tanauan holds skimboarding events twice a year. The bay has kiosks, cottages, and places
					to stay, with facilities for boating and swimming.
				</p>
				<p class="source">Source: Tanauan Comprehensive Land Use Plan 2025–2034.</p>
			</div>
			<ul class="slant">
				<li>Easter Sunday</li>
				<li>Last week of December</li>
			</ul>
		</div>
	</section>

	<Spots />
	<Moves />
	<Gallery />

	<section class="history">
		<h2 class="slant title" use:stretch>How it started</h2>
		<div class="history-body">
			<p class="big-year slant" aria-hidden="true">
				{#key year}<span>{timeline[year].year}</span>{/key}
			</p>
			<ol>
				{#each timeline as event, i (event.year)}
					<li bind:this={entries[i]} class:on={i === year}>
						<img src={event.img} alt="" loading="lazy" />
						<p class="small-year">{event.year}</p>
						<h3>{event.title}</h3>
						<p>{event.description}</p>
					</li>
				{/each}
			</ol>
		</div>
	</section>

	<section class="family">
		<img
			src="/Tourism/skimboarding/skimboarding%20archive/download%20(4).jpg"
			alt="Tanauan Skimboarding poster with the Skimboarding Capital of the Philippines logo"
			loading="lazy"
		/>
		<div>
			<h2 class="slant title" use:stretch={'95%'}>Join the family</h2>
			<p>{community.description}</p>
			<dl>
				<div>
					<dt>Weekly meetups</dt>
					<dd>{community.meetups}</dd>
				</div>
				<div>
					<dt>Connect with us</dt>
					<dd>{community.contact}</dd>
				</div>
				<div>
					<dt>The community</dt>
					<dd>
						{community.totalRiders}+ active riders, {community.activeCoaches} local coaches, and
						{community.annualEvents}+ events a year.
					</dd>
				</div>
			</dl>
		</div>
	</section>

	<section class="visit" id="visit">
		<h2 class="slant title" use:stretch>Plan your visit</h2>
		<div class="routes">
			{#each routes as r (r.from)}
				<div>
					<h3 class="slant">{r.from}</h3>
					{#each r.ways as [name, stops] (name)}
						<h4>{name}</h4>
						<ol>
							{#each stops as stop (stop)}<li>{stop}</li>{/each}
						</ol>
					{/each}
				</div>
			{/each}
			<div>
				<h3 class="slant">Getting around</h3>
				<p>{directions.localTransport}</p>
				<h4>{whatToBring.title}</h4>
				<p>{whatToBring.content}</p>
			</div>
		</div>
		<h3 class="slant stay-title">Where to stay</h3>
		<ul class="stay">
			{#each accommodations as a (a.name)}
				<li>
					<span class="stay-name">{a.name}</span>
					<span>{a.type}. {a.note}</span>
					<span class="price">{a.price}</span>
				</li>
			{/each}
		</ul>
	</section>

	<section class="faq">
		<h2 class="slant title" use:stretch={'90%'}>Common questions</h2>
		<div>
			{#each faqs as faq, i (faq.q)}
				<div class="q">
					<h3>
						<button
							type="button"
							aria-expanded={openFaq === i}
							onclick={() => (openFaq = openFaq === i ? -1 : i)}
							><span>{faq.q}</span><i aria-hidden="true"></i></button
						>
					</h3>
					{#if openFaq === i}
						<p transition:slide={{ duration: 300 }}>{faq.a}</p>
					{/if}
				</div>
			{/each}
		</div>
	</section>

	<a class="next" href="/Tourism/Tourist-Spots">
		<img src="/Tourism/beach/home_footer.jpg" alt="" loading="lazy" />
		<span>Next<strong class="slant">Tourist spots</strong></span>
	</a>
</main>

<style>
	.skim {
		--ink: #07393f;
		--sea: #0b5c63;
		--shallow: #35c4be;
		--foam: #f3fbfa;
		--sand: #5a514d;
		--gutter: clamp(1.25rem, 4vw, 4rem);
		overflow-x: clip;
		background: var(--foam);
		color: var(--ink);
		font-size: 1.08rem;
		line-height: 1.65;
	}
	/* The page's voice: heavy, slanted, and able to stretch through --w */
	.skim :global(.slant) {
		font-family: 'Anybody', 'Arial Black', sans-serif;
		font-style: italic;
		font-weight: 850;
		font-stretch: var(--w, 100%);
		letter-spacing: 0;
	}
	section {
		padding: clamp(5rem, 14vh, 9rem) var(--gutter);
	}
	.title {
		font-size: min(9.5vw, 8.5rem);
		line-height: 1;
		white-space: nowrap;
	}
	h3.slant {
		--w: 85%;
		font-size: clamp(1.5rem, 2.3vw, 2.1rem);
		line-height: 1.1;
		margin-bottom: 0.6rem;
	}

	.about {
		position: relative;
		background: var(--sand);
		color: #fff;
		padding-bottom: 2rem;
	}
	.statement {
		max-width: 24em;
		font-size: clamp(1.6rem, 3.5vw, 3.3rem);
		line-height: 1.25;
		font-weight: 600;
		letter-spacing: -0.015em;
		text-wrap: pretty;
	}
	.about-row {
		display: grid;
		gap: 3rem clamp(3rem, 8vw, 9rem);
		margin-top: clamp(3rem, 9vh, 6rem);
	}
	@media (min-width: 900px) {
		.about-row {
			grid-template-columns: 1.3fr 1fr;
		}
	}
	.why p {
		max-width: 38rem;
	}
	.about dl {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 1.25rem 2rem;
		align-content: start;
	}
	.about dt {
		color: rgb(255 255 255 / 0.82);
	}
	.about dd {
		font-weight: 700;
		font-size: 1.25rem;
	}

	.when {
		padding-top: 0;
	}
	.year {
		display: block;
		width: calc(100% + var(--gutter) * 2);
		margin: 1rem calc(var(--gutter) * -1) 0;
		height: clamp(9rem, 26vw, 24rem);
	}
	.months {
		display: grid;
		grid-template-columns: repeat(12, 1fr);
		margin: 0 calc(var(--gutter) * -1);
		background: var(--sea);
		color: #fff;
		text-align: center;
		font-weight: 600;
		font-size: clamp(0.7rem, 1.2vw, 1.05rem);
		padding: 0.6rem 0 0.9rem;
	}
	.seasons {
		display: grid;
		gap: 2.5rem 4rem;
		margin-top: 3rem;
	}
	.when-months {
		font-weight: 700;
	}
	.yearly {
		display: grid;
		gap: 2rem 4rem;
		margin-top: clamp(4rem, 11vh, 7rem);
		align-items: center;
	}
	.yearly p {
		max-width: 34rem;
	}
	.source {
		font-size: 0.95rem;
		margin-top: 0.75rem;
	}
	.yearly ul {
		--w: 75%;
		font-size: clamp(1.9rem, 4.6vw, 4.2rem);
		line-height: 1.12;
		color: #c4262d;
	}
	@media (min-width: 900px) {
		.seasons {
			grid-template-columns: repeat(3, 1fr);
		}
		.yearly {
			grid-template-columns: 1fr 1.6fr;
		}
	}

	.history {
		background: var(--ink);
		color: #fff;
	}
	.history-body {
		display: grid;
		gap: 3rem 5vw;
		margin-top: clamp(3rem, 9vh, 6rem);
	}
	.big-year {
		display: none;
	}
	.history ol {
		display: grid;
		gap: clamp(4rem, 14vh, 9rem);
	}
	.history li img {
		width: 100%;
		height: clamp(15rem, 48svh, 30rem);
		object-fit: cover;
		margin-bottom: 1.5rem;
	}
	.history li p {
		max-width: 38rem;
	}
	.small-year {
		color: #ffc93c;
		font-weight: 700;
	}
	.history h3 {
		font-size: 1.7rem;
		font-weight: 700;
		line-height: 1.2;
		margin-bottom: 0.5rem;
	}
	@media (min-width: 900px) {
		.history-body {
			grid-template-columns: 1.05fr 1fr;
		}
		.big-year {
			display: block;
			position: sticky;
			top: 34vh;
			align-self: start;
			overflow: hidden;
			padding-left: 0.08em;
			margin-left: -0.08em;
			font-size: 18vw;
			line-height: 1;
			color: #ffc93c;
			--w: 72%;
		}
		.big-year span {
			display: block;
			animation: surge 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
		}
		.history li {
			transition: opacity 0.4s;
			opacity: 0.45;
		}
		.history li.on {
			opacity: 1;
		}
	}
	@keyframes surge {
		from {
			font-stretch: 50%;
			transform: translateX(-12%);
			opacity: 0;
		}
	}

	.family {
		display: grid;
		gap: 3rem clamp(3rem, 7vw, 8rem);
		align-items: center;
		background: #fff;
	}
	.family img {
		width: min(100%, 38rem);
	}
	.family .title {
		font-size: min(9.5vw, 5.4rem);
		margin-bottom: 1.5rem;
	}
	.family p {
		max-width: 38rem;
	}
	.family dl {
		display: grid;
		gap: 1.25rem;
		margin-top: 2rem;
		max-width: 38rem;
	}
	dt {
		font-weight: 700;
	}
	.about dt {
		font-weight: 400;
	}
	@media (min-width: 900px) {
		.family {
			grid-template-columns: 1fr 1.15fr;
		}
	}

	.visit {
		scroll-margin-top: 0;
		background: var(--shallow);
	}
	.routes {
		display: grid;
		gap: 3rem 4rem;
		margin-top: 3.5rem;
	}
	.routes h4 {
		font-weight: 700;
		margin: 1.25rem 0 0.4rem;
	}
	/* Stops joined by a line, top to bottom in travel order */
	.routes ol li {
		position: relative;
		padding: 0 0 0.9rem 1.6rem;
	}
	.routes ol li::before {
		content: '';
		position: absolute;
		left: 0;
		top: 0.5em;
		width: 0.75rem;
		height: 0.75rem;
		border-radius: 50%;
		background: var(--ink);
	}
	.routes ol li:not(:last-child)::after {
		content: '';
		position: absolute;
		left: 0.31rem;
		top: 1em;
		bottom: -0.6em;
		width: 2px;
		background: var(--ink);
	}
	.stay-title {
		margin-top: 4rem;
	}
	.stay li {
		display: grid;
		gap: 0 2rem;
		padding: 1.1rem 0;
		border-top: 2px solid var(--ink);
	}
	.stay li:last-child {
		border-bottom: 2px solid var(--ink);
	}
	.stay-name {
		font-weight: 700;
		font-size: 1.25rem;
	}
	@media (min-width: 900px) {
		.routes {
			grid-template-columns: repeat(3, 1fr);
		}
		.stay li {
			grid-template-columns: 1fr 1.4fr auto;
			align-items: baseline;
		}
	}

	.faq {
		display: grid;
		gap: 3rem;
	}
	.faq .title {
		font-size: min(9vw, 6rem);
	}
	.faq > div {
		max-width: 60rem;
	}
	.q {
		border-top: 2px solid var(--ink);
	}
	.q button {
		width: 100%;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1.5rem;
		padding: 1.2rem 0;
		text-align: left;
		font-size: 1.2rem;
		font-weight: 700;
		line-height: 1.35;
	}
	.q button:focus-visible {
		outline: 3px solid var(--sea);
		outline-offset: 3px;
	}
	.q i {
		flex: none;
		width: 1.1rem;
		height: 1.1rem;
		background:
			linear-gradient(currentColor, currentColor) center / 100% 3px no-repeat,
			linear-gradient(currentColor, currentColor) center / 3px 100% no-repeat;
		transition: transform 0.3s;
	}
	.q button[aria-expanded='true'] i {
		transform: rotate(45deg);
	}
	.q p {
		max-width: 46rem;
		padding-bottom: 1.5rem;
	}

	.next {
		position: relative;
		display: flex;
		align-items: end;
		min-height: 70svh;
		padding: var(--gutter);
		overflow: hidden;
		color: #fff;
		background: var(--sea);
	}
	.next img {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform 1.2s cubic-bezier(0.2, 0.8, 0.2, 1);
	}
	.next::after {
		content: '';
		position: absolute;
		inset: 0;
		background: linear-gradient(transparent 20%, rgb(3 45 52 / 0.8));
	}
	.next span {
		position: relative;
		z-index: 1;
		font-size: 1.2rem;
	}
	.next strong {
		--w: 75%;
		display: block;
		font-size: min(10.5vw, 8.5rem);
		line-height: 1;
		transition: font-stretch 0.7s cubic-bezier(0.2, 0.8, 0.2, 1);
	}
	.next:hover strong,
	.next:focus-visible strong {
		--w: 105%;
	}
	.next:hover img {
		transform: scale(1.04);
	}
	.next:focus-visible {
		outline: 4px solid #ffc93c;
		outline-offset: -8px;
	}
	@media (prefers-reduced-motion: reduce) {
		.big-year span {
			animation: none;
		}
		.next img,
		.next strong,
		.q i {
			transition: none;
		}
	}
</style>
