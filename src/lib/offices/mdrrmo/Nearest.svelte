<script>
	import { cubicInOut } from 'svelte/easing';
	import { Tween } from 'svelte/motion';
	import { calm } from '$lib/offices/planning/reveal.js';
	import { barangays, centers, kmPerUnit, size } from './map.js';

	/** Pick a barangay on the map or in the list, and see the three closest evacuation centers */
	let picked = $state('');

	const home = $derived(barangays.find((b) => b.name === picked));
	const near = $derived(
		home
			? centers
					.map((c) => ({
						...c,
						km: Math.hypot(c.at[0] - home.at[0], c.at[1] - home.at[1]) * kmPerUnit
					}))
					.sort((a, b) => a.km - b.km)
					.slice(0, 3)
			: []
	);
	// The map moves in on the picked barangay and its three centers
	const whole = [-14, -14, size[0] + 28, size[1] + 28];
	const view = new Tween(whole, { duration: 900, easing: cubicInOut });
	const target = $derived.by(() => {
		if (!home) return whole;
		const spots = [home.at, ...near.map((c) => c.at)];
		const [xs, ys] = [0, 1].map((k) => spots.map((s) => s[k]));
		const [left, top] = [Math.min(...xs), Math.min(...ys)];
		const [wide, high] = [Math.max(...xs) - left, Math.max(...ys) - top];
		const w = Math.max(wide * 1.35, high * 1.35 * (whole[2] / whole[3]), 210);
		const h = (w * whole[3]) / whole[2];
		return [left + wide / 2 - w / 2, top + high / 2 - h / 2, w, h];
	});
	$effect(() => {
		view.set(target, { duration: calm() ? 0 : 900 });
	});
	const zoom = $derived(view.current[2] / whole[2]);
	const rank = (center) => near.findIndex((n) => n.name === center.name);
	const way = (center) =>
		`https://www.google.com/maps/dir/?api=1&destination=${center.geo.join(',')}`;
</script>

