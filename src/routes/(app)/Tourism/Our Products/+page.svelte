<script>
	import { gsap } from 'gsap';
	import { ScrollTrigger } from 'gsap/ScrollTrigger';
	import Table from '$lib/tourism/products/Table.svelte';
	import Story from '$lib/tourism/products/Story.svelte';
	import { alsoMade, making, pairings, photo, products } from '$lib/tourism/products/data.js';

	let story;
	let kind = $state('All');
	let strip = $state(0);
	const kinds = ['All', ...new Set(products.map((p) => p.category))];
	const read = (p) => story.open(p);

	const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

	/** Two plates slide across the table until they touch. */
	function meet(node) {
		if (still()) return {};
		gsap.registerPlugin(ScrollTrigger);
		const tl = gsap.timeline({
			defaults: { ease: 'none' },
			scrollTrigger: { trigger: node, start: 'top 95%', end: 'top 35%', scrub: 0.5 }
		});
		tl.from(node.children[0], { xPercent: -70, rotation: -110 }, 0).from(
			node.children[1],
			{ xPercent: 70, rotation: 110 },
			0
		);
		return {
			destroy() {
				tl.scrollTrigger?.kill();
				tl.kill();
			}
		};
	}
</script>

<svelte:head>
	<title>Our Products | Tanauan, Leyte</title>
	<meta
		name="description"
		content="Binagol, moron, lechon, tablea, clay pots, bamboo, banig, dried fish, and tuba: what Tanauan, Leyte makes, and how it is made."
	/>
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Caprasimo&display=swap" />
</svelte:head>

