<script>
	import { onMount } from 'svelte';
	import { BARANGAYS } from './grid.js';

	let { title, tagline } = $props();

	// Far enough apart to tell with every kind of color blindness
	const uses = [
		{ id: 'homes', label: 'Residential', color: '#fccb04' },
		{ id: 'shops', label: 'Commercial', color: '#d9503f' },
		{ id: 'public', label: 'Institutional', color: '#1f54c8' },
		{ id: 'industry', label: 'Industrial', color: '#a974e5' },
		{ id: 'tourism', label: 'Tourism', color: '#f58a1f' },
		{ id: 'farmland', label: 'Agricultural', color: '#214c32' },
		{ id: 'fishponds', label: 'Fishponds', color: '#93bccb' }
	];
	const names = [...BARANGAYS].sort((a, b) => a.localeCompare(b));

	let canvas;
	let label = $state();
	let model = $state();
	let failed = $state(false);
	let plan = $state(false);
	let shown = $state('');
	let barangay = $state('');
	let hover = $state({ name: '', x: 0, y: 0 });

	const gains = $derived(model && barangay ? model.gains(barangay) : []);
	const gainText = $derived.by(() => {
		const words = gains.map((use) => uses.find((u) => u.id === use).label.toLowerCase());
		return new Intl.ListFormat('en', { type: 'conjunction' }).format(words);
	});

	function setPlan(on) {
		plan = on;
		model?.showPlan(on);
	}
	function pick(name) {
		barangay = name;
		model?.choose(name);
	}
	function show(id) {
		shown = shown === id ? '' : id;
		model?.highlight(shown);
	}

	onMount(() => {
		const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let gone = false;
		let opening;
		import('./townModel.js')
			.then(({ createTownModel }) => {
				if (gone) return;
				model = createTownModel(canvas, {
					still,
					onLabel(x, y) {
						if (label) label.style.transform = `translate(${x}px, ${y}px)`;
					},
					onHover(name, event) {
						hover = { name, x: event?.offsetX ?? 0, y: event?.offsetY ?? 0 };
					},
					onPick: pick
				});
				if (plan) model.showPlan(true);
				if (barangay) model.choose(barangay);
				// The model rises as it is today, then shows the plan once
				if (!still) opening = setTimeout(() => !plan && setPlan(true), 2600);
			})
			.catch(() => (failed = true));
		return () => {
			gone = true;
			clearTimeout(opening);
			model?.destroy();
		};
	});
</script>

