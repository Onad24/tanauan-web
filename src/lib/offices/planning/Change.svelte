<script>
	import { onMount } from 'svelte';
	import Count from './Count.svelte';
	import Drawn from './Drawn.svelte';
	import { photo } from './photos.js';
	import { landUse } from './content.js';
	import { calm, enter } from './reveal.js';

	const wide = photo('road');
	const chapters = landUse.filter((use) => use.photo);
	const hectares = (n) => n.toLocaleString('en-PH', { maximumFractionDigits: 1 });
	// One hectare keeps the same size in every square, so the squares can be compared
	const side = (n) => Math.sqrt(n).toFixed(2);

	let opening;
	let progress = $state(1);
	let rows = $state([]);
	let active = $state(0);
	let before = $state(-1);
	// Each square grows from today's size to the plan's when its turn comes
	let grown = $state(chapters.map(() => true));

	onMount(() => {
		if (!calm()) grown = chapters.map(() => false);
		const watch = new IntersectionObserver(
			(seen) => {
				for (const entry of seen) {
					const index = rows.indexOf(entry.target);
					if (!entry.isIntersecting) continue;
					grown[index] = true;
					if (index === active) continue;
					before = active;
					active = index;
				}
			},
			{ rootMargin: '-50% 0px -49% 0px' }
		);
		rows.forEach((row) => watch.observe(row));

		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			return () => watch.disconnect();
		}
		let frame = 0;
		const measure = () => {
			frame = 0;
			const box = opening.getBoundingClientRect();
			const travel = box.height - window.innerHeight;
			progress = Math.min(1, Math.max(0, (-box.top / travel) * 1.25));
		};
		const scrolled = () => (frame ||= requestAnimationFrame(measure));
		measure();
		window.addEventListener('scroll', scrolled, { passive: true });
		window.addEventListener('resize', scrolled);
		return () => {
			watch.disconnect();
			cancelAnimationFrame(frame);
			window.removeEventListener('scroll', scrolled);
			window.removeEventListener('resize', scrolled);
		};
	});
</script>

