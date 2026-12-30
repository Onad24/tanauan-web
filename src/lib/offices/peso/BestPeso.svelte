<script>
	import { enter, words } from '$lib/offices/planning/reveal.js';
	import { photo } from './content.js';

	const picture = photo('best-peso');
</script>

<section class="best">
	<picture use:enter={{ look: 'unroll' }}>
		<source type="image/avif" srcset={picture.avif} />
		<img
			src={picture.webp}
			alt="Three PESO Tanauan staff holding their Best PESO 2025 folders"
			loading="lazy"
			decoding="async"
		/>
	</picture>
	<div>
		<h2 use:words>In the 2025 Search for Best PESO</h2>
		<p>
			PESO Tanauan presented its work at the final deliberation of the regional search, held by the
			Department of Labor and Employment on July 6 and 7, 2026.
		</p>
	</div>
</section>

<style>
	.best {
		display: grid;
		grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
		align-items: center;
		gap: 2rem clamp(2rem, 6vw, 6rem);
		padding: clamp(3.5rem, 7vw, 6rem) clamp(1.25rem, 4.5vw, 5rem);
		background: var(--pale);
	}
	img {
		width: 100%;
		max-height: 28rem;
		object-fit: cover;
	}
	h2 {
		font-size: clamp(1.8rem, 3.2vw, 3.1rem);
		font-weight: 600;
		line-height: 1.05;
		letter-spacing: -0.025em;
	}
	p {
		max-width: 34rem;
		margin-top: 1rem;
		line-height: 1.6;
	}
	@media (max-width: 899px) {
		.best {
			grid-template-columns: minmax(0, 1fr);
		}
	}
</style>
