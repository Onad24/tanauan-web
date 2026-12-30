<script>
	import Picks from '../Picks.svelte';
	import { plots } from './content.js';

	/** The cemetery at dusk. The chosen place gets a candle, and its fee. */
	let { chosen, pick } = $props();
	const plot = $derived(plots.find((p) => p.id === chosen));
	const niche = $derived(['five', 'ten', 'renew'].includes(chosen));
</script>

{#snippet candle(x, y)}
	<g class="candle" transform="translate({x} {y})">
		<circle r="26" cy="-16" fill="#fccb04" opacity=".18" />
		<path fill="#fff" d="M-3-10h6V4h-6z" />
		<path class="flame" fill="#fccb04" d="M0-24q7 8 0 14q-7-6 0-14z" />
	</g>
{/snippet}
<svg viewBox="0 0 600 260" aria-hidden="true">
	<path fill="#084c73" d="M0 0h600v260H0z" />
	<path fill="#1a73a3" d="M0 150q150-60 320-26t280-20v156H0z" />
	<path fill="#2a83b1" d="M0 206h600v54H0z" />
	<g fill="#9fb8ca">
		{#each [50, 110, 170] as x (x)}<path d="M{x} 160h8v14h14v8h-14v32h-8v-32h-14v-8h14z" />{/each}
	</g>
	<path fill="#b9c6dc" d="M236 92h176v120H236z" />
	{#each [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] as i (i)}
		<path
			fill={niche && i === 6 ? '#fff' : '#6db4d6'}
			d="M{244 + (i % 4) * 41} {100 + Math.floor(i / 4) * 37}h35v31h-35z"
		/>
	{/each}
	<path
		fill="#dbe4f0"
		d="M456 130l54-30 54 30v10H456zM464 140h12v66h-12zM544 140h12v66h-12zM456 206h108v8H456z"
	/>
	{#key chosen}
		{#if chosen === 'grave'}{@render candle(114, 220)}{:else if niche}{@render candle(
				343,
				163
			)}{:else}{@render candle(510, 200)}{/if}
	{/key}
</svg>
<p aria-live="polite">
	<strong>{plot.fee}</strong>{#if plot.note}<span>{plot.note}</span>{/if}
</p>
<Picks
	options={plots.map((p) => [p.id, p.name])}
	{chosen}
	{pick}
	label="Which place in the cemetery?"
/>

<style>
	svg {
		display: block;
		width: 100%;
	}
	.candle {
		animation: light 0.9s;
	}
	@keyframes light {
		from {
			opacity: 0;
		}
	}
	.flame {
		transform-box: fill-box;
		transform-origin: 50% 100%;
		animation: flicker 1.6s ease-in-out 4 alternate;
	}
	@keyframes flicker {
		to {
			transform: scale(0.85, 1.12);
		}
	}
	p {
		min-height: 6.3rem;
		padding: 1rem 1.2rem;
		background: #fff;
		color: #181d39;
	}
	strong {
		font-size: 1.1875rem;
	}
	span {
		display: block;
		margin-top: 0.25rem;
		font-size: 0.9375rem;
	}
	@media (prefers-reduced-motion: reduce) {
		.candle,
		.flame {
			animation: none;
		}
	}
</style>
