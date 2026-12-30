<script>
	import { onMount } from 'svelte';
	import Count from './Count.svelte';
	import Drawn from './Drawn.svelte';
	import { landUse } from './content.js';
	import { calm, seen } from './reveal.js';

	/** What the plan changes: pick a land use to see its photo, figure and square */
	const uses = landUse.filter((use) => use.photo);
	const hectares = (n) => n.toLocaleString('en-PH', { maximumFractionDigits: 1 });
	// Whole numbers while it runs, so the figure never grows wider than its place
	const running = (n) => hectares(n === use.plan ? n : Math.round(n));
	// One hectare keeps the same size in every square, so the squares can be compared
	const side = (n) => Math.sqrt(n).toFixed(2);

	let active = $state(0);
	let before = $state(-1);
	let grown = $state(true);
	const use = $derived(uses[active]);

	onMount(() => {
		if (!calm()) grown = false;
	});
	const grow = () => requestAnimationFrame(() => requestAnimationFrame(() => (grown = true)));
	function pick(i) {
		if (i === active) return;
		before = active;
		active = i;
		if (calm()) return;
		grown = false;
		grow();
	}
</script>

<section class="change" use:seen={grow}>
	<div class="view">
		{#each uses as item, i (item.name)}
			<div class="layer" class:active={i === active} class:before={i === before}>
				<Drawn
					name={item.photo}
					alt={i === active ? item.alt : ''}
					on={i === active || i === before}
					sizes="(max-width: 899px) 100vw, 58vw"
				/>
			</div>
		{/each}
	</div>

	<div class="side">
		<h2>What the plan would change by 2034</h2>
		<div class="now-then" aria-live="polite">
			<div>
				<p class="figure">
					<Count from={use.now} to={use.plan} on={grown} format={running} />
				</p>
				<p>
					hectares for {use.name.toLowerCase()} use, {use.plan > use.now ? 'up' : 'down'} from
					{hectares(use.now)} today
				</p>
			</div>
			<div
				class="plot"
				class:grown
				style:--now={side(use.now)}
				style:--plan={side(use.plan)}
				style:--from={Math.sqrt(use.now / use.plan).toFixed(3)}
				style:--use={use.color}
				aria-hidden="true"
			>
				<i class="now"></i><i class="plan"></i>
			</div>
		</div>
		<div class="uses" role="group" aria-label="Choose a land use">
			{#each uses as item, i (item.name)}
				<button aria-pressed={i === active} onclick={() => pick(i)}>
					<i style:background={item.color}></i>{item.name}
				</button>
			{/each}
		</div>
		<p class="source">
			The plan also sets aside 180 hectares for industrial use, up from 8.4. Every square uses the
			same scale: solid is the land in use now, the red outline is the proposal. Figures are from
			Table 131 of the Comprehensive Land Use Plan 2025–2034.
		</p>
	</div>
</section>

<style>
	.change {
		display: grid;
		grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr);
		min-height: min(54rem, 100vh);
		overflow: clip;
		background: #fff;
	}
	.view {
		position: relative;
		overflow: clip;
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
	.side {
		display: flex;
		flex-direction: column;
		justify-content: center;
		padding: clamp(2.5rem, 4vw, 4rem) clamp(1.25rem, 4.5vw, 5rem) clamp(2.5rem, 4vw, 4rem)
			clamp(1.25rem, 3.5vw, 4rem);
	}
	h2 {
		font-size: clamp(2.7rem, 4.2vw, 4rem);
	}
	.now-then {
		display: flex;
		align-items: flex-end;
		justify-content: space-between;
		gap: 1.5rem;
		min-height: 15.5rem;
		margin-top: 1rem;
	}
	.now-then p:last-child {
		max-width: 15rem;
		line-height: 1.45;
	}
	.figure {
		font-family: var(--head);
		font-size: clamp(5.5rem, 9.5vw, 9rem);
		font-variant-numeric: tabular-nums;
		font-weight: 800;
		letter-spacing: -0.02em;
		line-height: 0.92;
	}
	.plot {
		--u: clamp(1.9px, 0.16vw, 2.6px);
		position: relative;
		flex: none;
		width: calc(max(var(--now), var(--plan)) * var(--u));
		height: calc(max(var(--now), var(--plan)) * var(--u));
	}
	.plot i {
		position: absolute;
		bottom: 0;
		left: 0;
		width: calc(var(--now) * var(--u));
		height: calc(var(--now) * var(--u));
	}
	.now {
		background: var(--use);
		box-shadow: 0 0 0 1px var(--ink);
	}
	/* Planners draw a proposal in red. The white edge keeps it clear on any land use. */
	.plot .plan {
		width: calc(var(--plan) * var(--u));
		height: calc(var(--plan) * var(--u));
		border: 3px solid var(--red);
		box-shadow:
			0 0 0 1.5px #fff,
			inset 0 0 0 1.5px #fff;
		opacity: 0;
		transform: scale(var(--from));
		transform-origin: 0 100%;
	}
	.grown .plan {
		opacity: 1;
		transform: none;
		transition:
			transform 0.6s cubic-bezier(0.77, 0, 0.175, 1),
			opacity 0.15s;
	}
	.uses {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 0.4rem;
		margin-top: 1.75rem;
	}
	.uses button {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		min-height: 3.25rem;
		padding: 0 1rem;
		border-radius: 0.6rem;
		background: #f1f5f0;
		text-align: left;
		line-height: 1.2;
		transition:
			background-color 0.2s,
			color 0.2s,
			transform 0.16s var(--out);
	}
	.uses button:active {
		transform: scale(0.97);
	}
	.uses button[aria-pressed='true'] {
		background: var(--navy);
		color: #fff;
	}
	.uses i {
		flex: none;
		width: 1.1rem;
		height: 1.1rem;
		border-radius: 0.2rem;
		box-shadow: 0 0 0 1.5px #fff;
	}
	/* A tap should answer quickly, so these photos draw in faster than the rest */
	@media (prefers-reduced-motion: no-preference) {
		.view :global(.frame.shown .photo) {
			transition: clip-path 0.55s cubic-bezier(0.77, 0, 0.175, 1);
		}
		.view :global(.frame.shown i) {
			transition:
				left 0.55s cubic-bezier(0.77, 0, 0.175, 1),
				opacity 0.1s;
		}
	}
	.source {
		margin-top: 1.5rem;
		color: var(--grey);
		font-size: 1rem;
		line-height: 1.55;
	}
	@media (hover: hover) and (pointer: fine) {
		.uses button[aria-pressed='false']:hover {
			background: #e1e9e0;
		}
	}
	@media (max-width: 899px) {
		.change {
			grid-template-columns: minmax(0, 1fr);
			min-height: 0;
		}
		.view {
			aspect-ratio: 5 / 4;
		}
		.now-then {
			min-height: 12rem;
		}
		.plot {
			--u: 1.9px;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.grown .plan,
		.uses button {
			transition: none;
		}
	}
</style>