<div class="near">
	<!-- The list beside the map does the same for keyboards and screen readers -->
	<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
	<svg
		viewBox={view.current.join(' ')}
		style:--zoom={zoom}
		aria-hidden="true"
		onclick={(e) => (picked = e.target.dataset?.name ?? picked)}
	>
		{#each barangays as b, i (b.name)}
			<path class="land" class:on={b.name === picked} data-name={b.name} d={b.d} style:--i={i}>
				<title>{b.name}</title>
			</path>
		{/each}
		{#key picked}
			{#each near as c, i (c.name)}
				<path
					class="line"
					class:first={!i}
					style:--i={i}
					pathLength="1"
					d="M{home.at.join(' ')}L{c.at.join(' ')}"
				/>
			{/each}
		{/key}
		{#each centers as c, i (c.name)}
			<g
				class="center"
				class:dim={home && rank(c) < 0}
				class:first={rank(c) === 0}
				style:--i={i}
				transform="translate({c.at.join(' ')}) scale({zoom})"
			>
				<path d="M0-15 14-3v15h-28V-3z" />
			</g>
		{/each}
		{#if home}<circle class="home" cx={home.at[0]} cy={home.at[1]} r={9 * zoom} />{/if}
	</svg>
	<div class="find">
		<label>
			Where is my nearest evacuation center?
			<select bind:value={picked}>
				<option value="">Choose your barangay</option>
				{#each barangays as b (b.name)}<option>{b.name}</option>{/each}
			</select>
		</label>
		<div aria-live="polite">
			{#if home}
				{#key picked}
					<ol>
						{#each near as c, i (c.name)}
							<li style:--i={i}>
								<b>{c.name}</b>
								<span>{c.place}</span>
								<span>
									{Math.max(c.km, 0.1).toFixed(1)} km in a straight line
									<a href={way(c)} target="_blank" rel="noopener">Get directions</a>
								</span>
							</li>
						{/each}
					</ol>
				{/key}
				<p>Your barangay officials will tell you which center is open and safe.</p>
			{:else}
				<p>Or tap your barangay on the map. The yellow houses are the evacuation centers.</p>
			{/if}
		</div>
	</div>
</div>

<style>
	.near {
		display: grid;
		grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr);
		align-items: center;
		gap: 1.5rem clamp(1.25rem, 2.5vw, 2.5rem);
	}
	svg {
		width: 100%;
		border-radius: 0.4rem;
		max-height: 33rem;
	}
	.land {
		fill: #3d4885;
		stroke: #181d39;
		stroke-width: calc(2.5px * var(--zoom));
		stroke-linejoin: round;
		cursor: pointer;
		animation: land 0.5s calc(0.3s + var(--i) * 0.014s) backwards;
		transition: fill 0.25s;
	}
	@keyframes land {
		from {
			opacity: 0;
		}
	}
	.land:hover {
		fill: #5562a8;
	}
	.land.on {
		fill: #0674a8;
	}
	.line {
		fill: none;
		stroke: #fff;
		stroke-width: calc(2.5px * var(--zoom));
		opacity: 0.7;
		stroke-dasharray: 1;
		pointer-events: none;
		animation: reach 0.7s calc(var(--i) * 0.14s) cubic-bezier(0.3, 0.7, 0.2, 1) backwards;
	}
	.line.first {
		stroke: #fccb04;
		stroke-width: calc(5px * var(--zoom));
		opacity: 1;
	}
	@keyframes reach {
		from {
			stroke-dashoffset: 1;
		}
	}
	.center {
		pointer-events: none;
	}
	.center path {
		fill: #fccb04;
		stroke: #181d39;
		stroke-width: 3;
		transition:
			transform 0.4s cubic-bezier(0.3, 1.6, 0.5, 1),
			opacity 0.3s;
		animation: land 0.4s calc(1s + var(--i) * 0.06s) backwards;
	}
	.first path {
		transform: scale(1.45);
	}
	.dim path {
		opacity: 0.45;
	}
	.home {
		fill: #fff;
		stroke: #181d39;
		stroke-width: calc(3px * var(--zoom));
		pointer-events: none;
	}
	.find {
		min-height: 24.5rem;
	}
	label {
		display: grid;
		gap: 0.75rem;
		font-family: 'Saira', 'Inter', sans-serif;
		font-size: 1.375rem;
		font-weight: 600;
		line-height: 1.2;
	}
	select {
		width: 100%;
		padding: 0.75rem 2.75rem 0.75rem 0.85rem;
		appearance: none;
		border-radius: 0.4rem;
		background: #fff
			url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23181d39' stroke-width='2.5'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")
			no-repeat right 0.75rem center / 1.35rem;
		color: #181d39;
		font:
			600 1rem 'Inter',
			sans-serif;
	}
	select:focus-visible,
	a:focus-visible {
		outline: 3px solid #fccb04;
		outline-offset: 2px;
	}
	ol {
		margin-top: 0.6rem;
	}
	li {
		display: grid;
		gap: 0.1rem;
		padding: 0.7rem 0;
		border-bottom: 1px solid #46518c;
		animation: come 0.45s calc(0.15s + var(--i) * 0.12s) backwards;
	}
	@keyframes come {
		from {
			opacity: 0;
			transform: translateX(-1rem);
		}
	}
	li:first-child b {
		color: #fccb04;
	}
	b {
		font-weight: 600;
	}
	span,
	p {
		color: #d3daf0;
		font-size: 0.9375rem;
		line-height: 1.45;
	}
	a {
		margin-left: 0.6rem;
		color: #fff;
		text-decoration: underline;
		text-underline-offset: 0.2em;
	}
	a:hover {
		color: #fccb04;
	}
	p {
		margin-top: 0.85rem;
	}
	@media (prefers-reduced-motion: reduce) {
		.land,
		.line,
		.center path,
		li {
			animation: none;
			transition: none;
		}
	}
	@media (max-width: 1199px) {
		.near {
			grid-template-columns: minmax(0, 1fr);
		}
		.find {
			min-height: 0;
			order: -1;
		}
	}
</style>
