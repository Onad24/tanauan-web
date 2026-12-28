<script>
	import { gsap } from 'gsap';
	import { ScrollTrigger } from 'gsap/ScrollTrigger';
	import Opening from '$lib/tourism/pasaka/Opening.svelte';
	import Parade from '$lib/tourism/pasaka/Parade.svelte';
	import Fan from '$lib/tourism/pasaka/Fan.svelte';
	import { archives, journey } from '$lib/tourism/pasaka/data.js';

	const paper = ['#16c7f2', '#ffc61a', '#ff8fc0', '#9bd42e', '#ffffff'];

	/** Flags drop onto the line and swing until they settle. */
	function hang(node) {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return {};
		gsap.registerPlugin(ScrollTrigger);
		const tween = gsap.from(node.children, {
			rotationX: -95,
			rotation: (i) => (i % 2 ? 9 : -9),
			transformOrigin: '50% 0%',
			transformPerspective: 900,
			duration: 1.9,
			stagger: 0.12,
			ease: 'elastic.out(1, 0.45)',
			scrollTrigger: { trigger: node, start: 'top 78%' }
		});
		return {
			destroy() {
				tween.scrollTrigger?.kill();
				tween.kill();
			}
		};
	}
</script>

<svelte:head>
	<title>Pasaka Festival | Tanauan, Leyte</title>
	<meta
		name="description"
		content="Every August 15, Tanauan, Leyte honors Our Lady of the Assumption with street dancing, a procession, floats, and a community feast."
	/>
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Lilita+One&display=swap" />
</svelte:head>

<!-- The boards the dancers carry: this one outline shapes every photo on the page -->
<svg width="0" height="0" style="position:absolute" aria-hidden="true">
	<clipPath id="petal" clipPathUnits="objectBoundingBox">
		<path d="M.5 0C.6 .1 1 .24 1 .6C1 .86 .8 1 .5 1C.2 1 0 .86 0 .6C0 .24 .4 .1 .5 0Z" />
	</clipPath>
</svg>

