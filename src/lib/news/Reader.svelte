<script>
	/** Opens one post in a panel from the side. Call `open(post)` from the page. */
	let dialog;
	let post = $state(null);
	let at = $state(0);

	export function open(chosen) {
		post = chosen;
		at = 0;
		dialog.showModal();
		dialog.scrollTop = 0;
	}

	const shown = $derived(post?.media[at]);
	const turn = (by) => (at = (at + by + post.media.length) % post.media.length);

	function keys(event) {
		if (!(post?.media.length > 1) || event.target.tagName === 'VIDEO') return;
		if (event.key === 'ArrowRight') turn(1);
		if (event.key === 'ArrowLeft') turn(-1);
	}
</script>

<!-- A press on the dimmed page closes the panel; Escape does too -->
<!-- svelte-ignore a11y_no_noninteractive_element_interactions, a11y_click_events_have_key_events -->
<dialog
	bind:this={dialog}
	class="reader"
	aria-labelledby="reader-title"
	onkeydown={keys}
	onclick={(event) => event.target === dialog && dialog.close()}
	onclose={() => (post = null)}
>
	{#if post}
		<div class="inside">
			<div class="bar">
				<p>{post.label}</p>
				<button type="button" onclick={() => dialog.close()}>Close</button>
			</div>

			{#if shown}
				<div class="photo">
					{#key shown.url}
						{#if shown.movie}
							<!-- svelte-ignore a11y_media_has_caption -->
							<video src={shown.url} controls playsinline></video>
						{:else}
							<img src={shown.url} alt={post.title} />
						{/if}
					{/key}
				</div>
				{#if post.media.length > 1}
					<div class="turn">
						<button type="button" onclick={() => turn(-1)}>Previous</button>
						<span aria-live="polite">Photo {at + 1} of {post.media.length}</span>
						<button type="button" onclick={() => turn(1)}>Next</button>
					</div>
				{/if}
			{/if}

			<article>
				<p class="when">{post.date}{post.office ? `, ${post.office}` : ''}</p>
				<h2 id="reader-title">{post.title}</h2>
				<p class="text">{post.text}</p>
				{#if post.link}
					<a href={post.link} target="_blank" rel="noopener noreferrer">Open the attached link</a>
				{/if}
			</article>
		</div>
	{/if}
</dialog>

<style>
	:global(html:has(.reader[open])) {
		overflow: hidden;
	}
	.reader {
		width: min(44rem, 100vw);
		max-width: none;
		height: 100dvh;
		max-height: none;
		margin: 0 0 0 auto;
		padding: 0;
		border: 0;
		overflow-y: auto;
		overscroll-behavior: contain;
		background: #fff;
		color: #181d39;
	}
	.reader[open] {
		animation: slide 0.5s cubic-bezier(0.2, 0.8, 0.25, 1);
	}
	.reader::backdrop {
		background: rgb(14 18 38 / 0.72);
		animation: dim 0.35s;
	}
	@keyframes slide {
		from {
			transform: translateX(100%);
		}
	}
	@keyframes dim {
		from {
			opacity: 0;
		}
	}
	.bar {
		position: sticky;
		z-index: 2;
		top: 0;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0.75rem 0.75rem 0.75rem clamp(1.25rem, 4vw, 2.25rem);
		background: #181d39;
		color: #fff;
		font-weight: 600;
	}
	.bar button,
	.turn button {
		padding: 0.6rem 1rem;
		border-radius: 0.4rem;
		font-weight: 600;
		transition:
			background 0.25s,
			color 0.25s;
	}
	.bar button {
		box-shadow: inset 0 0 0 1.5px #8f9ac9;
	}
	.bar button:hover {
		background: #fff;
		color: #181d39;
	}
	.photo {
		display: grid;
		place-items: center;
		background: #e6ebf4;
	}
	.photo :is(img, video) {
		max-width: 100%;
		max-height: 62dvh;
		animation: dim 0.35s;
	}
	.turn {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0.5rem clamp(0.5rem, 3vw, 1.25rem);
		background: #f3f5f9;
	}
	.turn button {
		color: #0674a8;
	}
	.turn button:hover {
		background: #0674a8;
		color: #fff;
	}
	article {
		padding: 1.75rem clamp(1.25rem, 4vw, 2.25rem) 3rem;
	}
	.when {
		font-size: 0.9375rem;
	}
	h2 {
		margin-top: 0.4rem;
		font-family: 'Saira', 'Inter', sans-serif;
		font-size: clamp(1.4rem, 2.4vw, 1.9rem);
		font-weight: 600;
		line-height: 1.15;
		letter-spacing: -0.015em;
		overflow-wrap: anywhere;
	}
	.text {
		margin-top: 1.1rem;
		line-height: 1.7;
		white-space: pre-line;
		overflow-wrap: anywhere;
	}
	article a {
		display: inline-block;
		margin-top: 1.5rem;
		padding: 0.8rem 1.2rem;
		border-radius: 0.4rem;
		background: #0674a8;
		color: #fff;
		font-weight: 600;
	}
	article a:hover {
		background: #181d39;
	}
	@media (prefers-reduced-motion: reduce) {
		.reader[open],
		.reader::backdrop,
		.photo :is(img, video) {
			animation: none;
		}
	}
</style>
