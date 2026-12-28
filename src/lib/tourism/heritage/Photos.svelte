<script>
	/** All photos of one place, one at a time. Call `open(floor)`. */
	let dialog;
	let floor = $state(null);
	let index = $state(0);
	const shown = $derived(floor?.more[index]);

	export function open(next) {
		floor = next;
		index = 0;
		dialog.showModal();
	}
	const turn = (by) => (index = (index + by + floor.more.length) % floor.more.length);
	function keys(e) {
		if (e.key === 'ArrowRight') turn(1);
		if (e.key === 'ArrowLeft') turn(-1);
	}
</script>

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
<dialog
	bind:this={dialog}
	onclick={(e) => e.target === dialog && dialog.close()}
	onkeydown={keys}
	aria-label={floor?.title}
>
	{#if shown}
		<img src={shown.src} alt={shown.caption} />
		<div>
			<p class="caption" aria-live="polite">
				{shown.caption}
				{#if shown.credit}<small>Photo by {shown.credit}</small>{/if}
			</p>
			{#if floor.more.length > 1}
				<button type="button" onclick={() => turn(-1)}>Previous</button>
				<button type="button" onclick={() => turn(1)}>Next</button>
			{/if}
			<button type="button" class="close" onclick={() => dialog.close()}>Close</button>
		</div>
		<div class="story">
			<h2>{floor.title}</h2>
			{#each floor.text as t (t)}<p>{t}</p>{/each}
		</div>
	{/if}
</dialog>

<style>
	dialog {
		margin: auto;
		width: min(94vw, 68rem);
		max-height: 94svh;
		padding: 0;
		background: #171d28;
		color: #fff;
	}
	dialog::backdrop {
		background: rgb(10 13 20 / 0.86);
	}
	img {
		display: block;
		width: 100%;
		height: 78svh;
		object-fit: contain;
	}
	div {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.6rem;
		padding: 1rem 1.25rem;
	}
	.caption {
		flex: 1 1 14rem;
	}
	.story {
		display: none;
	}
	h2 {
		font-family: 'IM Fell Double Pica', Garamond, serif;
		font-size: 1.9rem;
		line-height: 1.05;
	}
	@media (max-width: 899px) {
		img {
			height: 42svh;
		}
		.story {
			display: block;
			line-height: 1.6;
		}
		.story p {
			margin-top: 0.75rem;
		}
	}
	small {
		display: block;
		font-size: 0.95rem;
	}
	button {
		padding: 0.7rem 1.2rem;
		background: rgb(255 255 255 / 0.16);
		font-weight: 700;
	}
	button:hover {
		background: rgb(255 255 255 / 0.3);
	}
	.close {
		background: #f0bf77;
		color: #20130a;
	}
	.close:hover {
		background: #fff;
	}
	button:focus-visible {
		outline: 3px solid #fff;
		outline-offset: 2px;
	}
</style>
