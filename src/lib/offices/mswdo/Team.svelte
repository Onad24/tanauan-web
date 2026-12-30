<script>
	import { photo, staff } from './content.js';
	import { enter, words } from '$lib/offices/planning/reveal.js';

	/** `pick` opens the help that a person handles */
	let { pick } = $props();
</script>

<section class="team">
	<h2 use:words>The people who will help you</h2>
	<ul use:enter={{ each: 'li', gap: 60 }}>
		{#each staff as person, i (person.id)}
			<li class:head={i === 0}>
				<picture>
					<source type="image/avif" srcset={photo(person.id).avif} />
					<img
						src={photo(person.id).webp}
						alt=""
						width="332"
						height="332"
						loading="lazy"
						decoding="async"
					/>
				</picture>
				<div>
					<h3>{person.name}</h3>
					<p>{person.title}</p>
					{#if person.help}
						<button onclick={() => pick(person.help[0])}>{person.help[1]}</button>
					{/if}
				</div>
			</li>
		{/each}
	</ul>
</section>

<style>
	.team {
		padding: clamp(3.5rem, 7vw, 6.5rem) clamp(1.25rem, 4.5vw, 5rem);
		background: var(--pale);
		color: #181d39;
	}
	h2 {
		font-size: clamp(1.8rem, 3.2vw, 3.1rem);
		font-weight: 600;
		line-height: 1.05;
		letter-spacing: -0.025em;
	}
	ul {
		display: grid;
		grid-template-columns: repeat(6, minmax(0, 1fr));
		gap: 2.25rem 1.25rem;
		margin-top: 2.25rem;
	}
	picture {
		position: relative;
		display: block;
		overflow: hidden;
		background: #e0e6f0;
	}
	/* A yellow edge slides in under the portrait. The head of the office always has it. */
	picture::after {
		position: absolute;
		right: 0;
		bottom: 0;
		left: 0;
		height: 4px;
		background: #fccb04;
		content: '';
		transform: scaleX(0);
		transform-origin: 0 0;
		transition: transform 0.4s cubic-bezier(0.2, 0.8, 0.25, 1);
	}
	li:hover picture::after,
	.head picture::after {
		transform: none;
	}
	img {
		width: 100%;
		height: auto;
		mix-blend-mode: multiply;
		transform-origin: 50% 30%;
		transition: transform 0.6s cubic-bezier(0.2, 0.8, 0.25, 1);
	}
	li:hover img {
		transform: scale(1.05);
	}
	h3 {
		margin-top: 0.75rem;
		font-weight: 600;
		line-height: 1.3;
	}
	p {
		margin-top: 0.15rem;
		font-size: 0.9375rem;
		line-height: 1.4;
	}
	button {
		margin-top: 0.35rem;
		padding: 0.2rem 0;
		color: var(--blue);
		font-size: 0.9375rem;
		font-weight: 600;
		text-align: left;
		text-decoration: underline;
		text-underline-offset: 0.25em;
		cursor: pointer;
	}
	button:hover {
		color: #181d39;
	}
	@media (prefers-reduced-motion: reduce) {
		img,
		picture::after {
			transition: none;
		}
	}
	@media (max-width: 1099px) {
		ul {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}
	}
	@media (max-width: 699px) {
		ul {
			grid-template-columns: 1fr 1fr;
			gap: 1.75rem 1rem;
		}
	}
</style>
