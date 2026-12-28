<script>
	/** Pinned flight: along the coast, over the town to the plaza, into the night, and out to sea. */
	import { onMount } from 'svelte';
	import { gsap } from 'gsap';
	import { ScrollTrigger } from 'gsap/ScrollTrigger';
	import Sky from './Sky.svelte';
	import { photo } from './data.js';

	let { onplace } = $props();

	let section;
	let stage;
	let sky = $state();
	let flat = $state(false);

	const stops = [
		{
			photo: 'shore',
			alt: 'The river mouth and shoreline of Tanauan from the air',
			place: 'tanauan-shoreline',
			title: 'Tanauan Shoreline & Beaches',
			text: 'Where the calm waters of the Leyte Gulf meet powdery golden sands and rustling coconut palms.'
		},
		{
			photo: 'church',
			alt: 'The parish church behind the plaza, from the air',
			place: 'parish-church',
			title: 'Our Lady of the Assumption Parish Church',
			text: 'Completed in 1704, during the Spanish colonial era. It is the sacred heart of the annual Pasaka Festival feast day.'
		},
		{
			photo: 'plaza',
			alt: 'The green lawn, stage, and flags of the public plaza from the air',
			place: 'tanauan-public-plaza',
			title: 'Tanauan Public Plaza & Freedom Park',
			text: 'This beloved civic green is where generations of Tanauanons connect.'
		},
		{
			photo: 'sign',
			alt: 'The colorful I Love Tanauan letters at dusk, with the parish church behind them',
			place: 'i-love-tanauan-marker',
			title: 'I Love Tanauan Landmark',
			text: 'No journey to Tanauan is complete without a keepsake photograph at these letters.'
		},
		{
			photo: 'night',
			alt: 'The plaza and church lit up at night, with a tall Christmas tree',
			place: 'tanauan-public-plaza',
			title: 'Christmas at the plaza',
			text: 'After dark, the church, the tree, and the walkway light up the center of town.'
		}
	];

	// How long the camera stays over each photo, and how long it takes to reach the next one
	const legs = [
		{ stay: 0.45, go: 1.3 },
		{ stay: 1.1, go: 1.2, stop: 0 },
		{ stay: 0.1, go: 0.9 },
		{ stay: 0, go: 0.9 },
		{ stay: 1.1, go: 1.1, stop: 1 },
		{ stay: 1.1, go: 1.1, stop: 2 },
		{ stay: 0.3, go: 1.5 },
		{ stay: 1, go: 1.4, stop: 3 },
		{ stay: 0.15, go: 0.9 },
		{ stay: 1, go: 1.2, stop: 4 },
		{ stay: 0.9 }
	];

	const HALF = 0.52;
	const MENU = 74;

	onMount(() => {
		gsap.registerPlugin(ScrollTrigger);
		const media = gsap.matchMedia();
		media.add(
			'(prefers-reduced-motion: no-preference)',
			() => {
				if (flat) return;
				// A phone gives the words half the screen, then the photo takes all of it between stops
				const half = window.innerWidth < 900 ? HALF : 1;
				const now = { s: 0, zoom: 1, turn: 0, share: half, top: 0 };
				sky?.set(now);
				const words = [...stage.querySelectorAll('.stop')];
				const tl = gsap.timeline({
					defaults: { ease: 'none' },
					onUpdate: () => sky?.set(now),
					scrollTrigger: { trigger: section, start: 'top top', end: 'bottom bottom', scrub: 0.6 }
				});
				tl.to('.hello', { autoAlpha: 0, y: -50, duration: 0.35 }, 0.2);
				// From here on the phone's menu bar is solid, so keep the photo below it
				if (half < 1) tl.to(now, { top: MENU, duration: 0.15 }, 0.02);
				let t = 0;
				legs.forEach(({ stay, go, stop }, i) => {
					// Never quite still: keep drifting forward while the words are up
					if (stay)
						tl.to(
							now,
							{ zoom: 1 + stay * (half < 1 ? 0.015 : 0.06), duration: stay, ease: 'sine.inOut' },
							t
						);
					if (stop !== undefined) {
						tl.fromTo(
							words[stop],
							{ autoAlpha: 0, y: 40 },
							{ autoAlpha: 1, y: 0, duration: 0.25 },
							t - 0.15
						).to(words[stop], { autoAlpha: 0, y: -40, duration: 0.22 }, t + stay - 0.12);
					}
					const hasWords = (k) => k === 0 || k === legs.length - 1 || legs[k].stop !== undefined;
					t += stay;
					if (!go) return;
					const through = legs[i + 1].stay === 0 || stay === 0;
					tl.to(now, { s: i + 1, duration: go, ease: through ? 'none' : 'sine.inOut' }, t);
					// Bank into the move, then level out
					const tilt = (i % 2 ? -1 : 1) * 0.035;
					tl.to(now, { turn: tilt, zoom: 1.09, duration: go / 2, ease: 'sine.inOut' }, t);
					tl.to(now, { turn: 0, zoom: 1, duration: go / 2, ease: 'sine.inOut' }, t + go / 2);
					if (half < 1) {
						if (hasWords(i)) tl.to(now, { share: 1, duration: 0.4, ease: 'sine.inOut' }, t + 0.05);
						if (hasWords(i + 1))
							tl.to(now, { share: half, duration: 0.4, ease: 'sine.inOut' }, t + go - 0.5);
					}
					t += go;
				});
				tl.fromTo(
					'.landing',
					{ autoAlpha: 0, y: 40 },
					{ autoAlpha: 1, y: 0, duration: 0.3 },
					t - 0.75
				);
			},
			section
		);
		return () => media.revert();
	});
