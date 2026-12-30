<script>
	/**
	 * The folder a resident brings to the office. Papers that are ready stand in it as white
	 * sheets; the rest are empty outlines. It closes once every paper is ready.
	 */
	let { id, title, papers, ready = [], text } = $props();
	const full = $derived(papers.length > 0 && ready.length === papers.length);
</script>

<div
	class="folder"
	class:full
	class:thick={papers.length > 14}
	style:--n={papers.length}
	aria-hidden="true"
>
	<span class="tab">{title}</span>
	<div class="back"></div>
	{#key id}
		{#each papers as paper, i (paper.id)}
			<div class="sheet" class:in={ready.includes(paper.id)} style:--i={i}>
				<span>{paper.name}</span>
			</div>
		{/each}
	{/key}
	<div class="front">
		{#key text}<strong>{text}</strong>{/key}
	</div>
</div>

<style>
	.folder {
		--strip: 2.05rem;
		--ease: cubic-bezier(0.2, 0.8, 0.25, 1);
		position: relative;
		height: calc(var(--n) * var(--strip) + 7.5rem);
		perspective: 60rem;
		transition: height 0.5s var(--ease);
	}
	/* A long list becomes a stack of edges. The names are beside it in the checklist. */
	.thick {
		--strip: 0.8rem;
	}
	.thick .sheet span {
		display: none;
	}
	.tab {
		position: absolute;
		top: 0;
		left: 0;
		max-width: 88%;
		height: 2.4rem;
		padding: 0.5rem 1.1rem 0;
		border-radius: 0.5rem 0.5rem 0 0;
		background: #fccb04;
		color: var(--ink);
		font-size: var(--tiny);
		font-weight: 600;
		line-height: 1.2;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}
	.back {
		position: absolute;
		inset: 1.9rem 0 0;
		border-radius: 0 0.5rem 0.5rem 0.5rem;
		background: var(--fold-back);
	}
	.sheet {
		position: absolute;
		top: calc(2.6rem + var(--i) * var(--strip));
		right: 0.9rem;
		bottom: 0.5rem;
		left: 0.9rem;
		padding: 0.42rem 0.9rem 0;
		border: 1px dashed var(--fold-line);
		border-bottom: 0;
		border-radius: 0.25rem 0.25rem 0 0;
		background: var(--fold-paper);
		color: var(--fold-text);
		font-size: var(--tiny);
		line-height: 1.3;
		transition:
			background 0.3s,
			color 0.3s,
			border-color 0.3s;
		animation: slot 0.5s calc(var(--i) * 45ms) var(--ease) backwards;
	}
	.sheet span {
		display: block;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
	.sheet.in {
		border: 1px solid #c9d3e4;
		border-bottom: 0;
		background: #fff;
		color: var(--ink);
		font-weight: 600;
		box-shadow: 0 -0.3rem 0.7rem -0.35rem #181d3966;
		animation: drop 0.55s calc(var(--i) * 35ms) cubic-bezier(0.25, 1.35, 0.5, 1) backwards;
	}
	@keyframes slot {
		from {
			opacity: 0;
			transform: translateY(1.6rem);
		}
	}
	@keyframes drop {
		from {
			transform: translateY(-3.4rem) rotate(-2.5deg);
		}
	}
	.front {
		position: absolute;
		right: 0;
		bottom: 0;
		left: 0;
		display: flex;
		align-items: center;
		height: 5.2rem;
		padding: 0 1.2rem;
		border-radius: 0.5rem;
		background: var(--fold-front, var(--blue));
		color: #fff;
		transform: rotateX(-14deg);
		transform-origin: 50% 100%;
		box-shadow: 0 -0.6rem 1.2rem -0.6rem #181d3980;
		transition:
			height 0.65s var(--ease),
			transform 0.65s var(--ease),
			background 0.4s;
	}
	/* Closed: the cover folds up over the papers */
	.full .front {
		height: calc(100% - 2.75rem);
		transform: none;
		transition-delay: 0.45s;
	}
	strong {
		font-family: 'Saira', 'Inter', sans-serif;
		font-size: 1.25rem;
		font-weight: 600;
		line-height: 1.2;
		animation: slot 0.35s var(--ease);
	}
	.full strong {
		font-size: 1.75rem;
	}
	@media (prefers-reduced-motion: reduce) {
		.folder,
		.sheet,
		.sheet.in,
		.front,
		strong {
			animation: none;
			transition: none;
		}
	}
</style>
