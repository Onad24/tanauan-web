<script>
	import { words } from '$lib/offices/planning/reveal.js';
	import { bins } from './content.js';

	/** Sort one piece of garbage at a time. Every bin keeps what was put in it. */
	// Mixed order: one from each bin in turn, starting from a different bin each round
	const all = [0, 1, 2, 3, 4].flatMap((r) =>
		[2, 0, 3, 1].map((_, k, order) => {
			const bin = bins[order[(k + r) % 4]];
			return bin.items[r] && { name: bin.items[r], bin: bin.id };
		})
	);
	const items = all.filter(Boolean);
	let at = $state(0);
	let wrong = $state('');
	let tries = $state(0);
	let shown = $state(false);
	const item = $derived(items[at]);
	const inside = $derived((id) =>
		items.filter((x, i) => x.bin === id && (shown || i < at)).map((x) => x.name)
	);
	const finished = $derived(shown || !item);

	function drop(id) {
		if (finished) return;
		if (id === item.bin) {
			at += 1;
			wrong = '';
		} else {
			wrong = id;
			tries += 1;
		}
	}
	function restart() {
		at = 0;
		wrong = '';
		shown = false;
	}
</script>

<section class="sort">
	<div class="top">
		<div>
			<h2 use:words>Which bin does it go in?</h2>
			<p>Sort your garbage before you put it outside on collection day.</p>
		</div>
		<div class="turn" aria-live="polite">
			{#if finished}
				<p class="item">All sorted</p>
				<button class="text" onclick={restart}>Sort them again</button>
			{:else}
				{#key at + '-' + tries}
					<p class="item" class:shake={wrong}>{item.name}</p>
				{/key}
				<p class="hint">
					{wrong
						? `Not ${bins.find((b) => b.id === wrong).name.toLowerCase()}. Try another bin.`
						: 'Tap the right bin'}
				</p>
				<button class="text" onclick={() => (shown = true)}>Show all the answers</button>
			{/if}
		</div>
	</div>
	<div class="bins">
		{#each bins as bin (bin.id)}
			<button class="bin {bin.id}" class:no={wrong === bin.id} onclick={() => drop(bin.id)}>
				<span class="lid"></span>
				<span class="box">
					<strong>{bin.name}</strong>
					<small lang="fil">{bin.local}</small>
					<span class="in">
						{#each inside(bin.id) as name (name)}<span>{name}</span>{/each}
					</span>
				</span>
			</button>
		{/each}
	</div>
</section>

<style>
	.sort {
		padding: clamp(3.5rem, 7vw, 6rem) clamp(1.25rem, 4.5vw, 5rem);
		background: var(--pale);
	}
	.top {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
		align-items: end;
		gap: 1.5rem 4rem;
	}
	h2 {
		font-size: clamp(1.8rem, 3.2vw, 3.1rem);
		font-weight: 600;
		line-height: 1.05;
		letter-spacing: -0.025em;
	}
	h2 + p {
		max-width: 30rem;
		margin-top: 1rem;
		line-height: 1.6;
	}
	.turn {
		min-height: 7.5rem;
		text-align: center;
	}
	.item {
		display: inline-block;
		padding: 0.8rem 1.4rem;
		border-radius: 0.4rem;
		background: #181d39;
		color: #fff;
		font-family: 'Saira', 'Inter', sans-serif;
		font-size: 1.375rem;
		font-weight: 600;
		animation: deal 0.45s cubic-bezier(0.3, 1.5, 0.5, 1);
	}
	.shake {
		animation: shake 0.4s;
	}
	@keyframes deal {
		from {
			opacity: 0;
			transform: translateY(-1.5rem) rotate(-5deg);
		}
	}
	@keyframes shake {
		25%,
		75% {
			transform: translateX(-0.5rem);
		}
		50% {
			transform: translateX(0.5rem);
		}
	}
	.hint {
		margin-top: 0.5rem;
	}
	.text {
		display: block;
		margin: 0.3rem auto 0;
		color: var(--blue);
		font-weight: 600;
		text-decoration: underline;
		text-underline-offset: 0.25em;
		cursor: pointer;
	}
	.bins {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 1.25rem;
		margin-top: 2rem;
	}
	.bin {
		--c: var(--blue);
		--ink: #fff;
		display: flex;
		flex-direction: column;
		text-align: left;
		cursor: pointer;
	}
	.recycle {
		--c: #181d39;
	}
	.residual {
		--c: var(--grey);
	}
	.special {
		--c: #fccb04;
		--ink: #181d39;
	}
	.lid {
		position: relative;
		height: 0.9rem;
		margin-inline: -0.35rem;
		border-radius: 0.35rem 0.35rem 0 0;
		background: var(--c);
		transform-origin: 0 100%;
		transition: transform 0.35s cubic-bezier(0.3, 1.5, 0.5, 1);
	}
	.lid::before {
		content: '';
		position: absolute;
		top: -0.4rem;
		left: 50%;
		width: 2.4rem;
		height: 0.45rem;
		border-radius: 0.3rem 0.3rem 0 0;
		background: var(--c);
		transform: translateX(-50%);
	}
	.bin:hover .lid,
	.bin:focus-visible .lid {
		transform: rotate(-9deg);
	}
	.box {
		flex: 1;
		min-height: 15.5rem;
		margin-top: 0.25rem;
		padding: 1rem 1.1rem;
		clip-path: polygon(0 0, 100% 0, 95% 100%, 5% 100%);
		background: var(--c);
		color: var(--ink);
	}
	strong {
		display: block;
		font-family: 'Saira', 'Inter', sans-serif;
		font-size: 1.25rem;
		font-weight: 600;
	}
	small {
		font-size: 0.9375rem;
	}
	.in {
		display: block;
		margin: 0.6rem 0 0 0.4rem;
	}
	.in span {
		display: block;
		padding: 0.2rem 0;
		line-height: 1.35;
		animation: fall 0.5s cubic-bezier(0.3, 1.4, 0.5, 1);
	}
	@keyframes fall {
		from {
			opacity: 0;
			transform: translateY(-4rem);
		}
	}
	button:focus-visible {
		outline: 3px solid #181d39;
		outline-offset: 4px;
	}
	@media (prefers-reduced-motion: reduce) {
		.item,
		.shake,
		.in span {
			animation: none;
		}
		.lid {
			transition: none;
		}
	}
	@media (max-width: 899px) {
		.top {
			grid-template-columns: minmax(0, 1fr);
		}
		.turn {
			text-align: left;
		}
		.text {
			margin-inline: 0;
		}
		.bins {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}
	@media (max-width: 599px) {
		.bins {
			gap: 1.25rem 1rem;
		}
		.box {
			min-height: 16rem;
			padding: 0.8rem;
		}
		strong {
			font-size: 1.0625rem;
		}
		.in {
			font-size: 0.9375rem;
		}
	}
</style>