</script>

<section class="flight" class:flat bind:this={section}>
	<div class="stage" bind:this={stage}>
		<div class="air">
			<img src={photo('coast')} alt="The coast of Tanauan from the air" fetchpriority="high" />
			{#if !flat}<Sky bind:this={sky} onfail={() => (flat = true)} onpin={onplace} />{/if}
		</div>

		<div class="hello">
			<h1>Fly over Tanauan</h1>
			<p>
				From the shoreline to the church, the plaza, and the lights at night. Scroll to take off.
			</p>
			<a href="#places">Skip to all ten places</a>
		</div>

		{#each stops as s, i (i)}
			<article class="stop">
				<img src={photo(s.photo)} alt={s.alt} loading="lazy" />
				<div>
					<h2>{s.title}</h2>
					<p>{s.text}</p>
					<button type="button" onclick={() => onplace(s.place)}
						>Visit this place<span class="sr-only">: {s.title}</span></button
					>
				</div>
			</article>
		{/each}

		<div class="landing">
			<img src={photo('sun')} alt="Sunrise over Leyte Gulf from the air" loading="lazy" />
			<div>
				<h2>Sunrise over Leyte Gulf</h2>
				<p>Now come down and look around.</p>
			</div>
		</div>
	</div>
</section>

<style>
	.flight {
		background: #0b3346;
		color: #fff;
	}
	h1,
	h2 {
		font-family: var(--rooftop);
		font-weight: 800;
		line-height: 0.88;
		text-wrap: balance;
	}
	h1 {
		font-size: clamp(4.6rem, 13vw, 15rem);
		letter-spacing: -0.015em;
	}
	h2 {
		font-size: clamp(3rem, 6vw, 7rem);
		letter-spacing: -0.01em;
	}
	p {
		max-width: 28rem;
		margin-top: 1.1rem;
		font-size: 1.15rem;
		line-height: 1.55;
	}
	a,
	.stop button {
		display: inline-block;
		margin-top: 1.5rem;
		padding: 0.8rem 1.3rem;
		background: #ffd23f;
		color: #0b3346;
		font-weight: 700;
		transition: background 0.2s;
	}
	a:hover,
	.stop button:hover {
		background: #fff;
	}
	a:focus-visible,
	.stop button:focus-visible {
		outline: 3px solid #fff;
		outline-offset: 3px;
	}

	/* Without motion: one photo after another */
	.stage {
		position: relative;
	}
	.air {
		position: relative;
		height: 62svh;
		overflow: hidden;
	}
	.air img,
	.stop img,
	.landing img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
	.air img {
		position: absolute;
		inset: 0;
		object-position: 42% 60%;
	}
	.hello,
	.stop > div,
	.landing > div {
		padding: 2.5rem clamp(1.25rem, 5vw, 6rem) 4rem;
	}
	.stop img,
	.landing img {
		height: min(70svh, 56vw);
	}

	@media (prefers-reduced-motion: no-preference) {
		.flight:not(.flat) {
			height: 1750svh;
		}
		.flight:not(.flat) .stage {
			position: sticky;
			top: 0;
			height: 100svh;
			overflow: hidden;
		}
		.flight:not(.flat) :is(.stop, .landing) img {
			display: none;
		}
		.flight:not(.flat) :is(.hello, .stop, .landing) {
			position: absolute;
			left: 0;
			right: 0;
			top: 52svh;
			padding: 1.5rem 1.25rem;
		}
		.flight:not(.flat) :is(.stop, .landing) {
			visibility: hidden;
		}
		.flight:not(.flat) :is(.stop, .landing) > div {
			padding: 0;
		}
		.flight:not(.flat) .air {
			position: absolute;
			inset: 0;
			height: 100%;
		}
	}
	@media (max-width: 899px) {
		.air img {
			height: 52svh;
		}
		h1 {
			font-size: clamp(4.2rem, 21vw, 7rem);
		}
		h2 {
			font-size: clamp(2.5rem, 11.5vw, 4.5rem);
		}
		p {
			margin-top: 0.8rem;
			font-size: 1.05rem;
		}
		a,
		.stop button {
			margin-top: 1rem;
		}
	}
	@media (prefers-reduced-motion: no-preference) and (min-width: 900px) {
		.flight:not(.flat) :is(.hello, .stop, .landing) {
			top: auto;
			right: auto;
			bottom: 0;
			width: min(56vw, 62rem);
			padding: 12rem 8rem 3.5rem clamp(2rem, 4vw, 5rem);
			/* Shade under the words only, so the rest of the photo stays bright */
			background: radial-gradient(
				farthest-side at 0% 100%,
				rgb(4 28 41 / 0.88),
				rgb(4 28 41 / 0.6) 50%,
				transparent
			);
		}
		.flight:not(.flat) .hello {
			width: min(78vw, 100rem);
		}
	}
	@media (prefers-reduced-motion: no-preference) and (min-width: 900px) and (max-height: 640px) {
		.flight:not(.flat) h2 {
			font-size: 3.4rem;
		}
	}
	/* Short phones */
	@media (max-width: 899px) and (max-height: 700px) {
		.flight:not(.flat) :is(.hello, .stop, .landing) {
			padding-block: 1rem;
		}
		h1 {
			font-size: 3.6rem;
		}
		h2 {
			font-size: 2.3rem;
		}
		p {
			margin-top: 0.6rem;
			font-size: 1rem;
			line-height: 1.4;
		}
		a,
		.stop button {
			margin-top: 0.8rem;
			padding-block: 0.65rem;
		}
	}
</style>
