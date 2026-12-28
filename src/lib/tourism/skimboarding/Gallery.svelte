<script>
	/** Sideways strip of photos. Each opens full size. Add photos to galleryImages in data.js. */
	import { galleryImages } from './data.js';
	import { prefersStill, stretch } from './motion.js';

	let strip;
	let dialog;
	let shown = $state(galleryImages[0]);

	const move = (dir) =>
		strip.scrollBy({
			left: dir * strip.clientWidth * 0.7,
			behavior: prefersStill() ? 'auto' : 'smooth'
		});

	function open(img) {
		shown = img;
		dialog.showModal();
	}
</script>

<section class="gallery" aria-labelledby="gallery-title">
	<div class="head">
		<h2 id="gallery-title" class="slant" use:stretch>Skim in action</h2>
		<div class="buttons">
			<button type="button" onclick={() => move(-1)}>Back</button>
			<button type="button" onclick={() => move(1)}>More photos</button>
		</div>
	</div>
	<div class="strip" bind:this={strip}>
		{#each galleryImages as img (img.src)}
			<button type="button" class="photo" onclick={() => open(img)} aria-label="Enlarge: {img.alt}">
				<img src={img.src} alt={img.alt} loading="lazy" />
			</button>
		{/each}
	</div>
</section>

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
<dialog
	bind:this={dialog}
	onclick={(e) => e.target === dialog && dialog.close()}
	aria-label={shown.alt}
>
	<img src={shown.src} alt={shown.alt} />
	<div class="caption">
		<p>{shown.alt}</p>
		<button type="button" onclick={() => dialog.close()}>Close</button>
	</div>
</dialog>

<style>
	.gallery {
		background: #35c4be;
		color: #07393f;
		padding: clamp(5rem, 14vh, 9rem) 0;
	}
	.head {
		display: flex;
		flex-wrap: wrap;
		align-items: end;
		justify-content: space-between;
		gap: 1.5rem;
		padding: 0 clamp(1.25rem, 4vw, 4rem);
	}
	h2 {
		font-size: min(9.5vw, 8.5rem);
		line-height: 1;
		white-space: nowrap;
	}
	.buttons {
		display: flex;
		gap: 0.75rem;
	}
	.buttons button,
	.caption button {
		background: #07393f;
		color: #fff;
		font-weight: 700;
		padding: 0.8rem 1.4rem;
		transform: skewX(-10deg);
	}
	.buttons button:hover,
	.caption button:hover {
		background: #0b5c63;
	}
	button:focus-visible {
		outline: 3px solid #07393f;
		outline-offset: 4px;
	}
	.strip {
		display: flex;
		gap: 0.75rem;
		margin-top: 2.5rem;
		padding: 0.5rem clamp(1.25rem, 4vw, 4rem) 1.25rem;
		overflow-x: auto;
		scrollbar-color: #07393f transparent;
	}
	.photo {
		flex: none;
		overflow: hidden;
	}
	.photo img {
		height: clamp(17rem, 60svh, 36rem);
		width: auto;
		max-width: none;
		transition: transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
	}
	.photo:hover img {
		transform: scale(1.04);
	}
	dialog {
		margin: auto;
		max-width: min(94vw, 90rem);
		max-height: 94svh;
		background: #07393f;
		color: #fff;
		padding: 0;
	}
	dialog::backdrop {
		background: rgb(3 45 52 / 0.88);
	}
	dialog img {
		display: block;
		max-width: 100%;
		max-height: 80svh;
		margin: auto;
	}
	.caption {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1.5rem;
		padding: 1rem 1.5rem;
	}
	.caption button {
		background: #ffc93c;
		color: #07393f;
	}
	.caption button:hover {
		background: #fff;
	}
	.caption button:focus-visible {
		outline-color: #fff;
	}
	@media (prefers-reduced-motion: reduce) {
		.photo img {
			transition: none;
		}
	}
</style>
