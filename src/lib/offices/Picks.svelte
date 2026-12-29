<script>
	/** The choices under an office's opening picture. options: [id, text] */
	let { options, chosen, pick, label = 'What do you need?' } = $props();
</script>

<div role="group" aria-label={label}>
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
		border: 1px solid #7f8cc4;
		border-radius: 0.3rem;
		color: #fff;
		font-weight: 600;
		text-align: left;
		cursor: pointer;
		transition:
			background 0.2s,
			color 0.2s;
	}
	button:hover {
		background: #2c3668;
	}
	[aria-pressed='true'],
	[aria-pressed='true']:hover {
		border-color: #fccb04;
		background: #fccb04;
		color: #181d39;
	}
	button:focus-visible {
		outline: 3px solid #fff;
		outline-offset: 2px;
	}
</style>