<section class="change">
	<div class="opening" bind:this={opening} style:--p={progress}>
		<div class="screen">
			<img class="drawing" src={wide.drawing} alt="" loading="lazy" decoding="async" />
			<picture>
				<source type="image/avif" srcset={wide.avif} sizes="100vw" />
				<source type="image/webp" srcset={wide.webp} sizes="100vw" />
				<img
					class="photo"
					src={wide.src}
					alt="A road running through rice fields and homes in Tanauan, seen from the air"
					loading="lazy"
					decoding="async"
				/>
			</picture>
			<i class="edge" aria-hidden="true"></i>
			<div class="title">
				<h2>What the plan would change by 2034</h2>
				<p>
					The Comprehensive Land Use Plan proposes how each hectare of Tanauan could be used over
					ten years.
				</p>
			</div>
		</div>
	</div>

	<div class="story">
		<div class="stage" aria-hidden="true">
			{#each chapters as use, i (use.name)}
				<div class="layer" class:active={i === active} class:before={i === before}>
					<Drawn name={use.photo} on={i === active || i === before} sizes="50vw" />
				</div>
			{/each}
		</div>
		<ol>
			{#each chapters as use, i (use.name)}
				<li bind:this={rows[i]} class:active={i === active}>
					<div class="inline"><Drawn name={use.photo} alt={use.alt} sizes="92vw" /></div>
					<h3>{use.name}</h3>
					<p class="figure">
						<Count from={use.now} to={use.plan} on={grown[i]} format={hectares} />
						<span class="unit">hectares</span>
					</p>
					<div class="scale">
						<div
							class="plot"
							class:grown={grown[i]}
							style:--now={side(use.now)}
							style:--plan={side(use.plan)}
							style:--use={use.color}
							aria-hidden="true"
						>
							<i class="now"></i><i class="plan"></i>
						</div>
						<p>{use.plan > use.now ? 'Up' : 'Down'} from {hectares(use.now)} today</p>
					</div>
				</li>
			{/each}
		</ol>
	</div>

	<div class="end" use:enter={{ each: 'p', gap: 160 }}>
		<p>
			The plan also sets aside 180 hectares for industrial use, up from 8.4. Every square above uses
			the same scale: solid is the land in use now, the outline is the proposal.
		</p>
		<p>Figures are from Table 131 of the Comprehensive Land Use Plan 2025–2034.</p>
	</div>
</section>

<style>
	.change {
		background: var(--field);
	}
	.opening {
		height: 210vh;
	}
	.screen {
		position: sticky;
		top: 0;
		height: 100vh;
		height: 100svh;
		overflow: hidden;
	}
	.screen img {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
	.photo {
		clip-path: inset(0 calc((1 - var(--p)) * 100%) 0 0);
	}
	.screen::after {
		position: absolute;
		inset: 0;
		background: linear-gradient(to top, #11152be6 4%, #11152b66 42%, transparent 70%);
		content: '';
	}
	.edge {
		position: absolute;
		top: 0;
		bottom: 0;
		left: calc(var(--p) * 100%);
		width: 3px;
		background: #fccb04;
	}
	.title {
		color: #fff;
		position: absolute;
		z-index: 1;
		right: 0;
		bottom: 0;
		left: 0;
		display: flex;
		flex-wrap: wrap;
		align-items: flex-end;
		justify-content: space-between;
		gap: 1.25rem 4rem;
		padding: 0 clamp(1.25rem, 4.5vw, 5rem) clamp(2.5rem, 6vw, 5rem);
	}
	h2 {
		max-width: 15ch;
		font-size: clamp(2.3rem, 5vw, 5rem);
		font-weight: 600;
		line-height: 1;
		letter-spacing: -0.025em;
	}
	.title p {
		max-width: 25rem;
		font-size: 1.0625rem;
		line-height: 1.6;
	}
	.story {
		display: grid;
		grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
	}
	.stage {
		position: sticky;
		top: 0;
		height: 100vh;
	}
	.layer {
		position: absolute;
		inset: 0;
		visibility: hidden;
	}
	.before {
		z-index: 1;
		visibility: visible;
	}
	.active.layer {
		z-index: 2;
		visibility: visible;
	}
	ol li {
		display: flex;
		min-height: 88vh;
		flex-direction: column;
		justify-content: center;
		padding: 2rem clamp(1.25rem, 4.5vw, 5rem);
		opacity: 0.8;
		transition: opacity 0.5s;
	}
	ol li.active {
		opacity: 1;
	}
	.inline {
		display: none;
	}
	h3 {
		font-size: clamp(1.4rem, 2vw, 2rem);
		font-weight: 600;
	}
	.figure {
		margin-top: 0.4rem;
		font-family: 'Saira', sans-serif;
		font-size: clamp(3.5rem, 7.4vw, 7.5rem);
		font-weight: 600;
		line-height: 1;
		letter-spacing: -0.035em;
	}
	.figure .unit {
		font-size: 1.25rem;
		letter-spacing: 0;
	}
	.scale {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-end;
		gap: 0.75rem 1.25rem;
		margin-top: 2rem;
		font-size: 1.0625rem;
	}
	.plot {
		--u: 3.4px;
		position: relative;
		flex: none;
		width: calc(max(var(--now), var(--plan)) * var(--u));
		height: calc(max(var(--now), var(--plan)) * var(--u));
	}
	.plot i {
		position: absolute;
		bottom: 0;
		left: 0;
	}
	.now {
		width: calc(var(--now) * var(--u));
		height: calc(var(--now) * var(--u));
		box-shadow: 0 0 0 1px var(--navy);
		background: var(--use);
		transform: scale(0);
		transform-origin: 0 100%;
		transition: transform 0.7s cubic-bezier(0.3, 1.3, 0.5, 1);
	}
	.grown .now {
		transform: none;
	}
	.plan {
		width: calc(var(--now) * var(--u));
		height: calc(var(--now) * var(--u));
		border: 2px solid var(--navy);
		opacity: 0;
		transition:
			width 0.9s 0.6s cubic-bezier(0.4, 0, 0.2, 1),
			height 0.9s 0.6s cubic-bezier(0.4, 0, 0.2, 1),
			opacity 0.2s 0.55s;
	}
	.grown .plan {
		width: calc(var(--plan) * var(--u));
		height: calc(var(--plan) * var(--u));
		opacity: 1;
	}
	.end {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 1.5rem 4rem;
		padding: 3rem clamp(1.25rem, 4.5vw, 5rem) 4rem;
		line-height: 1.65;
	}
	.end p {
		max-width: 36rem;
	}
	@media (max-width: 899px) {
		.opening {
			height: 170vh;
		}
		.story,
		.end {
			grid-template-columns: minmax(0, 1fr);
		}
		.stage {
			display: none;
		}
		ol li,
		ol li.active {
			min-height: 0;
			padding: 0 0 3.25rem;
			opacity: 1;
		}
		.inline {
			display: block;
			aspect-ratio: 4 / 3;
			margin-bottom: 1.5rem;
		}
		h3,
		.figure,
		.scale {
			margin-right: 1.25rem;
			margin-left: 1.25rem;
		}
		.scale {
			margin-top: 1.25rem;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.opening {
			height: auto;
		}
		.screen {
			position: relative;
		}
		.edge {
			display: none;
		}
		.plot i {
			transition: none;
		}
	}
</style>
