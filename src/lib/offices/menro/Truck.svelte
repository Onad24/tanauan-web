<script>
	import { onMount } from 'svelte';
	import { today, weekday } from '$lib/offices/health/week.js';
	import { barangays, week } from './content.js';

	/** Pick a barangay and the truck drives to the next day it passes there. */
	let { request } = $props();
	const KEY = 'menro-barangay';
	let place = $state('Canramos');
	let now = $state(null); // 0 is Monday; known only in the browser

	const days = $derived(
		week.map(({ day, stops }) => ({
			day,
			areas: stops.filter(([name]) => name === place).map(([, area]) => area)
		}))
	);
	// Counting from today, the first day with a stop
	const ahead = $derived(
		[0, 1, 2, 3, 4, 5, 6].find((k) => days[((now ?? 0) + k) % 7].areas.length)
	);
	const next = $derived(((now ?? 0) + ahead) % 7);
	const say = $derived(now === null || ahead > 1 ? days[next].day : ahead ? 'Tomorrow' : 'Today');

	onMount(() => {
		now = (weekday(today()) + 6) % 7;
		try {
			const saved = localStorage.getItem(KEY);
			if (barangays.includes(saved)) place = saved;
		} catch {
			// The finder still works when the browser blocks storage
		}
	});
	function keep() {
		try {
			localStorage.setItem(KEY, place);
		} catch {
			// Nothing to do: the choice lasts until the page closes
		}
	}
</script>

