<script>
	import { stages } from './content.js';

	/** One project, from the invitation to the award */
	let step = $state(0);
	const open = $derived(step > 2);
</script>

<div class="table" class:open aria-hidden="true">
	{#each [0, 1, 2] as i (i)}
		<div
			class="bid"
			class:in={step > 1}
			class:out={step > 4 && i !== 1}
			class:won={step > 5 && i === 1}
			style:--i={i}
		>
			<div class="offer"><i></i><i></i><i></i></div>
			<div class="front"></div>
			<div class="flap"></div>
			<b></b>
		</div>
	{/each}
	{#if step < 2}<p>{step ? 'Questions?' : 'Invitation to bid'}</p>{/if}
</div>
<div class="says" aria-live="polite">
	<h2>{step + 1}. {stages[step][0]}</h2>
	<p>{stages[step][1]}</p>
</div>
<div class="go">
	{#if step}<button onclick={() => step--}>Back</button>{/if}
	<button class="next" onclick={() => (step = (step + 1) % stages.length)}
		>{step === stages.length - 1 ? 'Start again' : 'Next step'}</button
	>
</div>

<style>
	.table {
		position: relative;
		display: flex;
		justify-content: center;
		gap: 6%;
		height: 13rem;
		padding-top: 5rem;
		overflow: hidden;
		background: linear-gradient(#084c73 72%, #2a83b1 0);
	}
	.table p {
		position: absolute;
		top: 3.4rem;
		padding: 1.4rem 2rem;
		border: 3px solid #fccb04;
		background: #fff;
		color: #181d39;
		font:
			600 1.375rem 'Saira',
			sans-serif;
	}
	.bid {
		position: relative;
		width: 23%;
		height: 6rem;
		transform: translateY(12rem);
		transition:
			transform 0.6s calc(var(--i) * 90ms) cubic-bezier(0.2, 0.9, 0.3, 1.1),
			opacity 0.4s;
	}
	.in {
		transform: none;
	}
	.out {
		opacity: 0.35;
	}
	.won {
		transform: translateY(-0.6rem) scale(1.1);
	}
	.front,
	.offer,
	.flap {
		position: absolute;
		inset: 0;
	}
	.front {
		background: #dbe4f0;
		clip-path: polygon(0 0, 50% 55%, 100% 0, 100% 100%, 0 100%);
	}
	.flap {
		background: #b9c6dc;
		clip-path: polygon(0 0, 100% 0, 50% 62%);
		transform-origin: 50% 0;
		transition: transform 0.5s calc(var(--i) * 140ms);
	}
	.offer {
		inset: 4% 9% 6%;
		padding: 0.6rem;
		background: #fff;
		transition: transform 0.5s calc(0.3s + var(--i) * 140ms) cubic-bezier(0.2, 0.8, 0.25, 1);
	}
	.offer i {
		display: block;
		height: 4px;
		margin-bottom: 7px;
		background: #9fb8ca;
	}
	b {
		position: absolute;
		top: 46%;
		left: calc(50% - 0.8rem);
		width: 1.6rem;
		height: 1.6rem;
		border-radius: 50%;
		background: #d9503f;
		transition: opacity 0.2s;
	}
	.open .flap {
		transform: scaleY(-0.7);
		z-index: -1;
	}
	.bid {
		z-index: 0;
	}
	.open .offer {
		transform: translateY(-45%);
	}
	.open b {
		opacity: 0;
	}
	.open .won b {
		background: #fccb04;
		opacity: 1;
	}
	.says {
		min-height: 8rem;
		margin-top: 1.1rem;
	}
	h2 {
		font-size: 1.375rem;
		font-weight: 600;
	}
	.says p {
		margin-top: 0.35rem;
		line-height: 1.55;
	}
	.go {
		display: flex;
		gap: 0.6rem;
	}
	button {
		padding: 0.6rem 1.1rem;
		border: 1px solid #9ccbe3;
		border-radius: 0.3rem;
		font-weight: 600;
		cursor: pointer;
	}
	.next {
		border-color: #fccb04;
		background: #fccb04;
		color: #181d39;
	}
	button:focus-visible {
		outline: 3px solid #fff;
		outline-offset: 2px;
	}
	@media (prefers-reduced-motion: reduce) {
		.bid,
		.flap,
		.offer {
			transition: none;
		}
	}
</style>