<section class="table">
	<div class="top">
		<div class="stage">
			<canvas
				bind:this={canvas}
				class:hidden={failed}
				class:pointing={hover.name}
				aria-hidden="true"
			></canvas>
			{#if failed}
				<img
					class="flat"
					src="/images/offices/planning/land-use-{plan ? 2034 : 2024}.webp"
					alt="{plan ? 'Proposed' : 'Existing'} land use map of Tanauan"
				/>
			{/if}
			{#if hover.name && hover.name !== barangay}
				<span class="name follow" style:left="{hover.x}px" style:top="{hover.y}px"
					>{hover.name}</span
				>
			{/if}
			{#if barangay && model}
				<span class="anchor" bind:this={label}><span class="name picked">{barangay}</span></span>
			{/if}
		</div>

		<div class="words">
			<h1>{title}</h1>
			<p class="tagline">{tagline}</p>
			<div class="actions">
				<a class="main" href="#clearance">Get a zoning clearance</a>
				<a class="plain" href="#visit">Visit the office</a>
			</div>
		</div>
	</div>
	<div class="controls">
		<div class="years" role="group" aria-label="Which map to show">
			<span class="slider" class:right={plan} aria-hidden="true"></span>
			<button aria-pressed={!plan} onclick={() => setPlan(false)}>
				<strong>2024</strong> Tanauan today
			</button>
			<button aria-pressed={plan} onclick={() => setPlan(true)}>
				<strong>2034</strong> Proposed plan
			</button>
		</div>
		<label class="find">
			<span>Find your barangay</span>
			<select value={barangay} onchange={(e) => pick(e.currentTarget.value)}>
				<option value="">All of Tanauan</option>
				{#each names as name (name)}<option value={name}>{name}</option>{/each}
			</select>
		</label>
		<div class="uses" role="group" aria-label="Show one land use">
			{#each uses as use (use.id)}
				<button aria-pressed={shown === use.id} onclick={() => show(use.id)}>
					<i style:background={use.color}></i>{use.label}
				</button>
			{/each}
		</div>
		<p class="note" aria-live="polite">
			{#if barangay && gains.length}
				In {barangay}, the proposed map sets aside more land for {gainText} use.
			{:else if barangay}
				In {barangay}, the proposed map shows little change.
			{:else}
				Drag to turn the model, or tap a barangay. Building heights are only for show.
			{/if}
		</p>
	</div>
</section>

<style>
	.table {
		position: relative;
		display: flex;
		flex-direction: column;
		min-height: calc(100svh - 84px);
		overflow: hidden;
		background: var(--field);
	}
	.top {
		position: relative;
		display: flex;
		flex: 1;
		flex-direction: column;
	}
	.stage {
		position: absolute;
		inset: 0;
	}
	canvas {
		width: 100%;
		height: 100%;
		cursor: grab;
		touch-action: pan-y;
	}
	canvas:active {
		cursor: grabbing;
	}
	canvas.pointing {
		cursor: pointer;
	}
	.hidden {
		display: none;
	}
	.flat {
		position: absolute;
		top: 14%;
		right: 3%;
		width: 58%;
	}
	.name {
		padding: 0.25rem 0.7rem;
		border-radius: 0.3rem;
		background: #fff;
		color: #181d39;
		font-size: 0.9375rem;
		font-weight: 600;
		white-space: nowrap;
	}
	.follow {
		position: absolute;
		transform: translate(0.9rem, -2.2rem);
		pointer-events: none;
	}
	.anchor {
		position: absolute;
		top: 0;
		left: 0;
		pointer-events: none;
	}
	.picked {
		position: absolute;
		background: #fccb04;
		font-size: 1rem;
		transform: translate(-50%, -100%);
	}
	.words {
		position: relative;
		max-width: 36rem;
		margin: auto 0;
		padding: 2rem 0 2rem clamp(1.25rem, 4.5vw, 5rem);
		pointer-events: none;
	}
	.words a {
		pointer-events: auto;
	}
	h1 {
		font-size: clamp(2.5rem, 4.7vw, 4.75rem);
		font-weight: 600;
		line-height: 0.98;
		letter-spacing: -0.025em;
		text-wrap: balance;
	}
	.tagline {
		color: var(--text);
		max-width: 27rem;
		margin-top: 1.4rem;
		font-size: 1.0625rem;
		line-height: 1.6;
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
		margin-top: 2rem;
	}
	.actions a {
		padding: 0.95rem 1.4rem;
		border-radius: 0.4rem;
		font-weight: 600;
	}
	.main {
		background: #fccb04;
		color: #181d39;
	}
	.main:hover {
		background: #ffe06a;
	}
	.plain {
		box-shadow: inset 0 0 0 1.5px var(--shield);
	}
	.plain:hover {
		background: var(--navy);
		color: #fff;
	}
	.controls {
		position: relative;
		display: grid;
		grid-template-columns: auto auto 1fr;
		align-items: center;
		gap: 0.9rem 1.75rem;
		padding: 1.1rem clamp(1.25rem, 4.5vw, 5rem) 1.2rem;
		border-bottom: 5px solid var(--gold);
		background: var(--shield);
		color: #fff;
	}
	.years {
		position: relative;
		display: grid;
		grid-template-columns: 1fr 1fr;
		border-radius: 0.5rem;
		background: var(--shield-deep);
	}
	.years button {
		position: relative;
		padding: 0.6rem 1.15rem;
		font-size: 0.9375rem;
		text-align: left;
		transition: color 0.3s;
	}
	.years strong {
		display: block;
		font-family: 'Saira', sans-serif;
		font-size: 1.6rem;
		font-weight: 600;
		line-height: 1.05;
	}
	.years button[aria-pressed='true'] {
		color: #181d39;
	}
	.slider {
		position: absolute;
		inset: 0 50% 0 0;
		border-radius: 0.5rem;
		background: #fccb04;
		transition: transform 0.45s cubic-bezier(0.3, 0.9, 0.3, 1);
	}
	.slider.right {
		transform: translateX(100%);
	}
	.find span {
		display: block;
		margin-bottom: 0.25rem;
		font-size: 0.9375rem;
	}
	.find select {
		min-width: 12rem;
		padding: 0.5rem 2.2rem 0.5rem 0.75rem;
		border: 0;
		border-radius: 0.4rem;
		background-color: #fff;
		color: #181d39;
		font-size: 1rem;
	}
	.uses {
		display: flex;
		flex-wrap: wrap;
		gap: 0.15rem 0.1rem;
	}
	.uses button {
		display: flex;
		align-items: center;
		gap: 0.4rem;
		min-height: 2.2rem;
		padding: 0 0.55rem;
		border-radius: 0.4rem;
		font-size: 0.9375rem;
	}
	.uses button:hover {
		background: var(--shield-deep);
	}
	.uses button[aria-pressed='true'] {
		background: #fff;
		color: #181d39;
	}
	.uses i {
		width: 0.8rem;
		height: 0.8rem;
		box-shadow: 0 0 0 1.5px #fff;
	}
	.note {
		grid-column: 1 / -1;
		color: var(--soft);
		font-size: 0.9375rem;
	}
	button:focus-visible,
	a:focus-visible,
	select:focus-visible {
		outline: 3px solid var(--navy);
		outline-offset: 3px;
	}
	.controls :is(button, select):focus-visible {
		outline-color: #fff;
	}

	/* The title comes up over the model, then the controls */
	h1,
	.tagline,
	.actions,
	.controls > * {
		animation: up 0.9s cubic-bezier(0.2, 0.8, 0.25, 1) both;
	}
	.tagline {
		animation-delay: 0.14s;
	}
	.actions {
		animation-delay: 0.26s;
	}
	.controls > * {
		animation-delay: 0.42s;
	}
	.controls > :nth-child(2) {
		animation-delay: 0.5s;
	}
	.controls > :nth-child(n + 3) {
		animation-delay: 0.58s;
	}
	@keyframes up {
		from {
			opacity: 0;
			transform: translateY(2.4rem);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		h1,
		.tagline,
		.actions,
		.controls > * {
			animation: none;
		}
	}
	@media (max-width: 1199px) {
		.controls {
			grid-template-columns: auto 1fr;
		}
		.uses {
			grid-column: 1 / -1;
		}
	}
	@media (min-width: 900px) and (max-width: 1199px) {
		.words {
			max-width: 42vw;
		}
	}
	@media (max-width: 899px) {
		.table {
			min-height: 0;
		}
		.words {
			margin: 0;
			padding: 1.75rem 1.25rem 0;
		}
		.stage {
			position: relative;
			inset: auto;
			order: 1;
			height: min(104vw, 62svh);
		}
		.flat {
			inset: 0;
			width: 100%;
			height: 100%;
			object-fit: contain;
		}
		.controls {
			order: 2;
			grid-template-columns: 1fr;
			padding: 1.1rem 1.25rem 1.4rem;
		}
		.find select {
			width: 100%;
		}
		.uses button {
			min-height: 2.75rem;
		}
	}
	@media (max-width: 599px) {
		.tagline {
			margin-top: 1rem;
			font-size: 1rem;
		}
		.actions {
			gap: 0.5rem;
			margin-top: 1.25rem;
		}
		.actions a {
			padding: 0.8rem 0.85rem;
			font-size: 0.9375rem;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.slider {
			transition: none;
		}
	}
</style>
