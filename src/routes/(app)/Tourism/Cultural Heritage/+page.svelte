<script>
	import Tower from '$lib/tourism/heritage/Tower.svelte';
	import Photos from '$lib/tourism/heritage/Photos.svelte';
	import { treasures } from '$lib/tourism/heritage/data.js';

	let photos;
</script>

<svelte:head>
	<title>Cultural Heritage | Tanauan, Leyte</title>
	<meta
		name="description"
		content="The parish church of 1704, the Balinsasayaw Singers, the Pasaka Festival, the plaza, and the stories that make up the heritage of Tanauan, Leyte."
	/>
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link
		rel="stylesheet"
		href="https://fonts.googleapis.com/css2?family=IM+Fell+Double+Pica&display=swap"
	/>
</svelte:head>

<main class="heritage">
	<Tower onphotos={(floor) => photos.open(floor)} />

	<section class="treasures" id="treasures">
		<h2>More traditions and treasures</h2>
		<dl class="arcade">
			{#each treasures as [name, text] (name)}
				<div>
					<dt>{name}</dt>
					<dd>{text}</dd>
				</div>
			{/each}
		</dl>
		<p class="source">Source: Tanauan Comprehensive Land Use Plan 2025–2034.</p>
	</section>

	<a class="next" href="/Tourism/Our Products">
		<span class="door"><img src="/Tourism/history/pottery-1.jpg" alt="" loading="lazy" /></span>
		<span>Next<strong>Our products</strong></span>
	</a>
</main>
<Photos bind:this={photos} />

<style>
	.heritage {
		--inscription: 'IM Fell Double Pica', 'Hoefler Text', Garamond, serif;
		overflow-x: clip;
		background: #fff;
		color: #171d28;
	}
	.treasures {
		padding: clamp(5rem, 14vh, 9rem) clamp(1.25rem, 5vw, 6rem);
		background: #c9cdd3;
	}
	h2 {
		max-width: 12em;
		font-family: var(--inscription);
		font-size: clamp(2.8rem, 6.4vw, 6.6rem);
		line-height: 1;
		letter-spacing: -0.02em;
		text-wrap: balance;
	}
	/* Six doorways side by side, like the arches along the church front */
	.arcade {
		display: grid;
		gap: 1.25rem;
		margin-top: 3.5rem;
	}
	.arcade div {
		padding: 6.5rem 1.75rem 2.25rem;
		border-radius: 50vw 50vw 0 0;
		background: #1f3f74;
		color: #fff;
		text-align: center;
		box-shadow:
			0 0 0 0.5rem #c9cdd3,
			0 0 0 0.65rem #8f97a3;
	}
	.arcade div:nth-child(3n + 2) {
		background: #7a4a1d;
	}
	.arcade div:nth-child(3n) {
		background: #171d28;
	}
	dt {
		font-family: var(--inscription);
		font-size: clamp(1.9rem, 2.5vw, 2.6rem);
		line-height: 1.05;
		text-wrap: balance;
	}
	dd {
		max-width: 22rem;
		margin: 1rem auto 0;
		line-height: 1.6;
	}
	.source {
		margin-top: 2.5rem;
	}
	@media (min-width: 700px) {
		.arcade {
			grid-template-columns: repeat(2, 1fr);
			gap: 2.5rem 2rem;
		}
	}
	@media (min-width: 1100px) {
		.arcade {
			grid-template-columns: repeat(3, 1fr);
		}
		.arcade div {
			padding: 9rem 2.5rem 3rem;
		}
	}

	.next {
		display: grid;
		align-items: end;
		gap: 2rem;
		padding: 5rem clamp(1.25rem, 5vw, 6rem) 0;
		background: #a9551f;
		color: #fff;
		font-size: 1.2rem;
	}
	.next strong {
		display: block;
		padding-bottom: 3rem;
		font-family: var(--inscription);
		font-size: clamp(3.2rem, 9vw, 9.5rem);
		font-weight: 400;
		line-height: 0.95;
		letter-spacing: -0.02em;
	}
	.door {
		width: min(70vw, 24rem);
		height: 26rem;
		overflow: hidden;
		border-radius: 50vw 50vw 0 0;
	}
	.door img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform 1s cubic-bezier(0.2, 0.8, 0.2, 1);
	}
	.next:hover img {
		transform: scale(1.06);
	}
	.next:focus-visible {
		outline: 4px solid #171d28;
		outline-offset: -8px;
	}
	@media (min-width: 900px) {
		.next {
			grid-template-columns: auto 1fr;
			gap: 4rem;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.door img {
			transition: none;
		}
	}
</style>
