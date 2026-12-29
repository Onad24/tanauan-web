<script>
	import Picks from '../Picks.svelte';
	import { budget } from './content.js';

	/** Shows what the office checks: does a request fit in the approved amount? */
	let { chosen, pick } = $props();
	const LIMIT = 100_000;
	let ask = $state(60_000);
	const fits = $derived(ask <= LIMIT);
	const peso = (n) => `₱${n.toLocaleString('en-PH')}`;
</script>

<div class="box" class:over={!fits}>
	<p>An example with {peso(LIMIT)} approved</p>
	<div class="bar" aria-hidden="true">
		<i style:width="{ask / 1500}%"></i>
		<span>Approved amount</span>
	</div>
	<label for="ask">Your request <b>{peso(ask)}</b></label>
	<input id="ask" type="range" min="5000" max="150000" step="5000" bind:value={ask} />
	<p class="answer" aria-live="polite">
		{#if fits}
			<strong>It fits.</strong> {peso(LIMIT - ask)} stays in the budget for this item.
		{:else}
			<strong>It is over by {peso(ask - LIMIT)}.</strong> The office cannot certify the funds yet.
		{/if}
	</p>
</div>
<Picks options={budget.needs[0].programs.map((p) => [p.id, p.label])} {chosen} {pick} />

<style>
	.box {
		padding: 1.5rem;
		background: #232a54;
	}
	.bar {
		position: relative;
		height: 5.5rem;
		margin: 1rem 0 2.6rem;
		background: linear-gradient(90deg, #3a4478 66.67%, #232a54 0);
	}
	i {
		position: absolute;
		inset: 0.75rem auto 0.75rem 0;
		background: #fccb04;
		transition:
			width 0.35s cubic-bezier(0.2, 0.8, 0.25, 1),
			background 0.3s;
	}
	.over i {
		background: #f0826f;
	}
	span {
		position: absolute;
		top: -0.4rem;
		right: 33.33%;
		height: calc(100% + 2rem);
		padding-right: 0.6rem;
		border-right: 3px solid #fff;
		display: flex;
		align-items: flex-end;
		font-size: 0.9375rem;
	}
	label {
		display: flex;
		justify-content: space-between;
	}
	b {
		font-size: 1.375rem;
	}
	input {
		width: 100%;
		height: 2rem;
		accent-color: #fccb04;
	}
	.answer {
		min-height: 3.2rem;
		margin-top: 0.5rem;
	}
	@media (prefers-reduced-motion: reduce) {
		i {
			transition: none;
		}
	}
</style>
