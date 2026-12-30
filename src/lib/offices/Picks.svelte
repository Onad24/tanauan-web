<script>
	/**
	 * The choices under an office's opening picture. options: [id, text]
	 * With `short`, a long list becomes one menu on phones.
	 */
	let { options, chosen, pick, label = 'What do you need?', short = false } = $props();
	const menu = $derived(short && options.length > 5);
</script>

{#if menu}
	<select aria-label={label} value={chosen} onchange={(e) => pick(e.currentTarget.value)}>
		{#each options as [id, text] (id)}<option value={id}>{text}</option>{/each}
	</select>
{/if}
<div class:menu role="group" aria-label={label}>
	{#each options as [id, text] (id)}
		<button aria-pressed={chosen === id} onclick={() => pick(id)}>{text}</button>
	{/each}
</div>

<style>
	div {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		margin-top: 1rem;
	}
	button {
		padding: 0.5rem 0.85rem;
		border: 1px solid var(--pick-line);
		border-radius: 0.3rem;
		color: var(--pick-ink, #fff);
		font-weight: 600;
		text-align: left;
		cursor: pointer;
		transition:
			background 0.2s,
			color 0.2s;
	}
	button:hover {
		background: var(--pick-hover);
	}
	[aria-pressed='true'],
	[aria-pressed='true']:hover {
		border-color: var(--pick-on, #fccb04);
		background: var(--pick-on, #fccb04);
		color: var(--pick-on-ink, #181d39);
	}
	button:focus-visible {
		outline: 3px solid var(--pick-ring, #fff);
		outline-offset: 2px;
	}
	select {
		display: none;
		width: 100%;
		min-height: 3rem;
		margin-top: 0.75rem;
		padding: 0 0.9rem;
		border: 1.5px solid var(--navy);
		border-radius: 0.3rem;
		background-color: #fff;
		color: var(--navy);
		font-weight: 600;
	}
	select:focus-visible {
		outline: 3px solid var(--pick-ring, #fff);
		outline-offset: 2px;
	}
	@media (max-width: 599px) {
		select {
			display: block;
		}
		.menu {
			display: none;
		}
	}
</style>
