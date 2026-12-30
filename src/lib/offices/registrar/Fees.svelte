<script>
	import { enter, words } from '$lib/offices/planning/reveal.js';
	import { fees } from './content.js';
</script>

<section class="fees">
	<div>
		<h2 use:words>What it costs</h2>
		<p>You pay every fee at the cashier of the Treasurer's Office. Always ask for the receipt.</p>
	</div>
	<div class="ledger" use:enter={{ each: 'section', gap: 80 }}>
		{#each fees as [name, items] (name)}
			<section>
				<h3>{name}</h3>
				<dl>
					{#each items as [item, amount] (item)}
						<div>
							<dt>{item}</dt>
							<dd>₱{amount.toLocaleString('en-PH')}</dd>
						</div>
					{/each}
				</dl>
			</section>
		{/each}
	</div>
</section>

<style>
	.fees {
		display: grid;
		grid-template-columns: minmax(0, 17rem) minmax(0, 1fr);
		gap: 2rem clamp(2.5rem, 7vw, 8rem);
		padding: clamp(3.5rem, 7vw, 6rem) clamp(1.25rem, 4.5vw, 5rem);
		background: var(--pale);
	}
	h2 {
		font-size: clamp(1.8rem, 3.2vw, 3.1rem);
		font-weight: 600;
		line-height: 1.05;
		letter-spacing: -0.025em;
	}
	p {
		margin-top: 1rem;
		line-height: 1.55;
	}
	section section {
		display: grid;
		grid-template-columns: 9rem minmax(0, 1fr);
		gap: 0 2rem;
		border-top: 1px solid #8b95b5;
	}
	h3 {
		padding: 0.7rem 0;
		font-size: 1.125rem;
		font-weight: 600;
	}
	dl div {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 1rem;
		padding: 0.75rem 0.5rem;
		transition: background 0.2s;
	}
	dl div + div {
		border-top: 1px solid #cdd6e6;
	}
	dl div:hover {
		background: #fff;
	}
	dd {
		font-weight: 600;
		font-variant-numeric: tabular-nums;
	}
	@media (max-width: 899px) {
		.fees {
			grid-template-columns: minmax(0, 1fr);
		}
	}
	@media (max-width: 599px) {
		section section {
			grid-template-columns: minmax(0, 1fr);
		}
		h3 {
			padding-bottom: 0;
		}
		dl div {
			padding-inline: 0;
		}
	}
</style>
