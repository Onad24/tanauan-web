<script>
	/** Photos opened like a headdress of petals. Works with three to nine photos. */
	import { gsap } from 'gsap';
	import { ScrollTrigger } from 'gsap/ScrollTrigger';
	import PhotoViewer from '../PhotoViewer.svelte';
	import { photos } from './data.js';

	let viewer;
	let raised = $state(Math.floor(photos.length / 2));

	const middle = (photos.length - 1) / 2;
	const spread = Math.min(21, 84 / (photos.length - 1));

	function unfold(node) {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return {};
		gsap.registerPlugin(ScrollTrigger);
		const tween = gsap.fromTo(
			node,
			{ '--open': 0 },
			{
				'--open': 1,
				ease: 'none',
				scrollTrigger: { trigger: node, start: 'top 90%', end: 'top 25%', scrub: 0.5 }
			}
		);
		return {
			destroy() {
				tween.scrollTrigger?.kill();
				tween.kill();
			}
		};
	}
</script>

<section class="gallery" id="gallery" aria-labelledby="gallery-title">
	<h2 id="gallery-title">Festival gallery</h2>
	<div class="fan" use:unfold>
		{#each photos as p, i (p.src)}
			<button
				type="button"
				class:up={i === raised}
				style:--angle="{(i - middle) * spread}deg"
				style:z-index={i === raised ? 20 : 10 - Math.abs(i - middle)}
				onpointerenter={() => (raised = i)}
				onfocus={() => (raised = i)}
				onclick={() => viewer.open(p)}
				aria-label="Enlarge: {p.caption}, {p.year}"
			>
				<span
					><i class="window"
						><img
							src={p.src}
							alt=""
							style:object-position={p.focus}
							style:--zoom={p.zoom ?? 1}
							style:transform-origin={p.focus}
							loading="lazy"
						/></i
					></span
				>
			</button>
		{/each}
	</div>
	<p class="caption" aria-live="polite">
		<strong>{photos[raised].caption}, {photos[raised].year}</strong>
		{#if photos[raised].credit}Photo by {photos[raised].credit}.{/if}
		Select a photo to see it in full.
	</p>
</section>
<PhotoViewer bind:this={viewer} />

<style>
	.gallery {
		background: #ffc61a;
		text-align: center;
		overflow: hidden;
	}
	.fan {
		--open: 1;
		--size: min(30vw, 30svh);
		position: relative;
		height: calc(var(--size) * 2.28);
		margin-top: 1rem;
	}
	button {
		position: absolute;
		bottom: 0;
		left: calc(50% - var(--size) / 2);
		width: var(--size);
		height: calc(var(--size) * 1.62);
		transform-origin: 50% 128%;
		transform: rotate(calc(var(--angle) * var(--open))) translateY(0);
	}
	span {
		display: block;
		height: 100%;
		padding: 3.5%;
		background: #fff;
		clip-path: url(#petal);
		transition:
			transform 0.45s cubic-bezier(0.2, 0.9, 0.2, 1),
			background 0.2s;
	}
	button.up span {
		transform: translateY(-11%);
		background: #c80d63;
	}
	button:focus-visible {
		outline: none;
	}
	button:focus-visible span {
		background: #1b2bd0;
	}
	.window {
		display: block;
		height: 100%;
		clip-path: url(#petal);
	}
	img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transform: scale(var(--zoom));
	}
	.caption {
		margin: 2rem auto 0;
		max-width: 34rem;
	}
	strong {
		display: block;
		font-size: 1.35rem;
	}
	@media (max-width: 700px) {
		.fan {
			--size: 40vw;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		span {
			transition: none;
		}
	}
</style>
