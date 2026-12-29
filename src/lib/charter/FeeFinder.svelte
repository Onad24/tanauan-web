<script>
	import { buildingTypes, clearanceFee } from '$lib/offices/planning/content.js';

	/** `fees` is the charter's own fee table: a row for each building type, in the same order */
	let { fees } = $props();

	let open = $state(0);
	let cost = $state(850_000);
	const LOW = Math.log(50_000);
	const HIGH = Math.log(20_000_000);
	const at = $derived(((Math.log(Math.max(50_000, cost || 0)) - LOW) / (HIGH - LOW)) * 100);
	const type = $derived(buildingTypes[open]);
	const fee = $derived(type && cost ? clearanceFee(type, cost).total : 0);
	const tier = $derived(type ? type.tiers.findIndex((t) => cost <= t.upTo) : -1);
	const peso = (n) => '₱' + n.toLocaleString('en-PH', { maximumFractionDigits: 2 });

	function typed(event) {
		const digits = event.currentTarget.value.replace(/\D/g, '').slice(0, 10);
		cost = Number(digits);
		event.currentTarget.value = digits ? cost.toLocaleString('en-PH') : '';
	}
	function slid(event) {
		const exact = Math.exp(LOW + (Number(event.currentTarget.value) / 100) * (HIGH - LOW));
		const round = exact < 1_000_000 ? 10_000 : 100_000;
		cost = Math.round(exact / round) * round;
	}
</script>

<div class="fees">
	<div class="sum">
		<h2>Work out your fee</h2>
		<label for="cost">Cost to build</label>
		<div class="cost">
			<span aria-hidden="true">₱</span>
			<input
				id="cost"
				inputmode="numeric"
				value={cost ? cost.toLocaleString('en-PH') : ''}
				oninput={typed}
			/>
		</div>
		<input
			type="range"
			min="0"
			max="100"
			step="0.5"
			value={at}
			oninput={slid}
			aria-label="Cost to build"
			aria-valuetext={peso(cost)}
		/>
		<p class="total" aria-live="polite">
			{#if type}<span>{type.label}</span><b>{peso(fee)}</b>{:else}<span
					>Choose what you are building</span
				>{/if}
		</p>
		<p class="note">An estimate. The office confirms the final fee.</p>
	</div>
	<div class="table">
		{#each fees as row, i (row.name)}
			<div class="kind" class:open={open === i}>
				<button aria-expanded={open === i} onclick={() => (open = open === i ? -1 : i)}
					>{row.name}</button
				>
				{#if open === i}
					<ul>
						{#each row.tiers as line, t (t)}
							<li class:yours={i < buildingTypes.length && t === tier}>
								<span>{line.range}</span><span>{line.fee}</span>
							</li>
						{/each}
					</ul>
				{/if}
			</div>
		{/each}
	</div>
</div>

<style>
	.fees {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1.35fr);
		background: #fff;
		color: #181d39;
	}
	.sum {
		padding: clamp(1.4rem, 3vw, 2.4rem);
		background: #181d39;
		color: #fff;
	}
	h2 {
		margin-bottom: 1.5rem;
		font:
			600 1.625rem/1.1 'Saira',
			sans-serif;
	}
	.cost {
		display: flex;
		align-items: baseline;
		border-bottom: 2px solid #fff;
		font:
			600 1.9rem 'Saira',
			sans-serif;
	}
	.cost input {
		width: 100%;
		border: 0;
		background: none;
		font: inherit;
	}
	.cost input:focus {
		outline: 0;
	}
	.cost:focus-within {
		border-color: #fccb04;
	}
	input[type='range'] {
		width: 100%;
		height: 2.75rem;
		accent-color: #fccb04;
	}
	.total {
		display: grid;
		min-height: 5.4rem;
		margin-top: 1rem;
	}
	.total b {
		color: #fccb04;
		font:
			600 3rem/1.1 'Saira',
			sans-serif;
	}
	.note {
		margin-top: 0.5rem;
		font-size: 0.875rem;
	}
	.table {
		padding: 0.75rem clamp(1.2rem, 3vw, 2.4rem);
	}
	.kind + .kind {
		border-top: 1px solid #c5cde0;
	}
	.kind button {
		display: flex;
		width: 100%;
		min-height: 3.25rem;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		font-weight: 600;
		text-align: left;
	}
	.kind button::after {
		width: 0.55rem;
		height: 0.55rem;
		flex: none;
		border: solid;
		border-width: 0 2px 2px 0;
		content: '';
		transform: rotate(45deg);
		transition: transform 0.25s;
	}
	.open button::after {
		transform: rotate(225deg);
	}
	ul {
		padding-bottom: 1rem;
		font-size: 0.9375rem;
		line-height: 1.45;
	}
	li {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 1rem;
		padding: 0.5rem 0.75rem;
	}
	.yours {
		background: #fccb04;
		font-weight: 600;
	}
	button:focus-visible {
		outline: 3px solid #0674a8;
		outline-offset: -2px;
	}
	@media (max-width: 767px) {
		.fees {
			grid-template-columns: minmax(0, 1fr);
		}
	}
</style>
