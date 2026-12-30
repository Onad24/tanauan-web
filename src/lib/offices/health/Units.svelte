<script>
	import { words } from '$lib/offices/planning/reveal.js';

	/** Everyone in the office, one unit at a time. `book` holds their portraits. */
	let { book, units } = $props();
	let picked = $state(0);
	const unit = $derived(units[picked]);
</script>

<section class="units">
	<h2 use:words>The people who will help you</h2>
	{#if units.length > 1}
		<div class="names" role="group" aria-label="Units">
			{#each units as item, i (item.name)}
				<button aria-pressed={picked === i} onclick={() => (picked = i)}>{item.name}</button>
			{/each}
		</div>
	{/if}
	{#key picked}
		<ul class:many={units.length > 1} aria-label={unit.name}>
			{#each unit.people as person, i (person.id)}
				<li style:--i={i}>
					<picture>
						<source type="image/avif" srcset={book.photo(person.id).avif} />
						<img
							src={book.photo(person.id).webp}
							alt=""
							width="280"
							height="280"
							loading="lazy"
							decoding="async"
						/>
					</picture>
					<h3>{person.name}</h3>
					<p>{person.title}</p>
				</li>
			{/each}
		</ul>
	{/key}
</section>

<style>
	.units {
		padding: clamp(3.5rem, 7vw, 6rem) clamp(1.25rem, 4.5vw, 5rem);
		background: #fff;
	}
	h2 {
		font-size: clamp(1.8rem, 3.2vw, 3.1rem);
		font-weight: 600;
		line-height: 1.05;
		letter-spacing: -0.025em;
	}
	.names {
		display: flex;
		flex-wrap: wrap;
		gap: 0.25rem 1.75rem;
		margin-top: 1.5rem;
		border-bottom: 1px solid var(--line);
	}
	button {
		position: relative;
		padding: 0.75rem 0;
		color: var(--grey);
		font-weight: 600;
		cursor: pointer;
	}
	button::after {
		position: absolute;
		inset: auto 0 -1px;
		height: 3px;
		background: var(--blue);
		content: '';
		transform: scaleX(0);
		transform-origin: 0 0;
		transition: transform 0.35s cubic-bezier(0.2, 0.8, 0.25, 1);
	}
	button:hover,
	[aria-pressed='true'] {
		color: #181d39;
	}
	[aria-pressed='true']::after {
		transform: none;
	}
	button:focus-visible {
		outline: 3px solid var(--blue);
		outline-offset: 2px;
	}
	ul {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(9.5rem, 1fr));
		align-content: start;
		gap: 1.75rem 1.25rem;
		margin-top: 2rem;
	}
	/* Tall enough for the largest unit, so the page does not jump */
	.many {
		min-height: 32rem;
	}
	li {
		max-width: 12rem;
		animation: arrive 0.5s calc(var(--i) * 50ms) cubic-bezier(0.2, 0.8, 0.25, 1) backwards;
	}
	@keyframes arrive {
		from {
			opacity: 0;
			transform: translateY(1.2rem);
		}
	}
	picture {
		display: block;
		overflow: hidden;
		background: #e0e6f0;
	}
	img {
		width: 100%;
		height: auto;
		transition: transform 0.6s cubic-bezier(0.2, 0.8, 0.25, 1);
	}
	li:hover img {
		transform: scale(1.05);
	}
	h3 {
		margin-top: 0.7rem;
		font-size: 1.0625rem;
		font-weight: 600;
		line-height: 1.25;
	}
	p {
		margin-top: 0.15rem;
		font-size: 0.9375rem;
		line-height: 1.4;
	}
	@media (prefers-reduced-motion: reduce) {
		li {
			animation: none;
		}
		img,
		button::after {
			transition: none;
		}
	}
	@media (max-width: 599px) {
		ul {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
		.many {
			min-height: 0;
		}
	}
</style>
