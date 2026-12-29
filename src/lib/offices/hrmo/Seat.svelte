<script>
	import Picks from '../Picks.svelte';
	import { hrmo } from './content.js';

	/** A row of desks at the municipal hall. The empty one is yours. */
	let { chosen, pick } = $props();
</script>

{#snippet person(shirt)}
	<circle cx="0" cy="-74" r="17" fill="#d9b38c" />
	<path fill="#181d39" d="M-18-76a18 18 0 0 1 36 0c-10-9-26-9-36 0z" />
	<path fill={shirt} d="M-28-10v-24q0-20 20-20H8q20 0 20 20v24z" />
{/snippet}
<svg viewBox="0 0 600 250" class={chosen} aria-hidden="true">
	<path fill="#232a54" d="M0 0h600v200H0z" />
	<path fill="#2c3668" d="M30 30h90v60H30zM255 30h90v60h-90zM480 30h90v60h-90z" />
	<path fill="#3a4478" d="M0 200h600v50H0z" />
	<g transform="translate(110 178)">{@render person('#0674a8')}</g>
	<g transform="translate(490 178)">{@render person('#8b95b5')}</g>
	<path
		fill="none"
		stroke="#8b95b5"
		stroke-width="6"
		d="M270 178v-58q0-10 10-10h40q10 0 10 10v58"
	/>
	{#key chosen}
		<g transform="translate(300 178)"
			><g class="you">
				{@render person(chosen === 'intern' || chosen === 'immersion' ? '#fff' : '#fccb04')}
				{#if chosen === 'permanent'}<path stroke="#181d39" stroke-width="3" d="M0-52v40" /><circle
						cx="14"
						cy="-34"
						r="5"
						fill="#0674a8"
					/>{/if}
				{#if chosen === 'casual'}<path
						fill="none"
						stroke="#0674a8"
						stroke-width="3"
						d="M-12-53l12 22 12-22"
					/><path fill="#fff" d="M-9-31H9v13H-9z" />{/if}
				{#if chosen === 'intern'}<path fill="#0674a8" d="M-26-92l26-11 26 11-26 11z" /><path
						stroke="#fccb04"
						stroke-width="3"
						d="M22-91v17"
					/>{/if}
				{#if chosen === 'immersion'}<path
						stroke="#0674a8"
						stroke-width="7"
						d="M-17-52v40M17-52v40"
					/>{/if}
				{#if ['certificate', 'staff'].includes(chosen)}<path
						fill="#fff"
						stroke="#181d39"
						stroke-width="2"
						d="M12-52h32v40H12z"
					/><path stroke="#8b95b5" stroke-width="3" d="M18-42h20M18-34h20M18-26h12" />{/if}
			</g></g
		>
	{/key}
	{#each [110, 300, 490] as x (x)}
		<path fill={x === 300 ? '#fff' : '#b9c6dc'} d="M{x - 65} 166h130v11h-130z" />
		<path fill={x === 300 ? '#dbe4f0' : '#8b95b5'} d="M{x - 58} 177h116v40h-116z" />
	{/each}
	<path fill="#181d39" d="M262 188h76v18h-76z" /><path
		stroke="#fccb04"
		stroke-width="4"
		d="M276 197h48"
	/>
</svg>
<Picks
	options={hrmo.needs[0].programs.map((p) => [p.id, p.label])}
	{chosen}
	{pick}
	label="Why are you coming?"
/>

<style>
	svg {
		display: block;
		width: 100%;
	}
	.you {
		animation: sit 0.6s cubic-bezier(0.3, 1.4, 0.5, 1);
	}
	@keyframes sit {
		from {
			opacity: 0;
			transform: translate(90px, -10px);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.you {
			animation: none;
		}
	}
</style>