<main class="pasaka">
	<Opening />
	<Parade />

	<section class="about" id="about">
		<h2>A living heritage of faith and celebration</h2>
		<div class="columns">
			<p>
				The Pasaka Festival, derived from the Waray word for “assumption,” is an annual celebration
				that pays homage to the Assumption of Our Lady and commemorates the rich cultural heritage
				of Tanauan, Leyte.
			</p>
			<p>
				What began as a humble thanksgiving ritual has evolved into one of Eastern Visayas’ most
				spectacular cultural events, drawing thousands of visitors who come to witness the
				mesmerizing street dances, elaborate costumes, and the unwavering devotion of the
				Tanauanons.
			</p>
			<p>
				Each August, the streets come alive with the rhythmic beat of drums, the vibrant swirl of
				colorful costumes, and the infectious joy of a community united in celebration.
			</p>
		</div>
		<dl>
			<div>
				<dt>When</dt>
				<dd>Every August 15</dd>
			</div>
			<div>
				<dt>Where</dt>
				<dd>Tanauan, Leyte</dd>
			</div>
		</dl>
	</section>

	<Fan />

	<section class="journey">
		<h2>How the festival grew</h2>
		<div class="line">
			<ol use:hang>
				{#each journey as e, i (e.when)}
					<li style:background={paper[i]}>
						<p class="when">{e.when}</p>
						<h3>{e.title}</h3>
						<p>{e.text}</p>
					</li>
				{/each}
			</ol>
		</div>
	</section>

	<section class="records">
		<div>
			<h2>Past celebrations</h2>
			<p>A look back at the themes, participation, and memorable moments from past celebrations.</p>
			<p>More than 50 years of tradition, with 500+ performers.</p>
		</div>
		<table>
			<thead>
				<tr><th>Year</th><th>Theme</th><th>Took part</th><th>Remembered for</th></tr>
			</thead>
			<tbody>
				{#each archives as a (a.year)}
					<tr>
						<th scope="row">{a.year}</th>
						<td>{a.theme}</td>
						<td>{a.participants}</td>
						<td>{a.highlight}</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</section>

	<a class="next" href="/Tourism/Skimboarding">
		<span class="photo">
			<img src="/Tourism/skimboarding/Screenshot%202026-04-07%20083037.JPG" alt="" loading="lazy" />
		</span>
		<span>Next<strong>Skimboarding</strong></span>
	</a>
</main>

<style>
	.pasaka {
		--festive: 'Lilita One', 'Arial Black', sans-serif;
		--ink: #33072b;
		--gutter: clamp(1.25rem, 5vw, 5rem);
		--viewer-bg: #33072b;
		--viewer-accent: #ffc61a;
		overflow-x: clip;
		background: #fff;
		color: var(--ink);
		font-size: 1.1rem;
		line-height: 1.6;
	}
	.pasaka > section,
	.pasaka :global(.gallery) {
		padding: clamp(5rem, 14vh, 9rem) var(--gutter);
	}
	.pasaka :global(h2) {
		font-family: var(--festive);
		font-size: clamp(2.5rem, 6.4vw, 6.6rem);
		line-height: 1;
		text-wrap: balance;
	}

	.about h2 {
		max-width: 13em;
	}
	.columns {
		display: grid;
		gap: 1.5rem 3.5rem;
		margin-top: clamp(2.5rem, 7vh, 4.5rem);
	}
	dl {
		display: flex;
		flex-wrap: wrap;
		gap: 1rem 4rem;
		margin-top: 3rem;
	}
	dd {
		font-family: var(--festive);
		font-size: clamp(1.7rem, 3vw, 2.8rem);
		line-height: 1.1;
		color: #c80d63;
	}
	@media (min-width: 900px) {
		.columns {
			grid-template-columns: repeat(3, 1fr);
		}
	}

	.journey {
		background: #c80d63;
	}
	.journey h2 {
		color: #fff;
	}
	.line {
		position: relative;
		margin-top: 3rem;
	}
	.journey ol {
		display: grid;
		gap: 1rem;
	}
	.journey li {
		padding: 1.75rem 1.5rem 4.5rem;
		clip-path: polygon(0 0, 100% 0, 100% calc(100% - 3rem), 50% 100%, 0 calc(100% - 3rem));
	}
	.when {
		font-family: var(--festive);
		font-size: clamp(2.6rem, 4vw, 3.8rem);
		line-height: 1;
	}
	.journey h3 {
		margin: 0.6rem 0 0.4rem;
		font-size: 1.25rem;
		font-weight: 700;
		line-height: 1.25;
	}
	@media (min-width: 1000px) {
		/* The line the flags hang from */
		.line::before {
			content: '';
			position: absolute;
			inset: -2px calc(var(--gutter) * -1) auto;
			height: 5px;
			background: var(--ink);
		}
		.journey ol {
			grid-template-columns: repeat(5, 1fr);
			align-items: start;
			gap: 0.9rem;
		}
		.journey li {
			font-size: 1.02rem;
			min-height: 25rem;
		}
		.journey li:nth-child(even) {
			min-height: 29rem;
		}
	}

	.records {
		display: grid;
		gap: 3rem 5vw;
	}
	.records h2 {
		font-size: clamp(2.2rem, 4.4vw, 4.2rem);
		margin-bottom: 1.25rem;
	}
	.records p {
		max-width: 26rem;
		margin-top: 0.75rem;
	}
	table {
		width: 100%;
		border-collapse: collapse;
		text-align: left;
		font-size: 1rem;
	}
	th,
	td {
		padding: 0.85rem 1rem 0.85rem 0;
		vertical-align: top;
		border-bottom: 1px solid rgb(51 7 43 / 0.25);
	}
	thead th {
		border-bottom: 3px solid var(--ink);
	}
	@media (min-width: 1000px) {
		.records {
			grid-template-columns: 1fr 1.7fr;
		}
	}
	@media (max-width: 600px) {
		thead {
			position: absolute;
			clip-path: inset(50%);
		}
		tr {
			display: block;
			padding: 0.9rem 0;
			border-bottom: 1px solid rgb(51 7 43 / 0.25);
		}
		tbody th,
		td {
			display: block;
			padding: 0;
			border: 0;
		}
	}

	.next {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 1.5rem 5vw;
		padding: clamp(3rem, 9vh, 6rem) var(--gutter);
		background: #16c7f2;
		font-size: 1.2rem;
	}
	.next .photo {
		width: clamp(9rem, 20vw, 19rem);
		aspect-ratio: 0.72;
		background: #fff;
		padding: 0.6rem;
		clip-path: url(#petal);
		transition: transform 0.5s cubic-bezier(0.2, 0.9, 0.2, 1);
	}
	.next:hover .photo {
		transform: rotate(-5deg) translateY(-4%);
	}
	.next img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: 58% 50%;
		clip-path: url(#petal);
	}
	.next strong {
		display: block;
		font-family: var(--festive);
		font-weight: 400;
		font-size: clamp(2.6rem, 9vw, 9rem);
		line-height: 1;
	}
	.next:focus-visible {
		outline: 4px solid var(--ink);
		outline-offset: -8px;
	}
	@media (prefers-reduced-motion: reduce) {
		.next .photo {
			transition: none;
		}
	}
</style>
