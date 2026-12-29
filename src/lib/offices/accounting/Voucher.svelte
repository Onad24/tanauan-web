<script>
	import Picks from '../Picks.svelte';
	import { accounting } from './content.js';

	/** A voucher that collects one stamp at each desk it passes */
	let { chosen, pick } = $props();
	const { programs } = accounting.needs[0];
	const program = $derived(programs.find((p) => p.id === chosen));
	let done = $state(1);
	const all = $derived(done >= program.desks.length);
	function choose(id) {
		pick(id);
		done = 1;
	}
</script>

<div class="voucher">
	<p class="title">{program.title}</p>
	<ol>
		{#each program.desks as [desk, stamp], i (chosen + i)}
			<li class:on={i < done}><span>{desk}</span><b>{stamp}</b></li>
		{/each}
	</ol>
	<button onclick={() => (done = all ? 1 : done + 1)}>
		{all ? 'Start again' : `Send it to the ${program.desks[done][0].replace(/^the /i, '')}`}
	</button>
</div>
<Picks options={programs.map((p) => [p.id, p.label])} {chosen} pick={choose} />

<style>
	.voucher {
		overflow-x: clip;
		overflow-clip-margin: 0.6rem;
		padding: 1.4rem 1.5rem 1.5rem;
		border-top: 6px solid #0674a8;
		background: #fff;
		color: #181d39;
		box-shadow: 0.6rem 0.6rem 0 #2c3668;
	}
	.title {
		min-height: 2.6em;
		font:
			600 1.25rem/1.3 'Saira',
			'Inter',
			sans-serif;
	}
	ol {
		min-height: 14.5rem;
	}
	li {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		height: 3.6rem;
		border-bottom: 1px dashed #b9c1d6;
		color: #4a5170;
	}
	li.on {
		color: #181d39;
		font-weight: 600;
	}
	b {
		white-space: nowrap;
		padding: 0.25rem 0.6rem;
		border: 2.5px solid #0674a8;
		border-radius: 0.3rem;
		color: #0674a8;
		font-size: 0.9375rem;
		opacity: 0;
		transform: scale(2.2) rotate(8deg);
		transition:
			opacity 0.15s,
			transform 0.35s cubic-bezier(0.5, 0, 0.3, 1.3);
	}
	.on b {
		opacity: 1;
		transform: rotate(-4deg);
	}
	button {
		margin-top: 1.1rem;
		padding: 0.6rem 1rem;
		border-radius: 0.3rem;
		background: #181d39;
		color: #fff;
		font-weight: 600;
		cursor: pointer;
	}
	button:hover {
		background: #0674a8;
	}
	button:focus-visible {
		outline: 3px solid #0674a8;
		outline-offset: 2px;
	}
	@media (prefers-reduced-motion: reduce) {
		b {
			transition: none;
		}
	}
</style>
