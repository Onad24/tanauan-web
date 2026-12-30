<script>
	import { onMount } from 'svelte';
	import { BARANGAYS } from './grid.js';
	import { landUseMaps } from './photos.js';
	import { calm, enter, seen, words } from './reveal.js';

	// The printed map's own colours, softened the same way as the map
	const key = [
		['Residential', '#f5f52e'],
		['Commercial', '#e11818'],
		['Institutional', '#1010dc'],
		['Tourism', '#ee9925'],
		['Industrial', '#901bbf'],
		['Agricultural', '#438b44'],
		['River buffer', '#79cc7b'],
		['Fishponds and mangrove', '#b2c7de'],
		['Rivers', '#60f1f2'],
		['Quarry', '#914024']
	];
	const names = [...BARANGAYS].sort((a, b) => a.localeCompare(b));

	let section;
	let canvas = $state();
	let stage;
	let model = $state.raw();
	let phase = $state('waiting'); // waiting, ready or failed
	let split = $state(0.5);
	let flat = $state(false);
	let barangay = $state('');
	let hover = $state({ name: '', x: 0, y: 0 });
	const showing = $derived(split > 0.97 ? '2024' : split < 0.03 ? '2034' : 'both');

	function setSplit(at, now = false) {
		split = at;
		model?.split(at, now);
	}
	function pick(name) {
		barangay = name;
		model?.choose(name);
	}
	function setFlat(on) {
		flat = on;
		model?.flat(on);
	}
	function reset() {
		pick('');
		setFlat(false);
		setSplit(0.5);
	}

	let dragging = false;
	const slideTo = (event) => {
		const box = stage.getBoundingClientRect();
		setSplit(Math.min(1, Math.max(0, (event.clientX - box.left) / box.width)), true);
	};
	const hold = (event) => {
		dragging = true;
		event.currentTarget.setPointerCapture(event.pointerId);
	};
	const slide = (event) => dragging && slideTo(event);
	const drop = () => (dragging = false);
	function keys(event) {
		const by = { ArrowLeft: -0.05, ArrowRight: 0.05 }[event.key];
		if (!by) return;
		event.preventDefault();
		setSplit(Math.min(1, Math.max(0, split + by)));
	}

	// The handle sweeps across once, to show that the two maps can be compared
	let near = $state(false);
	let toured = false;
	let tour = 0;
	const STOPS = [0.5, 0.86, 0.16, 0.5];
	const LEG = 900;
	function stopTour() {
		toured = true;
		cancelAnimationFrame(tour);
	}
	$effect(() => {
		if (!near || phase !== 'ready' || toured || calm()) return;
		toured = true;
		const begin = performance.now() + 900;
		const move = (now) => {
			const at = Math.max(0, (now - begin) / LEG);
			const leg = Math.min(STOPS.length - 2, Math.floor(at));
			const t = Math.min(1, at - leg);
			const eased = t * t * (3 - 2 * t);
			setSplit(STOPS[leg] + (STOPS[leg + 1] - STOPS[leg]) * eased, true);
			if (at < STOPS.length - 1) tour = requestAnimationFrame(move);
		};
		tour = requestAnimationFrame(move);
	});

	onMount(() => {
		let gone = false;
		// The two maps are large, so they load only when the reader gets near
		const watch = new IntersectionObserver(
			async ([entry]) => {
				if (!entry.isIntersecting) return;
				watch.disconnect();
				try {
					const { createMapModel } = await import('./mapModel.js');
					if (gone) return;
					model = createMapModel(canvas, landUseMaps, {
						still: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
						onPick: (name) => pick(name === barangay ? '' : name),
						onHover(name, event) {
							hover = { name, x: event?.offsetX ?? 0, y: event?.offsetY ?? 0 };
						}
					});
					await model.ready;
					phase = 'ready';
				} catch {
					phase = 'failed';
				}
			},
			{ rootMargin: '900px 0px' }
		);
		watch.observe(section);
		return () => {
			gone = true;
			cancelAnimationFrame(tour);
			watch.disconnect();
			model?.destroy();
		};
	});
</script>

