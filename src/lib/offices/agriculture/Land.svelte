<script>
	import Picks from '../Picks.svelte';
	import { needs } from './content.js';

	/** Tanauan from the coconut hills to the sea. Pick the part you work in. */
	let { chosen, pick } = $props();
	const zone = (id) => ({ class: chosen === id ? 'on' : '', onclick: () => pick(id) });
</script>

<!-- The buttons below do the same for keyboards and screen readers -->
<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
<svg viewBox="0 0 600 300" aria-hidden="true">
	<path fill="#232a54" d="M0 0h600v300H0z" />
	<circle cx="470" cy="62" r="26" fill="#fccb04" />
	<path fill="#2c3668" d="M0 130l90-60 110 50 90-38 120 58v40H0z" />
	<g {...zone('coconut')}>
		<path fill="#2f6b4f" d="M0 128q90-30 190 14l-20 60H0z" />
		{#each [[40, 130], [92, 122], [142, 138]] as [x, y] (x)}
			<path fill="none" stroke="#a88660" stroke-width="6" d="M{x} {y + 20}q6-34 0-62" />
			<path
				class="sway"
				fill="none"
				stroke="#6fd08c"
				stroke-width="6"
				stroke-linecap="round"
				d="M{x} {y - 42}q-16-14-30 2M{x} {y - 42}q16-14 30 2M{x} {y - 42}q-18 2-22 18M{x} {y -
					42}q18 2 22 18"
			/>
		{/each}
	</g>
	<g {...zone('crops')}>
		<path fill="#4c9a68" d="M0 196l170-6 130 14 30 96H0z" />
		<path
			class="rows"
			fill="none"
			stroke="#9fdc8c"
			stroke-width="5"
			stroke-dasharray="4 9"
			d="M10 222l280-6M6 246l298-6M0 272l314-4"
		/>
	</g>
	<g {...zone('animals')}>
		<path fill="#7fae5c" d="M190 142l180-6 40 58-110 10-130-14z" />
		<path fill="#dfe6ee" d="M250 158q0-12 14-12h34q12 0 12 12v10h-60z" /><circle
			cx="318"
			cy="152"
			r="9"
			fill="#dfe6ee"
		/>
		<path stroke="#dfe6ee" stroke-width="5" d="M256 166v14M302 166v14" />
		<path
			stroke="#fff"
			stroke-width="3"
			d="M214 186h150M224 176v18M264 178v18M304 180v18M344 178v18"
		/>
	</g>
	<g {...zone('group')}>
		<path fill="#b9c6dc" d="M352 206h70v44h-70z" /><path
			fill="#d9503f"
			d="M342 208l45-28 45 28z"
		/><path fill="#181d39" d="M378 224h18v26h-18z" />
		{#each [346, 364, 410, 428] as x (x)}<circle cx={x} cy="258" r="6" fill="#d9b38c" /><path
				fill="#fccb04"
				d="M{x - 7} 280v-9q0-6 7-6t7 6v9z"
			/>{/each}
	</g>
	<g {...zone('sea')}>
		<path fill="#0674a8" d="M410 140h190v160H470q-20-50-46-84-20-30-14-76z" />
		<path
			fill="none"
			stroke="#6cb6dc"
			stroke-width="3"
			d="M470 180q14-8 28 0t28 0M500 262q14-8 28 0t28 0M530 160q12-6 24 0"
		/>
		<g class="boat"
			><path fill="#fff" d="M478 216h84l-14 16h-56z" /><path
				stroke="#fff"
				stroke-width="4"
				d="M520 216v-46"
			/><path fill="#fccb04" d="M523 172l28 38h-28z" /><path
				stroke="#dbe4f0"
				stroke-width="3"
				d="M470 238h100"
			/></g
		>
	</g>
</svg>
<Picks
	options={needs.map((n) => [n.id, n.name])}
	{chosen}
	{pick}
	label="What do you grow, raise or catch?"
/>

<style>
	svg {
		display: block;
		width: 100%;
	}
	svg > g {
		opacity: 0.5;
		cursor: pointer;
		transition: opacity 0.35s;
	}
	svg > g:hover {
		opacity: 0.8;
	}
	svg > .on {
		opacity: 1;
	}
	.sway,
	.boat {
		transform-box: fill-box;
		transform-origin: 50% 40%;
	}
	.on .sway {
		animation: sway 1.4s ease-in-out 3 alternate;
	}
	@keyframes sway {
		to {
			transform: rotate(9deg);
		}
	}
	.on .boat {
		animation: sail 1.6s ease-in-out 4 alternate;
	}
	@keyframes sail {
		to {
			transform: translate(-14px, 4px) rotate(-3deg);
		}
	}
	.on .rows {
		animation: grow 1.4s linear 2;
	}
	@keyframes grow {
		to {
			stroke-dashoffset: -26;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.sway,
		.boat,
		.rows {
			animation: none !important;
		}
	}
</style>
