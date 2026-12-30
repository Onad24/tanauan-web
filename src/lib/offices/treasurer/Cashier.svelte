<script>
	/** A cashier's window. Pick what to pay, and the receipt prints with the amount. */
	let { chosen = $bindable(), answer = $bindable() } = $props();
	const tabs = [
		['cedula', 'Cedula'],
		['property', 'Property tax'],
		['clearance', 'Tax clearance'],
		['transfer', 'Transfer tax']
	];
	let income = $state(120000);
	let land = $state(null);
	let tax = $state(5000);
	let early = $state(true);

	const peso = (n) =>
		'₱' + n.toLocaleString('en-PH', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
	const whole = (n) => Math.max(0, Number(n) || 0);

	// The office's charter gives the rates; the Local Government Code sets the most you can pay
	const lines = $derived.by(() => {
		if (chosen === 'property') {
			const due = whole(tax);
			return [
				['Property tax', due],
				...(early ? [['First quarter discount, 20%', -due * 0.2]] : [])
			];
		}
		if (chosen === 'cedula' && answer === 'person')
			return [
				['Basic tax', 5],
				['₱1 for every ₱1,000', Math.min(5000, Math.floor(whole(income) / 1000))]
			];
		if (chosen === 'cedula')
			return [
				['Basic tax', 500],
				[
					'₱2 for every ₱5,000',
					Math.min(10000, 2 * Math.floor(whole(income) / 5000) + 2 * Math.floor(whole(land) / 5000))
				]
			];
		return [['Certificate fee', 80]];
	});
	const total = $derived(lines.reduce((sum, [, n]) => sum + n, 0));
	const title = $derived(tabs.find(([id]) => id === chosen)[1]);
</script>

<div class="window">
	<div class="tabs" role="group" aria-label="What are you paying?">
		{#each tabs as [id, name] (id)}
			<button aria-pressed={chosen === id} onclick={() => (chosen = id)}>{name}</button>
		{/each}
	</div>
	<div class="counter">
		<div class="ask">
			{#if chosen === 'cedula'}
				<h2>How much is my cedula?</h2>
				<div class="who" role="group" aria-label="Who is it for?">
					<button aria-pressed={answer === 'person'} onclick={() => (answer = 'person')}
						>A person</button
					>
					<button aria-pressed={answer === 'business'} onclick={() => (answer = 'business')}
						>A business</button
					>
				</div>
				<label>
					{answer === 'person' ? 'Your income in a year' : 'Gross receipts in a year'}
					<span
						><i>₱</i><input type="number" min="0" inputmode="numeric" bind:value={income} /></span
					>
				</label>
				{#if answer === 'business'}
					<label>
						Assessed value of its real property
						<span
							><i>₱</i><input
								type="number"
								min="0"
								inputmode="numeric"
								placeholder="0"
								bind:value={land}
							/></span
						>
					</label>
				{/if}
			{:else if chosen === 'property'}
				<h2>How much will I save?</h2>
				<label>
					Property tax for the year
					<span><i>₱</i><input type="number" min="0" inputmode="numeric" bind:value={tax} /></span>
				</label>
				<label class="tick">
					<input type="checkbox" bind:checked={early} />
					I will pay in the first quarter and I have no unpaid tax
				</label>
			{:else if chosen === 'clearance'}
				<h2>Proof that your property tax is paid</h2>
				<p>Bring your past receipts, your tax declaration and the assessment slip.</p>
			{:else}
				<h2>For property that was sold</h2>
				<p>
					The clerk computes the transfer tax from the selling price or the zonal or assessed value,
					whichever is higher.
				</p>
			{/if}
		</div>
		<div class="slot">
			{#key chosen + answer}
				<div class="receipt" aria-live="polite">
					<h3>{title}</h3>
					<dl>
						{#if chosen === 'transfer'}
							<div>
								<dt>Transfer tax</dt>
								<dd>By value</dd>
							</div>
						{/if}
						{#each lines as [name, amount] (name)}
							<div>
								<dt>{name}</dt>
								<dd>{amount < 0 ? '-' : ''}{peso(Math.abs(amount))}</dd>
							</div>
						{/each}
						{#if chosen !== 'transfer'}
							<div class="total">
								<dt>Total</dt>
								<dd>{peso(total)}</dd>
							</div>
						{/if}
					</dl>
					<p>
						{chosen === 'cedula' || chosen === 'property'
							? 'An estimate. The clerk computes the final amount.'
							: 'Pay at any collection clerk.'}
					</p>
				</div>
			{/key}
		</div>
	</div>
</div>

<style>
	.window {
		container-type: inline-size;
	}
	.tabs,
	.who {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}
	.counter {
		display: grid;
		grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
		gap: 1.5rem 2rem;
		align-items: start;
		min-height: 20.5rem;
		margin-top: 1.5rem;
	}
	h2 {
		font-size: 1.375rem;
		font-weight: 600;
		line-height: 1.2;
	}
	.who,
	.ask p {
		margin-top: 0.9rem;
	}
	.ask p {
		line-height: 1.55;
	}
	button {
		padding: 0.5rem 0.85rem;
		border: 1px solid #9ccbe3;
		border-radius: 0.3rem;
		color: #fff;
		font-weight: 600;
		cursor: pointer;
		transition:
			background 0.2s,
			color 0.2s;
	}
	button:hover {
		background: #1a73a3;
	}
	[aria-pressed='true'],
	[aria-pressed='true']:hover {
		border-color: #fccb04;
		background: #fccb04;
		color: #181d39;
	}
	.who [aria-pressed='true'] {
		border-color: #fff;
		background: #fff;
	}
	button:focus-visible {
		outline: 3px solid #fff;
		outline-offset: 3px;
	}
	label {
		display: block;
		margin-top: 1rem;
	}
	label span {
		display: flex;
		align-items: center;
		margin-top: 0.4rem;
		border-radius: 0.4rem;
		background: #fff;
		color: #181d39;
	}
	label span:focus-within {
		outline: 3px solid #fccb04;
		outline-offset: 2px;
	}
	i {
		padding-left: 0.9rem;
		font-style: normal;
		font-weight: 600;
	}
	input[type='number'] {
		width: 100%;
		min-width: 0;
		padding: 0.65rem 0.75rem 0.65rem 0.4rem;
		border: 0;
		outline: 0;
		background: none;
		font-weight: 600;
		font-variant-numeric: tabular-nums;
		appearance: textfield;
	}
	input::-webkit-inner-spin-button {
		appearance: none;
	}
	.tick {
		display: flex;
		gap: 0.7rem;
		line-height: 1.45;
		cursor: pointer;
	}
	.tick input {
		flex: none;
		width: 1.35rem;
		height: 1.35rem;
		border-radius: 0.25rem;
		color: #0674a8;
		accent-color: #fccb04;
	}
	.tick input:focus-visible {
		outline: 3px solid #fccb04;
		outline-offset: 2px;
	}
	/* The receipt comes out from under the slot */
	.slot {
		position: relative;
		overflow: hidden;
		padding: 0.35rem 0.9rem 0;
	}
	.slot::before {
		position: absolute;
		z-index: 1;
		inset: 0 0 auto;
		height: 0.7rem;
		border-radius: 0.35rem;
		background: #9ccbe3;
		content: '';
	}
	.receipt {
		padding: 1.6rem 1.1rem 1.9rem;
		background: #fff;
		color: #181d39;
		/* Torn edge along the bottom */
		mask: conic-gradient(from -45deg at bottom, #0000, #000 1deg 89deg, #0000 90deg) 50% / 0.9rem
			100%;
		animation: print 0.9s steps(14) backwards;
	}
	@keyframes print {
		from {
			transform: translateY(-101%);
		}
	}
	h3 {
		font-size: 1.125rem;
		font-weight: 600;
	}
	dl {
		margin-top: 0.7rem;
		border-top: 1px dashed #9fb8ca;
		font-variant-numeric: tabular-nums;
	}
	dl div {
		display: flex;
		justify-content: space-between;
		gap: 0.75rem;
		padding: 0.45rem 0;
		border-bottom: 1px dashed #cdd6e6;
		font-size: 0.9375rem;
		line-height: 1.35;
	}
	dd {
		font-weight: 600;
		white-space: nowrap;
	}
	.total {
		flex-wrap: wrap;
		align-items: baseline;
		border: 0;
	}
	.total dt {
		font-weight: 600;
	}
	.total dd {
		font-family: 'Saira', 'Inter', sans-serif;
		font-size: 1.5rem;
	}
	.receipt p {
		margin-top: 0.5rem;
		color: #4a5170;
		font-size: 0.9375rem;
		line-height: 1.4;
	}
	@container (max-width: 32rem) {
		.counter {
			grid-template-columns: minmax(0, 1fr);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.receipt {
			animation: none;
		}
		button {
			transition: none;
		}
	}
</style>