<section class="maps" id="maps" bind:this={section}>
	<header>
		<h2 use:words>See the plan on the map</h2>
		<p use:enter={{ delay: 250 }}>
			These are the office's official land use maps. Slide the handle to compare today with the
			proposed plan, or tap a barangay to look closer.
		</p>
	</header>

	<div class="desk">
		<div
			class="stage"
			bind:this={stage}
			use:enter={{ look: 'unroll', time: 1100 }}
			use:seen={() => (near = true)}
			onpointerdowncapture={stopTour}
			onkeydowncapture={stopTour}
			role="presentation"
		>
			{#if phase === 'failed'}
				<img
					class="fallback"
					src="/images/offices/planning/land-use-{showing === '2024' ? 2024 : 2034}.webp"
					alt="{showing === '2024' ? 'Existing' : 'Proposed'} land use map of Tanauan"
				/>
			{:else}
				<canvas
					bind:this={canvas}
					class:ready={phase === 'ready'}
					class:pointing={hover.name}
					aria-hidden="true"
				></canvas>
				{#if phase === 'waiting'}<p class="loading">Loading the maps</p>{/if}
				{#if hover.name}
					<span class="name" style:left="{hover.x}px" style:top="{hover.y}px">{hover.name}</span>
				{/if}
				<span class="tag left" class:off={showing === '2034'}>2024 today</span>
				<span class="tag right" class:off={showing === '2024'}>2034 plan</span>
				<div
					class="handle"
					style:left="clamp(1.5rem, {split * 100}%, 100% - 1.5rem)"
					role="slider"
					tabindex="0"
					aria-label="Compare the 2024 map with the 2034 plan"
					aria-valuemin="0"
					aria-valuemax="100"
					aria-valuenow={Math.round(split * 100)}
					aria-valuetext="{Math.round(split * 100)}% of the view shows 2024"
					onpointerdown={hold}
					onpointermove={slide}
					onpointerup={drop}
					onpointercancel={drop}
					onkeydown={keys}
				>
					<span
						><svg viewBox="0 0 24 24" aria-hidden="true"
							><path d="M9 6l-6 6 6 6M15 6l6 6-6 6" /></svg
						></span
					>
				</div>
				<div class="tools">
					<button aria-label="Zoom in" onclick={() => model?.zoomBy(1.5)}
						><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" /></svg></button
					>
					<button aria-label="Zoom out" onclick={() => model?.zoomBy(1 / 1.5)}
						><svg viewBox="0 0 24 24"><path d="M5 12h14" /></svg></button
					>
					<button aria-label="Turn the map" onclick={() => model?.turnBy(Math.PI / 4)}
						><svg viewBox="0 0 24 24"><path d="M19.5 12a7.5 7.5 0 1 1-2.6-5.7M17.5 2.8v4h-4" /></svg
						></button
					>
				</div>
			{/if}
		</div>

		<div
			class="panel"
			use:enter={{ each: '.choice, .find, li, .reset, p', gap: 45 }}
			onpointerdowncapture={stopTour}
			onkeydowncapture={stopTour}
			role="presentation"
		>
			<div class="choice" role="group" aria-label="Which map to show">
				<button aria-pressed={showing === '2024'} onclick={() => setSplit(1)}>2024</button>
				<button aria-pressed={showing === 'both'} onclick={() => setSplit(0.5)}>Compare</button>
				<button aria-pressed={showing === '2034'} onclick={() => setSplit(0)}>2034</button>
			</div>
			<div class="choice two" role="group" aria-label="How to look at the map">
				<button aria-pressed={!flat} onclick={() => setFlat(false)}>3D view</button>
				<button aria-pressed={flat} onclick={() => setFlat(true)}>From above</button>
			</div>
			<label class="find">
				Barangay
				<select value={barangay} onchange={(e) => pick(e.currentTarget.value)}>
					<option value="">All of Tanauan</option>
					{#each names as name (name)}<option value={name}>{name}</option>{/each}
				</select>
			</label>
			<ul>
				{#each key as [label, color] (label)}
					<li><i style:background={color}></i>{label}</li>
				{/each}
			</ul>
			<button class="reset" onclick={reset}>Start over</button>
			<p>
				Open the full map:
				<a href="/images/offices/planning/land-use-2024.webp" target="_blank">existing, 2024</a> or
				<a href="/images/offices/planning/land-use-2034.webp" target="_blank">proposed, 2025–2034</a
				>
			</p>
		</div>
	</div>
</section>

<style>
	.maps {
		padding: clamp(4rem, 9vw, 8rem) clamp(1.25rem, 4.5vw, 5rem);
		background: #e6eaf1;
		color: #181d39;
		scroll-margin-top: 3rem;
	}
	header {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-end;
		justify-content: space-between;
		gap: 1.25rem 4rem;
	}
	h2 {
		max-width: 13ch;
		font-size: clamp(2.2rem, 4.6vw, 4.5rem);
		font-weight: 600;
		line-height: 1;
		letter-spacing: -0.025em;
	}
	header p {
		max-width: 27rem;
		font-size: 1.0625rem;
		line-height: 1.6;
	}
	.desk {
		display: grid;
		grid-template-columns: minmax(0, 1fr) 17rem;
		gap: 2.5rem;
		margin-top: 2.5rem;
	}
	.stage {
		position: relative;
		height: min(46rem, 84vh);
		min-height: 30rem;
		overflow: hidden;
		background: #f7f8fb;
	}
	canvas {
		display: block;
		width: 100%;
		height: 100%;
		cursor: grab;
		opacity: 0;
		touch-action: pan-y;
		transition: opacity 0.6s;
	}
	canvas.ready {
		opacity: 1;
	}
	canvas.pointing {
		cursor: pointer;
	}
	canvas:active {
		cursor: grabbing;
	}
	.fallback {
		width: 100%;
		height: 100%;
		object-fit: contain;
	}
	.loading {
		position: absolute;
		inset: 0;
		display: grid;
		place-items: center;
	}
	.name {
		position: absolute;
		z-index: 2;
		padding: 0.3rem 0.7rem;
		border-radius: 0.3rem;
		background: #181d39;
		color: #fff;
		font-size: var(--tiny);
		font-weight: 600;
		pointer-events: none;
		transform: translate(0.9rem, -2.2rem);
		white-space: nowrap;
	}
	.tag {
		position: absolute;
		top: 1.1rem;
		font-size: 1.125rem;
		font-weight: 600;
		pointer-events: none;
		transition: opacity 0.3s;
	}
	.left {
		left: 1.25rem;
	}
	.right {
		right: 1.25rem;
	}
	.off {
		opacity: 0;
	}
	.handle {
		position: absolute;
		top: 0;
		bottom: 0;
		width: 3rem;
		margin-left: -1.5rem;
		cursor: ew-resize;
		outline: 0;
		touch-action: none;
	}
	.handle::before {
		position: absolute;
		inset: 0 calc(50% - 1px);
		background: #181d39;
		content: '';
	}
	.handle span {
		position: absolute;
		bottom: 1.5rem;
		left: 0;
		display: grid;
		width: 3rem;
		height: 3rem;
		place-items: center;
		border-radius: 50%;
		background: #fccb04;
	}
	.handle:focus-visible span {
		outline: 3px solid var(--blue);
		outline-offset: 3px;
	}
	svg {
		width: 1.4rem;
		fill: none;
		stroke: #181d39;
		stroke-linecap: round;
		stroke-linejoin: round;
		stroke-width: 2;
	}
	.tools {
		position: absolute;
		right: 1.25rem;
		bottom: 1.25rem;
		display: grid;
		gap: 1px;
		border-radius: 0.4rem;
		overflow: hidden;
		background: #c9d0df;
	}
	.tools button {
		display: grid;
		width: 2.75rem;
		height: 2.75rem;
		place-items: center;
		background: #fff;
	}
	.tools button:hover {
		background: #e6eaf1;
	}
	.panel {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}
	.choice {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		border-radius: 0.4rem;
		overflow: hidden;
		background: #fff;
	}
	.two {
		grid-template-columns: 1fr 1fr;
	}
	.choice button {
		min-height: 2.75rem;
		font-weight: 600;
		transition: background 0.2s;
	}
	.choice button:hover {
		background: #d5dcea;
	}
	.choice button[aria-pressed='true'] {
		background: #181d39;
		color: #fff;
	}
	.find {
		font-weight: 600;
	}
	select {
		display: block;
		width: 100%;
		min-height: 2.75rem;
		margin-top: 0.35rem;
		padding: 0 2.2rem 0 0.75rem;
		border: 0;
		border-radius: 0.4rem;
		background-color: #fff;
		box-shadow: inset 0 0 0 1.5px var(--line);
		font-weight: 400;
	}
	ul {
		display: grid;
		gap: 0.45rem;
		margin-top: 0.5rem;
	}
	li {
		display: flex;
		align-items: center;
		gap: 0.7rem;
		font-size: var(--small);
	}
	li i {
		width: 1rem;
		height: 1rem;
		flex: none;
	}
	.reset {
		align-self: flex-start;
		min-height: 2.75rem;
		font-weight: 600;
		text-decoration: underline;
		text-underline-offset: 0.25em;
	}
	.panel p {
		margin-top: auto;
		font-size: var(--tiny);
		line-height: 1.6;
	}
	.panel a {
		color: #075f8a;
		text-decoration: underline;
		text-underline-offset: 0.2em;
	}
	button:focus-visible,
	select:focus-visible {
		outline: 3px solid var(--blue);
		outline-offset: -3px;
	}
	@media (max-width: 899px) {
		.desk {
			grid-template-columns: minmax(0, 1fr);
			gap: 1.25rem;
		}
		.stage {
			height: 118vw;
			min-height: 0;
			max-height: 78vh;
			margin-inline: -1.25rem;
		}
		ul {
			grid-template-columns: 1fr 1fr;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		canvas {
			transition: none;
		}
	}
</style>
