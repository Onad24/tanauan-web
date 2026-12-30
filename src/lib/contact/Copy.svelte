<script>
	let { text, label } = $props();
	let done = $state(false);
	let wait;
	async function copy() {
		try {
			await navigator.clipboard.writeText(text);
			done = true;
			clearTimeout(wait);
			wait = setTimeout(() => (done = false), 2000);
		} catch {
			// The text can still be selected by hand
		}
	}
</script>

<button type="button" onclick={copy} aria-label={done ? 'Copied' : label}
	><span aria-live="polite">{done ? 'Copied' : 'Copy'}</span></button
>

<style>
	button {
		min-width: 4.6rem;
		min-height: 2.75rem;
		padding: 0 0.7rem;
		border-radius: 0.4rem;
		box-shadow: inset 0 0 0 1.5px currentColor;
		font-weight: 600;
	}
	button:hover {
		background: rgb(6 116 168 / 0.1);
	}
</style>
