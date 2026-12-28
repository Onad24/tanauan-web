<script>
	/** Full-size photo in a dialog. Call `open({ src, caption, year, credit })`. */
	let dialog;
	let photo = $state(null);

	export function open(next) {
		photo = next;
		dialog.showModal();
	}
</script>

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
<dialog
	bind:this={dialog}
	onclick={(e) => e.target === dialog && dialog.close()}
	aria-label={photo?.caption}
>
	{#if photo}
		<img src={photo.src} alt={photo.caption} />
		<div>
			<p>
				{photo.caption}{photo.year ? `, ${photo.year}` : ''}
				{#if photo.credit}<small>Photo by {photo.credit}</small>{/if}
			</p>
			<button type="button" onclick={() => dialog.close()}>Close</button>
		</div>
	{/if}
</dialog>

<style>
	dialog {
		margin: auto;
		max-width: min(94vw, 90rem);
		max-height: 94svh;
		padding: 0;
		background: var(--viewer-bg, #111827);
		color: #fff;
	}
	dialog::backdrop {
		background: rgb(0 0 0 / 0.82);
	}
	img {
		display: block;
		max-width: 100%;
		max-height: 80svh;
		margin: auto;
	}
	div {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1.5rem;
		padding: 1rem 1.5rem;
	}
	small {
		display: block;
		font-size: 0.95rem;
	}
	button {
		flex: none;
		padding: 0.75rem 1.5rem;
		border-radius: 99px;
		background: #fff;
		color: #111827;
		font-weight: 700;
	}
	button:hover {
		background: var(--viewer-accent, #ffd54a);
	}
	button:focus-visible {
		outline: 3px solid #fff;
		outline-offset: 3px;
	}
</style>
