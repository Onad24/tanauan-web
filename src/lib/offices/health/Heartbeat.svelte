<script>
	import { DAYS, nextDay, sayDate, today, weekday } from './week.js';

	/** A heartbeat across the week. It beats on the days a service is open. */
	let { pick } = $props();

	const YAKAP = 'You must be enrolled in PhilHealth YAKAP with the Tanauan Health Office.';
	const services = [
		{ name: 'Check-up', days: [1, 3], when: 'Mondays and Wednesdays', opens: 'check-up' },
		{ name: 'Health card', days: [2, 4], when: 'Tuesdays and Thursdays', opens: 'health-card' },
		{ name: 'Medical certificate', days: [2, 4], when: 'Tuesdays and Thursdays', opens: 'work' },
		{ name: 'Prenatal care', days: [2], when: 'Every Tuesday' },
		{ name: 'Baby vaccines', days: [3], when: 'Every Wednesday' },
		{
			name: 'Family planning',
			days: [5],
			third: true,
			when: 'Every third Friday of the month',
			note: 'In June 2026 the office moved this to the Tanauan Super Health Center in Barangay Malaguicay, 8 am to 12 noon. Ask your midwife before you go.'
		},
		{
			name: 'Schistosomiasis medicine',
			days: [3],
			when: 'Every Wednesday',
			note: 'Barangays where it is common follow their own schedule.'
		},
		{ name: 'Pharmacy', days: [1, 2, 3, 4, 5], when: 'Every day the office is open', note: YAKAP }
	];

	let picked = $state(0);
	let day = $state(0); // a day picked from the line, or 0
	const service = $derived(services[picked]);
	const beats = $derived(day ? [day] : service.days);
	const now = today();
	const next = $derived(nextDay(service, now));

	const BEAT = 'h26l6-9 6 9h7l5 9 9-68 10 91 7-32h8l7-12 8 12h1';
	const line = $derived(
		'M0 80' + DAYS.map((_, i) => (beats.includes(i + 1) ? BEAT : 'h100')).join('')
	);
	const open = (item, on) => item.days.includes(on);

	function pickDay(on) {
		day = day === on ? 0 : on;
	}
</script>

<div class="heart">
	<h2>What day should you come?</h2>
	<div class="week">
		{#key line}
			<svg viewBox="0 0 500 120" preserveAspectRatio="none" aria-hidden="true">
				<path class="faint" d={line} />
				<path class="line" d={line} />
			</svg>
		{/key}
		{#each DAYS as name, i (name)}
			<button
				class="day"
				class:on={beats.includes(i + 1)}
				aria-pressed={day === i + 1}
				onclick={() => pickDay(i + 1)}
			>
				<span aria-hidden="true">{name.slice(0, 3)}</span><span class="sr-only">{name}</span>
				{#if weekday(now) === i + 1}<small>Today</small>{/if}
			</button>
		{/each}
	</div>
	<div class="services" role="group" aria-label="Services">
		{#each services as item, i (item.name)}
			<button
				aria-pressed={!day && picked === i}
				class:closed={day && !open(item, day)}
				onclick={() => {
					picked = i;
					day = 0;
				}}>{item.name}</button
			>
		{/each}
	</div>
	<div class="answer" aria-live="polite">
		{#if day}
			<p>
				<strong>{DAYS[day - 1]}</strong>
				{services
					.filter((item) => open(item, day))
					.map((item) => (item.third ? `${item.name} (third Friday only)` : item.name))
					.join(', ')}
			</p>
		{:else}
			<p>
				<strong>{service.when}</strong>
				{next === now ? 'Open today' : `Next on ${sayDate(next)}`}, unless it is a holiday.
				{service.note ?? ''}
			</p>
			{#if service.opens}
				<button class="bring" onclick={() => pick(service.opens)}>See what to bring</button>
			{/if}
		{/if}
	</div>
</div>

<style>
	h2 {
		font-size: 1.375rem;
		font-weight: 600;
	}
	.week {
		position: relative;
		display: grid;
		grid-template-columns: repeat(5, minmax(0, 1fr));
		margin-top: 0.75rem;
	}
	svg {
		position: absolute;
		inset: 0 0 auto;
		width: 100%;
		height: 9rem;
		pointer-events: none;
	}
	path {
		fill: none;
		stroke-width: 2.5;
		stroke-linejoin: round;
		vector-effect: non-scaling-stroke;
	}
	.faint {
		stroke: #4a9cc6;
	}
	.line {
		stroke: #fccb04;
		animation: beat 1.3s cubic-bezier(0.4, 0.1, 0.3, 1) backwards;
	}
	@keyframes beat {
		/* Drawn from the left. The box reaches past the line so its peaks are not cut. */
		from {
			clip-path: inset(-20% 100% -20% 0);
		}
		to {
			clip-path: inset(-20% -5% -20% 0);
		}
	}
	.day {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: flex-end;
		height: 12.75rem;
		padding-bottom: 0.5rem;
		border-radius: 0.4rem;
		color: #d0e4f0;
		font-weight: 600;
		cursor: pointer;
		transition:
			background 0.25s,
			color 0.25s;
	}
	/* The word "Today" hangs under the line without moving the other days */
	.day small {
		position: absolute;
		bottom: -1.15rem;
		color: #fff;
		font-size: 0.9375rem;
		font-weight: 500;
	}
	.day.on {
		color: #fff;
	}
	.day:hover,
	.day[aria-pressed='true'] {
		background: #084c73;
		color: #fff;
	}
	button:focus-visible {
		outline: 3px solid #fff;
		outline-offset: 2px;
	}
	.services {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		margin-top: 2rem;
	}
	.services button {
		padding: 0.55rem 0.95rem;
		border-radius: 0.4rem;
		background: #084c73;
		font-size: 0.9375rem;
		font-weight: 500;
		cursor: pointer;
		transition:
			background 0.25s,
			color 0.25s,
			opacity 0.25s;
	}
	.services button:hover {
		background: #2a83b1;
	}
	.services [aria-pressed='true'],
	.services [aria-pressed='true']:hover {
		background: #fff;
		color: #181d39;
	}
	/* Not offered on the chosen day */
	.services .closed {
		box-shadow: inset 0 0 0 1px #6db4d6;
		background: transparent;
		color: #d0e4f0;
	}
	.answer {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		gap: 1rem 2rem;
		min-height: 7.5rem;
		margin-top: 1.25rem;
	}
	p {
		max-width: 32rem;
		color: #d3e7f2;
		line-height: 1.5;
	}
	strong {
		display: block;
		color: #fff;
		font-family: 'Saira', 'Inter', sans-serif;
		font-size: 1.5rem;
		font-weight: 600;
		line-height: 1.3;
	}
	.bring {
		flex: none;
		padding: 0.6rem 0;
		color: #fccb04;
		font-weight: 600;
		text-decoration: underline;
		text-underline-offset: 0.3em;
		cursor: pointer;
	}
	.bring:hover {
		color: #fff;
	}
	@media (prefers-reduced-motion: reduce) {
		.line {
			animation: none;
		}
		button {
			transition: none;
		}
	}
	@media (max-width: 599px) {
		.answer {
			flex-direction: column;
			gap: 0.25rem;
			min-height: 11.5rem;
		}
	}
</style>
