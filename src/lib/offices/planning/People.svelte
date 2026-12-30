<script>
	import Drawn from './Drawn.svelte';
	import { staff } from './content.js';
	import { enter, words } from './reveal.js';

	let { mandates = [] } = $props();
	const [head, ...team] = staff;
</script>

<section class="people">
	<div class="lead">
		<picture use:enter={{ look: 'lift', time: 1000 }}>
			<source type="image/avif" srcset={head.photo.avif} />
			<img src={head.photo.webp} alt="" width="360" height="360" loading="lazy" decoding="async" />
		</picture>
		<div>
			<h2 use:words>{head.name}</h2>
			<p use:enter={{ delay: 300 }}>{head.title}</p>
		</div>
	</div>
	<ul class="team" use:enter={{ each: 'li', gap: 80 }}>
		{#each team as person (person.name)}
			<li>
				<picture>
					<source type="image/avif" srcset={person.photo.avif} />
					<img
						src={person.photo.webp}
						alt=""
						width="360"
						height="360"
						loading="lazy"
						decoding="async"
					/>
				</picture>
				<h3>{person.name}</h3>
				<p>{person.title}</p>
			</li>
		{/each}
	</ul>
	{#if mandates.length}
		<div class="work">
			<div class="view">
				<div class="drift">
					<Drawn
						name="town"
						alt="Tanauan town and the hills behind it, seen from the air"
						sizes="92vw"
					/>
				</div>
			</div>
			<h2 use:words>What the office does</h2>
			{#each mandates as duty (duty.title)}
				<div class="duty" use:enter>
					<h3>{duty.title}</h3>
					<div>
						<p>{duty.description}</p>
						{#if duty.details?.length}
							<ul>
								{#each duty.details as detail (detail)}<li>{detail}</li>{/each}
							</ul>
						{/if}
					</div>
				</div>
			{/each}
		</div>
	{/if}
</section>

<style>
	.people {
		padding: clamp(4rem, 9vw, 8rem) clamp(1.25rem, 4.5vw, 5rem);
		background: var(--pale);
		color: #181d39;
	}
	img {
		mix-blend-mode: multiply;
		object-fit: cover;
		object-position: 50% 0;
	}
	.lead {
		display: flex;
		align-items: flex-end;
		gap: clamp(1.25rem, 4vw, 4rem);
		border-bottom: 1px solid #181d39;
	}
	.team picture {
		position: relative;
		display: block;
		overflow: hidden;
		background: #e3e8f1;
	}
	/* A yellow edge slides in under the portrait */
	.team picture::after {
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
	.team li:hover picture::after {
		transform: none;
	}
	.lead img {
		width: clamp(8rem, 20vw, 17rem);
		height: auto;
	}
	.lead div {
		padding-bottom: clamp(1rem, 3vw, 3rem);
	}
	h2 {
		font-size: clamp(1.8rem, 3.9vw, 4rem);
		font-weight: 600;
		line-height: 1;
		letter-spacing: -0.025em;
		text-wrap: balance;
	}
	.lead p {
		margin-top: 0.9rem;
		font-size: clamp(1rem, 1.4vw, 1.25rem);
	}
	.team {
		display: grid;
		grid-template-columns: repeat(5, minmax(0, 1fr));
		gap: 2.75rem 1.5rem;
		margin-top: 3rem;
	}
	.team img {
		width: 100%;
		height: auto;
		transform-origin: 50% 30%;
		transition: transform 0.6s cubic-bezier(0.2, 0.8, 0.25, 1);
	}
	.team li:hover img {
		transform: scale(1.07);
	}
	.team h3 {
		margin-top: 0.8rem;
		font-weight: 600;
		line-height: 1.3;
	}
	.team p {
		margin-top: 0.15rem;
		font-size: var(--small);
		line-height: 1.4;
	}
	.work {
		margin-top: clamp(4rem, 8vw, 7rem);
	}
	.view {
		overflow: clip;
		aspect-ratio: 21 / 9;
		margin-bottom: clamp(2.5rem, 5vw, 4.5rem);
	}
	.drift {
		height: 100%;
	}
	/* The photo moves slower than the page */
	@supports (animation-timeline: view()) {
		@media (prefers-reduced-motion: no-preference) {
			.drift {
				height: 122%;
				animation: drift linear both;
				animation-timeline: view();
			}
		}
	}
	@keyframes drift {
		from {
			transform: translateY(-18%);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.team img,
		.team picture::after,
		.duty h3 {
			transition: none;
		}
	}
	.work h2 {
		margin-bottom: 2.5rem;
	}
	.duty {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1.6fr);
		gap: 0.75rem 4rem;
		padding: 1.75rem 0;
		border-top: 1px solid #b9c1d6;
		line-height: 1.6;
	}
	.duty h3 {
		transition: transform 0.35s cubic-bezier(0.2, 0.8, 0.25, 1);
	}
	.duty:hover h3 {
		transform: translateX(0.6rem);
	}
	.duty h3 {
		font-size: 1.375rem;
		font-weight: 600;
		line-height: 1.25;
	}
	.duty p {
		max-width: 42rem;
		font-size: 1.0625rem;
	}
	.duty ul {
		margin-top: 0.75rem;
		padding-left: 1.1rem;
		list-style: square;
	}
	.duty li::marker {
		color: var(--blue);
	}
	@media (max-width: 899px) {
		.team {
			grid-template-columns: 1fr 1fr;
		}
		.view {
			aspect-ratio: 4 / 3;
		}
		.duty {
			grid-template-columns: minmax(0, 1fr);
		}
	}
</style>
