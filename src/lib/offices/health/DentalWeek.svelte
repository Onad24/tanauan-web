<script>
	import { enter, words } from '$lib/offices/planning/reveal.js';
	import { DAYS, today, weekday } from './week.js';

	const plan = [
		['Tooth extraction', 'For those already on the list. No walk-ins.'],
		['Pregnant women', 'Basic health care'],
		['Fluoride varnish', 'Children 5 years old and below'],
		['Tooth extraction', 'For those already on the list. No walk-ins.'],
		['Temporary filling', 'Children 5 years old and below']
	];
	const now = weekday(today());
</script>

<section class="week">
	<h2 use:words>What day to come</h2>
	<ol use:enter={{ each: 'li', gap: 80 }}>
		{#each plan as [service, who], i (i)}
			<li class:now={now === i + 1}>
				<p>{DAYS[i]}{now === i + 1 ? ', today' : ''}</p>
				<h3>{service}</h3>
				<p>{who}</p>
			</li>
		{/each}
	</ol>
</section>

<style>
	.week {
		padding: clamp(3rem, 6vw, 5rem) clamp(1.25rem, 4.5vw, 5rem);
		background: var(--pale);
	}
	h2 {
		font-size: clamp(1.8rem, 3.2vw, 3.1rem);
		font-weight: 600;
		line-height: 1.05;
		letter-spacing: -0.025em;
	}
	ol {
		display: grid;
		grid-template-columns: repeat(5, minmax(0, 1fr));
		margin-top: 1.75rem;
	}
	li {
		padding: 1rem 1.25rem 1.25rem 0;
		border-top: 3px solid var(--line);
	}
	.now {
		border-color: var(--blue);
	}
	.now p:first-child {
		color: var(--blue);
		font-weight: 600;
	}
	h3 {
		margin: 0.2rem 0 0.3rem;
		font-size: 1.25rem;
		font-weight: 600;
		line-height: 1.25;
	}
	p {
		font-size: 0.9375rem;
		line-height: 1.45;
	}
	@media (max-width: 899px) {
		ol {
			grid-template-columns: minmax(0, 1fr);
		}
		li {
			display: grid;
			grid-template-columns: 7.5rem minmax(0, 1fr);
			gap: 0 1rem;
			padding: 0.85rem 0;
			border-width: 1px;
		}
		li p:last-child {
			grid-column: 2;
		}
		h3 {
			margin: 0;
			font-size: 1.125rem;
		}
	}
</style>
