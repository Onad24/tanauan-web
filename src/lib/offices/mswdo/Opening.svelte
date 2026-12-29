<script>
	import Folder from './Folder.svelte';
	import { needs } from './content.js';

	/** The question the page starts with. `pick` opens the answer below it. */
	let { title, tagline, chosen, pick } = $props();

	let hovered = $state('');
	const need = $derived(needs.find((n) => n.id === (hovered || chosen)));
	const program = $derived(need.programs[0]);
	const papers = $derived(
		program.papers.filter((p) => !p.who || p.who.includes(program.who.options[0][0]))
	);
</script>

<section class="opening">
	<div class="words">
		<h1>{title}</h1>
		<p class="tagline">{tagline}</p>
	</div>
	<div class="ask">
		<h2 id="ask">What do you need help with?</h2>
		<ul aria-labelledby="ask">
			{#each needs as item, i (item.id)}
				<li style:--i={i}>
					<button
						class:chosen={chosen === item.id}
						aria-pressed={chosen === item.id}
						onclick={() => pick(item.id)}
						onpointerenter={(e) => e.pointerType === 'mouse' && (hovered = item.id)}
						onpointerleave={() => (hovered = '')}
						onfocus={() => (hovered = item.id)}
						onblur={() => (hovered = '')}
					>
						<item.icon size={22} strokeWidth={1.75} aria-hidden="true" />
						{item.text}
					</button>
				</li>
			{/each}
		</ul>
	</div>
	<div class="preview">
		<Folder
			id={program.id}
			title={program.title}
			{papers}
			ready={papers.map((p) => p.id).slice(0, -1)}
			text={`${papers.length} ${papers.length === 1 ? 'paper' : 'papers'} to bring`}
		/>
	</div>
</section>

<style>
	.opening {
		display: grid;
		grid-template-columns: minmax(0, 1.75fr) minmax(0, 1fr);
		grid-template-rows: auto auto;
		gap: 2.5rem clamp(2rem, 6vw, 7rem);
		padding: clamp(7.5rem, 17vh, 10rem) clamp(1.25rem, 4.5vw, 5rem) clamp(3rem, 6vw, 5rem);
		background: #181d39;
		color: #fff;
	}
	h1 {
		max-width: 46rem;
		font-size: clamp(2.1rem, 3.6vw, 3.6rem);
		font-weight: 600;
		line-height: 1.02;
		letter-spacing: -0.025em;
		text-wrap: balance;
	}
	.tagline {
		max-width: 40rem;
		margin-top: 1rem;
		color: #d3daf0;
		line-height: 1.6;
	}
	h2 {
		font-size: 1.375rem;
		font-weight: 600;
	}
	ul {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 0.6rem;
		margin-top: 1rem;
	}
	button {
		display: flex;
		align-items: center;
		gap: 0.8rem;
		width: 100%;
		height: 100%;
		min-height: 4rem;
		padding: 0.7rem 1rem;
		border-radius: 0.4rem;
		/* Yellow rises from the bottom on the one you point at */
		background: linear-gradient(#fccb04 0 0) no-repeat 0 100% / 100% 0 #262d54;
		color: #fff;
		font-weight: 500;
		line-height: 1.3;
		text-align: left;
		cursor: pointer;
		transition:
			background-size 0.32s cubic-bezier(0.2, 0.8, 0.25, 1),
			color 0.2s;
	}
	button :global(svg) {
		flex: none;
		color: #fccb04;
		transition:
			color 0.2s,
			transform 0.45s cubic-bezier(0.3, 2, 0.5, 1);
	}
	button:hover,
	.chosen {
		background-size: 100% 100%;
		color: #181d39;
	}
	button:hover :global(svg),
	.chosen :global(svg) {
		color: #181d39;
	}
	button:hover :global(svg) {
		transform: scale(1.18) rotate(-8deg);
	}
	button:active {
		transform: scale(0.98);
	}
	button:focus-visible {
		outline: 3px solid #fff;
		outline-offset: 2px;
	}
	.preview {
		grid-row: 1 / 3;
		grid-column: 2;
		align-self: end;
		max-width: 26rem;
		width: 100%;
		justify-self: end;
	}
	.words > *,
	h2,
	li,
	.preview {
		animation: up 0.75s cubic-bezier(0.2, 0.8, 0.25, 1) backwards;
	}
	.tagline {
		animation-delay: 0.1s;
	}
	h2 {
		animation-delay: 0.18s;
	}
	li {
		animation-delay: calc(0.22s + var(--i) * 35ms);
	}
	.preview {
		animation-delay: 0.35s;
	}
	@keyframes up {
		from {
			opacity: 0;
			transform: translateY(1.6rem);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.words > *,
		h2,
		li,
		.preview {
			animation: none;
		}
		button,
		button :global(svg) {
			transition: none;
		}
	}
	@media (max-width: 1099px) {
		ul {
			grid-template-columns: 1fr 1fr;
		}
	}
	@media (max-width: 899px) {
		.opening {
			grid-template-columns: minmax(0, 1fr);
			gap: 1.75rem;
			padding-top: 6.5rem;
		}
		.preview {
			display: none;
		}
	}
	@media (max-width: 599px) {
		.tagline {
			font-size: 0.9375rem;
		}
		ul {
			gap: 0.5rem;
		}
		button {
			flex-direction: column;
			align-items: flex-start;
			gap: 0.5rem;
			padding: 0.75rem 0.8rem;
			font-size: 0.9375rem;
		}
	}
</style>