<main class="market">
	<Table onread={read} />

	<section class="all" id="all">
		<div class="head">
			<h2>Everything on the table</h2>
			<div class="kinds" role="group" aria-label="Show">
				{#each kinds as k (k)}
					<button type="button" aria-pressed={k === kind} onclick={() => (kind = k)}>{k}</button>
				{/each}
			</div>
		</div>
		<ul class="mat">
			{#each products as p, i (p.id)}
				{@const off = kind !== 'All' && p.category !== kind}
				<li class:over={i % 2 === 0} class:off style:--panel={p.color}>
					<button type="button" onclick={() => read(p)} disabled={off}>
						<img src={photo(p.id)} alt="" loading="lazy" />
						<span class:dark={p.darkText}>{p.title}</span>
					</button>
				</li>
			{/each}
		</ul>
	</section>

	<section class="making">
		<h2>How it’s made</h2>
		<div class="strips">
			{#each making as m, i (m.title)}
				<div class="strip" class:open={i === strip}>
					<img src={photo(m.photo)} alt="" loading="lazy" />
					<h3>
						<button
							type="button"
							aria-expanded={i === strip}
							aria-controls="making-{i}"
							onclick={() => (strip = i)}>{m.title}</button
						>
					</h3>
					<div class="how" id="making-{i}" inert={i !== strip}>
						<p class="sub">{m.subtitle}</p>
						<p>{m.text}</p>
					</div>
				</div>
			{/each}
		</div>
	</section>

	<section class="pairs">
		<h2>Better together</h2>
		<ul>
			{#each pairings as p (p.title)}
				<li>
					<div class="plates" use:meet aria-hidden="true">
						<div class="plate"><img src={photo(p.first)} alt="" loading="lazy" /></div>
						{#if p.with === 'coffee'}
							<div class="plate coffee"></div>
						{:else}
							<div class="plate"><img src={photo(p.with)} alt="" loading="lazy" /></div>
						{/if}
					</div>
					<h3>{p.title}</h3>
					<p>{p.text}</p>
				</li>
			{/each}
		</ul>
	</section>

	<section class="also">
		<h2>Also made in Tanauan</h2>
		<dl>
			{#each alsoMade as [name, text] (name)}
				<div>
					<dt>{name}</dt>
					<dd>{text}</dd>
				</div>
			{/each}
		</dl>
		<p class="source">Source: Tanauan Comprehensive Land Use Plan 2025–2034.</p>
	</section>

	<figure class="quote">
		<blockquote>
			Every spoonful of warm binagol, every swirl of native tsokolate moron, and every clay pot
			fired on our riverbanks carries the soul of Tanauan’s soil and the generosity of our people.
		</blockquote>
		<figcaption>Tourism, Culture and Heritage Office, Municipality of Tanauan</figcaption>
	</figure>

	<a class="next" href="/Tourism/Pasaka Festival">
		<img src="/Tourism/pasaka/pasaka.jpg" alt="" loading="lazy" />
		<span>Next<strong>Pasaka Festival</strong></span>
	</a>
</main>
<Story bind:this={story} />

<style>
	:global(:root) {
		--sign: 'Caprasimo', 'Cooper Black', Georgia, serif;
	}
	.market {
		--ink: #2a1509;
		--gutter: clamp(1.25rem, 4vw, 4rem);
		overflow-x: clip;
		background: #fff;
		color: var(--ink);
		font-size: 1.08rem;
		line-height: 1.6;
	}
	section {
		padding: clamp(5rem, 14vh, 9rem) var(--gutter);
	}
	h2,
	h3 {
		font-family: var(--sign);
		font-weight: 400;
		line-height: 1;
	}
	h2 {
		font-size: clamp(2.6rem, 6.4vw, 6.4rem);
		text-wrap: balance;
	}

	.all {
		background: #17351f;
		color: #fff;
	}
	.head {
		display: flex;
		flex-wrap: wrap;
		align-items: end;
		justify-content: space-between;
		gap: 1.5rem 3rem;
	}
	.head h2 {
		max-width: 8em;
	}
	.kinds {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}
	.kinds button {
		padding: 0.6rem 1.1rem;
		font-weight: 700;
		background: rgb(255 255 255 / 0.14);
		transition: background 0.2s;
	}
	.kinds button:hover {
		background: rgb(255 255 255 / 0.28);
	}
	.kinds button[aria-pressed='true'] {
		background: #f0bd3b;
		color: var(--ink);
	}
	.kinds button:focus-visible {
		outline: 3px solid #fff;
		outline-offset: 2px;
	}
	/* Tiles alternate over and under each other like strips in a mat */
	.mat {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		margin-top: 3.5rem;
	}
	.mat li {
		position: relative;
		transition: opacity 0.4s;
	}
	.mat li.over {
		z-index: 1;
		margin: -0.5rem;
		box-shadow: 0 0 1.75rem rgb(0 0 0 / 0.55);
	}
	.mat li.off {
		opacity: 0.16;
	}
	.mat li:last-child {
		grid-column: 1 / -1;
	}
	.mat button {
		position: relative;
		display: block;
		width: 100%;
		height: clamp(11rem, 25vw, 24rem);
		overflow: hidden;
		text-align: left;
	}
	.mat img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform 0.7s cubic-bezier(0.2, 0.8, 0.2, 1);
	}
	.mat span {
		position: absolute;
		left: 0;
		bottom: 0;
		padding: 0.55rem 1rem 0.65rem;
		background: var(--panel);
		color: #fff;
		font-family: var(--sign);
		font-size: clamp(1.2rem, 2.1vw, 2rem);
		line-height: 1.05;
	}
	.mat span.dark {
		color: var(--ink);
	}
	.mat button:not(:disabled):hover img {
		transform: scale(1.06);
	}
	.mat button:focus-visible {
		outline: 4px solid #f0bd3b;
		outline-offset: -4px;
	}
	@media (min-width: 900px) {
		.mat {
			grid-template-columns: repeat(3, 1fr);
		}
		.mat li:last-child {
			grid-column: auto;
		}
	}

	.making {
		background: #f0bd3b;
	}
	.strips {
		display: grid;
		gap: 0.6rem;
		margin-top: 3rem;
	}
	.strip {
		position: relative;
		overflow: hidden;
		background: var(--ink);
		color: #fff;
	}
	.strip > img {
		width: 100%;
		height: 5.5rem;
		object-fit: cover;
		transition: height 0.6s cubic-bezier(0.6, 0, 0.2, 1);
	}
	.strip.open > img {
		height: 15rem;
	}
	.strip button {
		width: 100%;
		padding: 0.9rem 1.25rem;
		text-align: left;
		font-size: clamp(1.4rem, 2vw, 2rem);
		line-height: 1.1;
	}
	.strip button:focus-visible {
		outline: 3px solid #f0bd3b;
		outline-offset: -5px;
	}
	.how {
		max-height: 0;
		overflow: hidden;
		padding: 0 1.25rem;
		transition: max-height 0.6s cubic-bezier(0.6, 0, 0.2, 1);
	}
	.open .how {
		max-height: 32rem;
	}
	.how p:last-child {
		padding: 0.5rem 0 1.5rem;
	}
	.sub {
		font-weight: 700;
	}
	@media (min-width: 900px) {
		.strips {
			display: flex;
			height: 36rem;
		}
		.strip {
			flex: 1 1 0;
			min-width: 0;
			transition: flex-grow 0.7s cubic-bezier(0.6, 0, 0.2, 1);
		}
		.strip.open {
			flex-grow: 4.4;
		}
		.strip > img,
		.strip.open > img {
			position: absolute;
			inset: 0;
			height: 100%;
			transition: none;
		}
		.strip h3 {
			position: absolute;
			inset: 0;
			z-index: 1;
		}
		.strip button {
			height: 100%;
			display: flex;
			align-items: flex-end;
			padding: 1.5rem;
			background: linear-gradient(transparent 45%, rgb(28 12 4 / 0.88));
		}
		.strip.open button {
			align-items: flex-start;
			background: none;
			pointer-events: none;
			font-size: 0;
		}
		.how {
			position: absolute;
			z-index: 2;
			inset: auto 0 0;
			width: min(38rem, 60vw);
			max-height: none;
			padding: 1.75rem 2rem 0.5rem;
			background: var(--ink);
			opacity: 0;
			transform: translateY(100%);
			transition:
				transform 0.6s 0.25s cubic-bezier(0.2, 0.8, 0.2, 1),
				opacity 0.1s;
		}
		.open .how {
			max-height: none;
			opacity: 1;
			transform: none;
		}
	}

	.pairs ul {
		display: grid;
		gap: 4rem 5vw;
		margin-top: 3.5rem;
	}
	.pairs h3 {
		margin: 1.5rem 0 0.6rem;
		font-size: clamp(1.6rem, 2.5vw, 2.4rem);
	}
	.pairs p {
		max-width: 34rem;
	}
	.plates {
		display: flex;
	}
	.plate {
		flex: none;
		width: min(46%, 19rem);
		aspect-ratio: 1;
		border-radius: 50%;
		overflow: hidden;
		border: clamp(0.6rem, 1.2vw, 1.1rem) solid #fff;
		box-shadow:
			0 0 0 1px #d9cdbf,
			0 1.2rem 2.4rem rgb(42 21 9 / 0.28);
	}
	.plate + .plate {
		margin-left: -3%;
	}
	.plate img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
	.coffee {
		background: radial-gradient(circle at 42% 38%, #6b3a1c, #2a1509 58%, #1a0b04 72%);
	}
	@media (min-width: 900px) {
		.pairs ul {
			grid-template-columns: 1fr 1fr;
			row-gap: 6rem;
		}
	}

	.also {
		background: #a3451f;
		color: #fff;
	}
	.also dl {
		margin-top: 3rem;
	}
	.also dl div {
		display: grid;
		gap: 0.25rem 3rem;
		padding: 1.4rem 0;
		border-top: 2px solid rgb(255 255 255 / 0.4);
	}
	.also dt {
		font-family: var(--sign);
		font-size: clamp(1.5rem, 2.8vw, 2.6rem);
		line-height: 1.1;
	}
	.source {
		margin-top: 1rem;
		font-size: 0.98rem;
	}
	@media (min-width: 900px) {
		.also dl div {
			grid-template-columns: 1fr 1fr;
			align-items: center;
		}
	}

	.quote {
		background: #6f1230;
		color: #fff;
		padding: clamp(5rem, 16vh, 10rem) var(--gutter);
	}
	blockquote {
		max-width: 20em;
		font-family: var(--sign);
		font-size: clamp(1.7rem, 4vw, 3.8rem);
		line-height: 1.16;
		text-wrap: pretty;
	}
	figcaption {
		margin-top: 2rem;
	}

	.next {
		position: relative;
		display: flex;
		align-items: end;
		min-height: 64svh;
		padding: var(--gutter);
		overflow: hidden;
		color: #fff;
	}
	.next img {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: 50% 80%;
		transition: transform 1.2s cubic-bezier(0.2, 0.8, 0.2, 1);
	}
	.next::after {
		content: '';
		position: absolute;
		inset: 0;
		background: linear-gradient(transparent 15%, rgb(28 12 4 / 0.85));
	}
	.next:hover img {
		transform: scale(1.04);
	}
	.next span {
		position: relative;
		z-index: 1;
		font-size: 1.2rem;
	}
	.next strong {
		display: block;
		font-family: var(--sign);
		font-weight: 400;
		font-size: clamp(2.8rem, 9vw, 9rem);
		line-height: 1;
	}
	.next:focus-visible {
		outline: 4px solid #f0bd3b;
		outline-offset: -8px;
	}
	@media (prefers-reduced-motion: reduce) {
		.strip,
		.strip > img,
		.how,
		.mat img,
		.mat li,
		.next img {
			transition: none !important;
		}
	}
</style>
