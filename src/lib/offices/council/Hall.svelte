<script>
	import Picks from '../Picks.svelte';
	import { council } from './content.js';

	/** The session hall. Your request goes from the desk to a committee, then to the whole council. */
	let { chosen, pick } = $props();
	const { programs } = council.needs[0];
	const spots = {
		desk: [90, 238, 'You submit it at the office'],
		committee: [186, 142, 'A committee studies it'],
		council: [300, 176, 'The whole council votes on it'],
		chair: [300, 82, 'The Vice Mayor says yes or no'],
		out: [510, 238, 'You receive the result']
	};
	const path = $derived(programs.find((p) => p.id === chosen).path);
	let at = $state(0);
	const now = $derived(path[Math.min(at, path.length - 1)]);
	const seats = Array.from({ length: 10 }, (_, i) => {
		const a = Math.PI * (1 - i / 9);
		return [300 + Math.cos(a) * 158, 98 + Math.sin(a) * 118];
	});
	function choose(id) {
		pick(id);
		at = 0;
	}
</script>

<svg viewBox="0 0 600 270" aria-hidden="true">
	<path fill="#084c73" d="M0 0h600v270H0z" />
	<path fill="#1a73a3" d="M130 20h340v190q-170 60-340 0z" />
	<path fill="#9fb8ca" d="M240 52h120v26H240z" /><circle
		class:lit={now === 'chair' || now === 'council'}
		cx="300"
		cy="38"
		r="14"
	/>
	{#each seats as [x, y], i (i)}
		<circle
			class:lit={now === 'council' || (now === 'committee' && i < 3)}
			style:--i={i}
			cx={x}
			cy={y}
			r="12"
		/>
	{/each}
	<path fill="#b9c6dc" d="M40 246h100v12H40zM460 246h100v12H460z" />
	<g class="paper" style:transform="translate({spots[now][0]}px, {spots[now][1]}px)">
		<path fill="#fff" d="M-15-20h30v40h-30z" /><path
			stroke="#7cc7ea"
			stroke-width="3"
			d="M-9-11H9M-9-3H9M-9 5H2"
		/>
		{#if now === 'out'}<circle cx="8" cy="13" r="7" fill="#fccb04" />{/if}
	</g>
</svg>
<div class="now">
	<p aria-live="polite">{at + 1}. {spots[now][2]}</p>
	<button onclick={() => (at = (at + 1) % path.length)}
		>{at === path.length - 1 ? 'Start again' : 'Next'}</button
	>
</div>
<Picks options={programs.map((p) => [p.id, p.label])} {chosen} pick={choose} />

<style>
	svg {
		display: block;
		width: 100%;
	}
	circle {
		fill: #6db4d6;
		transition: fill 0.3s calc(var(--i, 0) * 50ms);
	}
	.lit {
		fill: #fccb04;
	}
	.paper {
		transition: transform 0.9s cubic-bezier(0.5, 0, 0.2, 1);
	}
	.now {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		padding: 0.7rem 0.9rem 0.7rem 1.1rem;
		background: #fff;
		color: #181d39;
		font-weight: 600;
	}
	button {
		flex: none;
		padding: 0.5rem 1rem;
		border-radius: 0.3rem;
		background: #181d39;
		color: #fff;
		cursor: pointer;
	}
	button:hover {
		background: #0674a8;
	}
	button:focus-visible {
		outline: 3px solid #0674a8;
		outline-offset: 2px;
	}
	@media (prefers-reduced-motion: reduce) {
		.paper,
		circle {
			transition: none;
		}
	}
</style>
