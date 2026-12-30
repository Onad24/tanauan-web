<script>
	import Picks from '../Picks.svelte';
	import { doors } from './content.js';

	/** The municipal hall: pick what you came for and the right window lights up */
	let chosen = $state('papers');
	const at = $derived(doors.findIndex((d) => d[0] === chosen));
</script>

<svg viewBox="0 0 600 270" aria-hidden="true">
	<path fill="#084c73" d="M0 0h600v270H0z" /><path fill="#2a83b1" d="M0 240h600v30H0z" />
	<path fill="#b9c6dc" d="M60 90h480v150H60z" /><path
		fill="#dbe4f0"
		d="M200 90l100-54 100 54z"
	/><path fill="#9fb8ca" d="M50 84h500v10H50zM60 162h480v6H60z" />
	<path stroke="#dbe4f0" stroke-width="4" d="M300 38V6" /><path
		fill="#fccb04"
		d="M302 6h26l-8 8 8 8h-26z"
	/>
	{#each doors as d, i (d[0])}
		{@const x = 82 + (i % 4) * 116 + (i % 4 > 1 ? 22 : 0) - (i % 4 < 2 ? 0 : 0)}
		{@const y = i < 4 ? 108 : 180}
		<path class="window" class:lit={i === at} d="M{x} {y}h66v42h-66z" />
		<path stroke="#9fb8ca" stroke-width="3" d="M{x + 33} {y}v42M{x} {y + 21}h66" />
	{/each}
	<path fill="#181d39" d="M276 184h48v56h-48z" />
</svg>
<div aria-live="polite">
	<h2>{doors[at][2]}</h2>
	<p>{doors[at][3]}</p>
	<a href={doors[at][4]}>Open its page</a>
</div>
<Picks
	options={doors.map((d) => [d[0], d[1]])}
	{chosen}
	pick={(id) => (chosen = id)}
	label="What did you come for?"
/>

<style>
	svg {
		display: block;
		width: 100%;
	}
	.window {
		fill: #1a73a3;
		transition: fill 0.35s;
	}
	.lit {
		fill: #fccb04;
	}
	div {
		min-height: 9.2rem;
		padding: 1rem 1.2rem;
		background: #fff;
		color: #181d39;
	}
	h2 {
		font-size: 1.25rem;
		font-weight: 600;
	}
	p {
		margin: 0.25rem 0 0.6rem;
		line-height: 1.5;
	}
	a {
		color: #0674a8;
		font-weight: 600;
		text-decoration: underline;
		text-underline-offset: 0.25em;
	}
	a:focus-visible {
		outline: 3px solid #0674a8;
		outline-offset: 2px;
	}
	@media (prefers-reduced-motion: reduce) {
		.window {
			transition: none;
		}
	}
</style>