<div class="finder">
	<label for="truck-place">When does the garbage truck pass?</label>
	<div class="pick">
		<select id="truck-place" bind:value={place} onchange={keep}>
			{#each barangays as name (name)}<option>{name}</option>{/each}
		</select>
	</div>
	<p class="next" aria-live="polite">
		Next pick-up in {place}: {#key say + place}<strong>{say}</strong>{/key}
	</p>

	<div class="street" style:--at={next} aria-hidden="true">
		{#each days as { day, areas }, i (day)}
			<div class="house" class:on={areas.length} class:next={i === next} style:--i={i}>
				<svg viewBox="0 0 80 96">
					<path class="roof" d="M4 40L40 {14 + (i % 3) * 5}l36 26z" />
					<path class="wall" d="M12 40h56v52H12z" />
					<path class="light" d="M20 50h15v14H20z" />
					<path class="door" d="M46 58h14v34H46z" />
				</svg>
				<span class="bin"></span>
			</div>
		{/each}
		<svg class="truck" viewBox="0 0 120 64">
			<path fill="#7cc7ea" d="M2 8h76l6 8v34H2z" />
			<path fill="#055a83" d="M14 8h5v42h-5zM34 8h5v42h-5zM54 8h5v42h-5z" />
			<path fill="#fff" d="M84 18h18l14 16v16H84z" />
			<path fill="#181d39" d="M90 23h10l9 11H90z" />
			<path fill="#fccb04" d="M112 40h5v6h-5zM0 44h118v7H0z" />
			<g class="wheel"
				><circle cx="24" cy="52" r="11" fill="#063a58" /><path
					stroke="#cdd6e6"
					stroke-width="3"
					d="M24 46v12M18 52h12"
				/></g
			>
			<g class="wheel"
				><circle cx="96" cy="52" r="11" fill="#063a58" /><path
					stroke="#cdd6e6"
					stroke-width="3"
					d="M96 46v12M90 52h12"
				/></g
			>
		</svg>
	</div>
	<ol class="days" aria-label="Truck days in {place}">
		{#each days as { day, areas }, i (day)}
			<li class:on={areas.length} class:now={i === now}>
				<abbr title={day}>{day.slice(0, 3)}</abbr>
				{#if areas.length}<span class="sr">Truck passes</span>{/if}
			</li>
		{/each}
	</ol>
	<dl>
		{#each days.filter((d) => d.areas.length) as { day, areas } (place + day)}
			<div>
				<dt>{day}</dt>
				<dd>{areas.map((a) => a ?? 'Whole barangay').join(', ')}</dd>
			</div>
		{/each}
	</dl>
	<p class="tip">
		Put your sorted garbage outside on that day. Not on the route?
		<button onclick={request}>Ask for a pick-up</button>
	</p>
</div>

<style>
	label {
		font-family: 'Saira', 'Inter', sans-serif;
		font-size: 1.375rem;
		font-weight: 600;
	}
	.pick {
		position: relative;
		max-width: 22rem;
		margin-top: 0.75rem;
	}
	.pick::after {
		content: '';
		position: absolute;
		top: 50%;
		right: 1.1rem;
		width: 0.6rem;
		height: 0.6rem;
		border: solid #181d39;
		border-width: 0 2px 2px 0;
		transform: translateY(-70%) rotate(45deg);
		pointer-events: none;
	}
	select {
		width: 100%;
		padding: 0.75rem 2.5rem 0.75rem 1rem;
		border: 0;
		border-radius: 0.4rem;
		appearance: none;
		background: #fff;
		color: #181d39;
		font-weight: 600;
		cursor: pointer;
	}
	select:focus-visible,
	button:focus-visible {
		outline: 3px solid #fccb04;
		outline-offset: 3px;
	}
	.next {
		margin-top: 0.9rem;
	}
	strong {
		display: inline-block;
		color: #fccb04;
		font-family: 'Saira', 'Inter', sans-serif;
		font-size: 1.375rem;
		font-weight: 600;
		animation: pop 0.5s cubic-bezier(0.3, 1.6, 0.5, 1);
	}
	@keyframes pop {
		from {
			opacity: 0;
			transform: translateY(0.6rem);
		}
	}
	/* One house for each day of the week */
	.street {
		position: relative;
		display: grid;
		grid-template-columns: repeat(7, 1fr);
		margin-top: 1rem;
		padding-bottom: 3.4rem;
		overflow: hidden;
	}
	.street::after {
		content: '';
		position: absolute;
		inset: auto 0 0;
		height: 2.1rem;
		background: linear-gradient(90deg, #9fb8ca 50%, #0000 0) 0 50% / 2.5rem 2px repeat-x #1a73a3;
	}
	.house {
		position: relative;
		padding: 0 8%;
	}
	.house svg {
		display: block;
		width: 100%;
	}
	.roof {
		fill: #2a83b1;
	}
	.wall {
		fill: #1a73a3;
	}
	.light,
	.door {
		fill: #181d39;
	}
	.roof,
	.wall,
	.light {
		transition: fill 0.4s calc(var(--i) * 45ms);
	}
	.on .roof {
		fill: #7cc7ea;
	}
	.on .wall {
		fill: #dbe4f0;
	}
	.on .light {
		fill: #fccb04;
	}
	.bin {
		position: absolute;
		right: 6%;
		bottom: -0.55rem;
		width: 22%;
		aspect-ratio: 0.8;
		border-top: 3px solid #fff;
		border-radius: 0 0 0.2rem 0.2rem;
		background: #fccb04;
		opacity: 0;
		transform: translateY(-1.4rem) scale(0.4);
		transition:
			opacity 0.2s,
			transform 0.45s calc(var(--i) * 45ms) cubic-bezier(0.3, 1.7, 0.5, 1);
	}
	.on .bin {
		opacity: 1;
		transform: none;
	}
	.truck {
		position: absolute;
		z-index: 1;
		bottom: 0.55rem;
		left: calc((var(--at) + 0.5) * 100% / 7);
		width: clamp(4rem, 15%, 6.5rem);
		transform: translateX(-50%);
		transition: left 1.3s cubic-bezier(0.45, 0, 0.2, 1);
		animation: arrive 1.5s cubic-bezier(0.2, 0.7, 0.2, 1);
	}
	@keyframes arrive {
		from {
			left: -15%;
		}
	}
	.wheel {
		transform-box: fill-box;
		transform-origin: 50% 50%;
		transform: rotate(calc(var(--at) * 400deg));
		transition: transform 1.3s cubic-bezier(0.45, 0, 0.2, 1);
	}
	.days {
		display: grid;
		grid-template-columns: repeat(7, 1fr);
		margin-top: 0.5rem;
		color: #d0e4f0;
		text-align: center;
	}
	abbr {
		text-decoration: none;
	}
	.days .on {
		color: #fff;
		font-weight: 600;
	}
	.now abbr {
		padding-bottom: 0.15rem;
		border-bottom: 3px solid #fccb04;
	}
	.sr {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip-path: inset(50%);
	}
	dl {
		min-height: 6.4rem;
		margin-top: 1rem;
		border-top: 1px solid #4a9cc6;
	}
	dl div {
		display: grid;
		grid-template-columns: 7rem minmax(0, 1fr);
		padding: 0.4rem 0;
		line-height: 1.4;
	}
	dt {
		font-weight: 600;
	}
	dd {
		color: #d3e7f2;
	}
	.tip {
		color: #d3e7f2;
		line-height: 1.6;
	}
	button {
		color: #fff;
		font-weight: 600;
		text-decoration: underline;
		text-underline-offset: 0.25em;
		cursor: pointer;
	}
	button:hover {
		color: #fccb04;
	}
	@media (prefers-reduced-motion: reduce) {
		.truck,
		strong {
			animation: none;
		}
		.truck,
		.wheel,
		.bin,
		.roof,
		.wall,
		.light {
			transition: none;
		}
	}
	@media (max-width: 599px) {
		.days {
			font-size: 0.9375rem;
		}
	}
</style>
