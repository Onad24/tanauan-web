<script>
	import { steps } from './content.js';

	/** A shelf of records. Pull out each volume to follow how a law is made. */
	let at = $state(0);
</script>

<div class="shelf" role="group" aria-label="How a town law is made">
	{#each steps as [name], i (name)}
		<button aria-pressed={at === i} aria-label="{i + 1}. {name}" onclick={() => (at = i)}
			><b>{i + 1}</b></button
		>
	{/each}
</div>
<div class="open" aria-live="polite">
	<h2>{steps[at][0]}</h2>
	<p>{steps[at][1]}</p>
</div>
<button class="next" onclick={() => (at = (at + 1) % steps.length)}
	>{at === steps.length - 1 ? 'Start again' : 'Next step'}</button
>

<style>
	.shelf {
		display: flex;
		align-items: flex-end;
		gap: 0.4rem;
		height: 13rem;
		padding: 0 6%;
		border-bottom: 0.9rem solid #6db4d6;
		background: #084c73;
	}
	.shelf button {
		flex: 1;
		display: flex;
		align-items: flex-end;
		justify-content: center;
		height: 9.2rem;
		padding-bottom: 0.9rem;
		border-radius: 0.2rem 0.2rem 0 0;
		background: linear-gradient(transparent 1.2rem, #fff4 0 1.5rem, transparent 0) #0674a8;
		color: #fff;
		font-size: 1.375rem;
		cursor: pointer;
		transition:
			height 0.45s cubic-bezier(0.3, 1.5, 0.5, 1),
			background-color 0.3s;
	}
	.shelf button:nth-child(even) {
		height: 8.4rem;
		background-color: #2478a5;
	}
	.shelf button:hover {
		height: 9.8rem;
	}
	.shelf button[aria-pressed='true'] {
		height: 11.4rem;
		background-color: #fccb04;
		color: #181d39;
	}
	button:focus-visible {
		outline: 3px solid #fff;
		outline-offset: 2px;
	}
	.open {
		min-height: 8.6rem;
		padding: 1.1rem 1.25rem;
		background: #fff;
		color: #181d39;
	}
	h2 {
		font-size: 1.25rem;
		font-weight: 600;
	}
	p {
		margin-top: 0.3rem;
		line-height: 1.55;
	}
	.next {
		margin-top: 1rem;
		padding: 0.6rem 1.1rem;
		border-radius: 0.3rem;
		background: #fccb04;
		color: #181d39;
		font-weight: 600;
		cursor: pointer;
	}
	@media (prefers-reduced-motion: reduce) {
		.shelf button {
			transition: none;
		}
	}
</style>
