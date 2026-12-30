<script>
	import { onMount } from 'svelte';
	import { today } from '$lib/offices/health/week.js';
	import { seen, words } from '$lib/offices/planning/reveal.js';

	/** The property tax year. The first quarter carries the discount, and today is marked. */
	const DAY = 86400000;
	const ways = [
		['Once a year', 1],
		['Twice a year', 2],
		['Every quarter', 4]
	];
	const quarters = [
		'January to March',
		'April to June',
		'July to September',
		'October to December'
	];
	let parts = $state(1);
	let shown = $state(false);
	let now = $state(null);
	onMount(() => (now = today()));

	const year = $derived(now && new Date(now).getUTCFullYear());
	const along = $derived(
		now ? (now - Date.UTC(year, 0, 1)) / (Date.UTC(year + 1, 0, 1) - Date.UTC(year, 0, 1)) : 0
	);
	const left = $derived(now ? Math.round((Date.UTC(year, 2, 31) - now) / DAY) : 0);
	const wait = $derived(now ? Math.round((Date.UTC(year + 1, 0, 1) - now) / DAY) : 0);
	const days = (n) => `${n} ${n === 1 ? 'day' : 'days'}`;
	const news = $derived(
		!now
			? 'The discount runs from January 1 to March 31.'
			: left > 0
				? `The discount is open. You have ${days(left)} left, until March 31.`
				: left === 0
					? 'Today is the last day of the discount.'
					: `The next discount opens in ${days(wait)}, on January 1, ${year + 1}.`
	);
</script>

<section class="quarters" use:seen={() => (shown = true)}>
	<div class="words">
		<h2 use:words>Pay your property tax early and save 20%</h2>
		<p>
			Pay within the first quarter of the year, with no unpaid tax on the property.
			<strong>{news}</strong>
		</p>
	</div>
	<div class="year" class:shown>
		<div class="bar">
			{#each quarters as name, i (name)}
				<div class="quarter" class:early={i === 0} style:--i={i}>
					{#if i === 0}<b>20% off</b>{/if}
					<span>{name}</span>
				</div>
			{/each}
			{#if now}<div class="today" style:left="{along * 100}%">
					<span class:flip={along > 0.5}>Today</span>
				</div>{/if}
		</div>
		<div class="pay" style:--n={parts}>
			{#key parts}
				{#each { length: parts } as _, i (i)}<div class="part" style:--i={i}>
						{parts === 1 ? 'One payment' : `Payment ${i + 1}`}
					</div>{/each}
			{/key}
		</div>
		<div class="ways" role="group" aria-label="How do you want to pay?">
			{#each ways as [name, n] (n)}
				<button aria-pressed={parts === n} onclick={() => (parts = n)}>{name}</button>
			{/each}
		</div>
	</div>
</section>

<style>
	.quarters {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1.7fr);
		align-items: center;
		gap: 2.5rem clamp(2.5rem, 6vw, 6rem);
		padding: clamp(3.5rem, 6vw, 5rem) clamp(1.25rem, 4.5vw, 5rem);
		background: var(--pale);
	}
	h2 {
		font-size: clamp(1.8rem, 3.2vw, 3.1rem);
		font-weight: 600;
		line-height: 1.05;
		letter-spacing: -0.025em;
		text-wrap: balance;
	}
	.words p {
		margin-top: 1rem;
		line-height: 1.55;
	}
	strong {
		display: block;
		margin-top: 0.7rem;
		color: #055a83;
		font-weight: 600;
	}
	.bar {
		position: relative;
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 3px;
		margin-top: 2rem;
	}
	.quarter {
		display: flex;
		flex-direction: column;
		justify-content: flex-end;
		height: 6.5rem;
		padding: 0.8rem 0.9rem;
		background: #cdd6e6;
		line-height: 1.3;
		transform-origin: 0 50%;
		transition: transform 0.7s calc(var(--i) * 120ms) cubic-bezier(0.2, 0.8, 0.25, 1);
	}
	.year:not(.shown) .quarter {
		transform: scaleX(0);
	}
	.early {
		background: var(--blue);
		color: #fff;
	}
	b {
		font-family: 'Saira', 'Inter', sans-serif;
		font-size: 1.625rem;
		font-weight: 600;
		line-height: 1.1;
	}
	.today {
		position: absolute;
		inset: -1.9rem auto -0.4rem;
		width: 3px;
		margin-left: -1.5px;
		background: #181d39;
	}
	.today span {
		position: absolute;
		top: 0;
		left: 0;
		padding: 0.15rem 0.6rem;
		background: #181d39;
		color: #fff;
		font-size: 0.9375rem;
		font-weight: 600;
	}
	.today .flip {
		right: 0;
		left: auto;
	}
	.pay {
		display: grid;
		grid-template-columns: repeat(var(--n), 1fr);
		gap: 3px;
		margin-top: 0.7rem;
	}
	.part {
		padding: 0.5rem 0.4rem;
		background: #fff;
		font-weight: 600;
		text-align: center;
		animation: split 0.45s calc(var(--i) * 70ms) cubic-bezier(0.3, 1.3, 0.5, 1) backwards;
	}
	@keyframes split {
		from {
			opacity: 0;
			transform: scaleX(0.6);
		}
	}
	.ways {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		margin-top: 1.1rem;
	}
	button {
		padding: 0.5rem 0.85rem;
		border: 1px solid #8b95b5;
		border-radius: 0.3rem;
		font-weight: 600;
		cursor: pointer;
		transition: background 0.2s;
	}
	button:hover {
		background: #fff;
	}
	[aria-pressed='true'],
	[aria-pressed='true']:hover {
		border-color: #181d39;
		background: #181d39;
		color: #fff;
	}
	button:focus-visible {
		outline: 3px solid var(--blue);
		outline-offset: 2px;
	}
	@media (max-width: 1099px) {
		.quarters {
			grid-template-columns: minmax(0, 1fr);
		}
	}
	@media (max-width: 599px) {
		.quarter {
			padding: 0.6rem 0.5rem;
			font-size: 0.9375rem;
		}
		b {
			font-size: 1.1875rem;
		}
		.part {
			font-size: 0.9375rem;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.quarter,
		button {
			transition: none;
		}
		.part {
			animation: none;
		}
	}
</style>
