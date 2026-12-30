<script>
	import Picks from '../Picks.svelte';
	import { mayor } from './content.js';

	/** Your letter crosses the Mayor's desk, then goes to the office that does the work */
	let { chosen, pick } = $props();
	const { programs } = mayor.needs[0];
	const program = $derived(programs.find((p) => p.id === chosen));
</script>

<svg viewBox="0 0 600 230" aria-hidden="true">
	<path fill="#084c73" d="M0 0h600v230H0z" />
	<path fill="#2a83b1" d="M0 172h600v58H0z" />
	<path fill="#1a73a3" d="M236 34h128v138H236z" /><path fill="#fccb04" d="M296 48h8v60h-8z" /><path
		fill="#7cc7ea"
		d="M304 48h40v14h-40z"
	/><path fill="#d9503f" d="M304 62h40v14h-40z" /><path fill="#fff" d="M304 48l16 14-16 14z" />
	<path fill="#b9c6dc" d="M196 138h208v14H196z" /><path fill="#9fb8ca" d="M210 152h180v48H210z" />
	<path fill="#dbe4f0" d="M20 150h104v50H20z" /><path fill="#6db4d6" d="M34 162h76v8H34z" />
	<path fill="#dbe4f0" d="M476 112h104v88H476z" /><path
		fill="#6db4d6"
		d="M490 126h22v20h-22zM544 126h22v20h-22zM514 160h28v40h-28z"
	/>
	{#key chosen}
		<g class="letter">
			<path fill="#fff" stroke="#9fb8ca" stroke-width="2" d="M-26-34h52v34h-52z" /><path
				fill="none"
				stroke="#9fb8ca"
				stroke-width="2"
				d="M-26-34l26 20 26-20"
			/>
			<circle class="seal" r="9" cx="0" cy="-12" fill="#fccb04" />
		</g>
	{/key}
</svg>
<ol>
	<li>You bring the letter</li>
	<li>Mayor's Office</li>
	<li aria-live="polite">{program.office}</li>
</ol>
<Picks
	options={programs.map((p) => [p.id, p.label])}
	{chosen}
	{pick}
	label="What is your request?"
/>

<style>
	svg {
		display: block;
		width: 100%;
	}
	.letter {
		transform: translate(528px, 110px);
		animation: go 2.6s cubic-bezier(0.5, 0, 0.3, 1);
	}
	@keyframes go {
		0% {
			transform: translate(72px, 148px);
		}
		35%,
		60% {
			transform: translate(300px, 138px);
		}
	}
	.seal {
		animation: seal 1.5s steps(1);
	}
	@keyframes seal {
		from {
			opacity: 0;
		}
	}
	ol {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		min-height: 4.4rem;
		align-items: center;
		background: #fff;
		color: #181d39;
		font-weight: 600;
		text-align: center;
		line-height: 1.3;
	}
	li {
		padding: 0.5rem;
	}
	@media (prefers-reduced-motion: reduce) {
		.letter,
		.seal {
			animation: none;
		}
	}
</style>
