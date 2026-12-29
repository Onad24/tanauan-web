<script>
	import { onMount } from 'svelte';
	import { photo } from './photos.js';

	/**
	 * A photo that starts as a planner's line drawing and turns into the real place.
	 * `on` hands the timing to the parent; without it the photo appears when it is seen.
	 */
	let { name, alt = '', sizes = '100vw', on = undefined } = $props();
	const files = $derived(photo(name));

	let frame;
	let waiting = $state(false); // stays false without scripts, so the photo is simply there
	let seen = $state(false);
	const shown = $derived(!waiting || (on ?? seen));

	onMount(() => {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		waiting = true;
		const watch = new IntersectionObserver(
			([entry]) => {
				if (!entry.isIntersecting) return;
				seen = true;
				watch.disconnect();
			},
			{ threshold: 0.4 }
		);
		watch.observe(frame);
		return () => watch.disconnect();
	});
</script>

<div class="frame" class:shown bind:this={frame}>
	<img class="drawing" src={files.drawing} alt="" loading="lazy" decoding="async" />
	<picture>
		<source type="image/avif" srcset={files.avif} {sizes} />
		<source type="image/webp" srcset={files.webp} {sizes} />
		<img class="photo" src={files.src} {alt} loading="lazy" decoding="async" />
	</picture>
	<i aria-hidden="true"></i>
</div>

<style>
	.frame {
		position: relative;
		width: 100%;
		height: 100%;
		overflow: hidden;
		background: #181d39;
	}
	img {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
	.photo {
		clip-path: inset(0 100% 0 0);
	}
	i {
		position: absolute;
		top: 0;
		bottom: 0;
		left: 0;
		width: 3px;
		background: #fccb04;
		opacity: 0;
	}
	.shown .photo {
		clip-path: inset(0);
		transition: clip-path 1.5s cubic-bezier(0.65, 0, 0.2, 1) 0.45s;
	}
	.shown i {
		left: 100%;
		opacity: 1;
		transition:
			left 1.5s cubic-bezier(0.65, 0, 0.2, 1) 0.45s,
			opacity 0.2s 0.35s;
	}
	@media (prefers-reduced-motion: reduce) {
		.shown .photo,
		.shown i {
			transition: none;
		}
	}
</style>
