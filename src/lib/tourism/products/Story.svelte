<script>
	/** One product's full story in a dialog. Call `open(product)`. */
	import { photo } from './data.js';

	let dialog;
	let p = $state(null);

	export function open(product) {
		p = product;
		dialog.showModal();
		dialog.scrollTop = 0;
	}
</script>

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
<dialog
	bind:this={dialog}
	onclick={(e) => e.target === dialog && dialog.close()}
	aria-label={p?.name}
>
	{#if p}
		<img src={photo(p.id)} alt={p.name} />
		<div class="body">
			<h2>{p.name}</h2>
			<p class="local">{p.localName}</p>
			<p>{p.story}</p>
			<dl>
				<div>
					<dt>Made with</dt>
					<dd>{p.ingredients.join(', ')}</dd>
				</div>
				<div>
					<dt>Character</dt>
					<dd>{p.notes.join(', ')}</dd>
				</div>
				{#each p.facts ?? [] as [label, value] (label)}
					<div>
						<dt>{label}</dt>
						<dd>{value}</dd>
					</div>
				{/each}
				<div>
					<dt>Known as</dt>
					<dd>{p.badge}</dd>
				</div>
				<div>
					<dt>From</dt>
					<dd>{p.origin}</dd>
				</div>
			</dl>
			<div class="bar"><button type="button" onclick={() => dialog.close()}>Close</button></div>
		</div>
	{/if}
</dialog>

<style>
	dialog {
		margin: auto;
		width: min(94vw, 62rem);
		max-height: 92svh;
		overflow-y: auto;
		padding: 0;
		background: #fff;
		color: #2a1509;
	}
	dialog::backdrop {
		background: rgb(20 10 4 / 0.8);
	}
	img {
		width: 100%;
		height: min(46svh, 26rem);
		object-fit: cover;
	}
	.body {
		padding: clamp(1.5rem, 4vw, 3.5rem);
		line-height: 1.65;
	}
	h2 {
		font-family: var(--sign);
		font-size: clamp(2rem, 4.5vw, 3.6rem);
		line-height: 1.02;
	}
	.local {
		margin: 0.6rem 0 1.25rem;
		font-weight: 700;
	}
	dl {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr));
		gap: 1.1rem 2rem;
		margin: 1.75rem 0;
	}
	dt {
		font-weight: 700;
	}
	.bar {
		position: sticky;
		bottom: 0;
		margin: 0 calc(-1 * clamp(1.5rem, 4vw, 3.5rem)) calc(-1 * clamp(1.5rem, 4vw, 3.5rem));
		padding: 1rem clamp(1.5rem, 4vw, 3.5rem);
		background: #fff;
		border-top: 1px solid #d9cdbf;
	}
	button {
		padding: 0.85rem 1.75rem;
		background: #6f1230;
		color: #fff;
		font-weight: 700;
	}
	button:hover {
		background: #2a1509;
	}
	button:focus-visible {
		outline: 3px solid #c4262d;
		outline-offset: 3px;
	}
</style>
