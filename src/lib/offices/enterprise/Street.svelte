<script>
	import Picks from '../Picks.svelte';
	/** The public facilities of the town, on one street */
	const places = {
		market: [
			'Public market',
			'Rent a stall, pay your rent or report a problem at the market.',
			'/Departments/Market'
		],
		slaughter: [
			'Slaughterhouse',
			'See what to bring before you have an animal slaughtered and inspected.',
			'/Departments/Slaugtherhouse'
		],
		cemetery: [
			'Public cemetery',
			'See the fees for a grave or niche and how to get a burial permit.',
			'/Departments/Cemetery'
		]
	};
	let chosen = $state('market');
</script>

<svg viewBox="0 0 600 240" class={chosen} aria-hidden="true">
	<path fill="#232a54" d="M0 0h600v240H0z" /><path fill="#3a4478" d="M0 196h600v44H0z" /><path
		stroke="#8b95b5"
		stroke-width="4"
		stroke-dasharray="26 20"
		d="M0 220h600"
	/>
	<g class="market">
		<path fill="#b9c6dc" d="M30 96h190v100H30z" /><path fill="#fff" d="M20 70h210l12 34H8z" />
		{#each [0, 1, 2, 3] as i (i)}<path
				fill="#d9503f"
				d="M{44 + i * 52} 70h26l{3 + i * 2} 34h-29z"
			/>{/each}
		<path fill="#181d39" d="M46 128h46v36H46zM102 128h46v36h-46zM158 128h46v36h-46z" /><path
			fill="#fccb04"
			d="M52 156a7 7 0 0 1 14 0zM70 156a7 7 0 0 1 14 0z"
		/><path fill="#6fd08c" d="M108 156a7 7 0 0 1 14 0zM126 156a7 7 0 0 1 14 0z" /><path
			fill="#f0826f"
			d="M164 156a7 7 0 0 1 14 0zM182 156a7 7 0 0 1 14 0z"
		/>
	</g>
	<g class="slaughter">
		<path fill="#dbe4f0" d="M262 102h130v94H262z" /><path
			fill="#0674a8"
			d="M254 102l73-40 73 40z"
		/><path fill="#181d39" d="M306 136h42v60h-42z" /><path
			fill="#55609a"
			d="M274 122h20v18h-20zM360 122h20v18h-20z"
		/><circle cx="327" cy="86" r="9" fill="#fff" /><path
			stroke="#0674a8"
			stroke-width="3"
			fill="none"
			d="M322 86l4 4 7-8"
		/>
	</g>
	<g class="cemetery">
		<path fill="#8b95b5" d="M430 146h146v50H430z" /><path
			fill="#b9c6dc"
			d="M476 120q27-34 54 0v76h-54z"
		/><path fill="#181d39" d="M488 138h30v58h-30z" /><path
			fill="#fff"
			d="M500 84h6v9h9v6h-9v14h-6V99h-9v-6h9z"
		/>
	</g>
</svg>
<div aria-live="polite">
	<h2>{places[chosen][0]}</h2>
	<p>{places[chosen][1]}</p>
	<a href={places[chosen][2]}>Open its page</a>
</div>
<Picks
	options={Object.entries(places).map(([id, p]) => [id, p[0]])}
	{chosen}
	pick={(id) => (chosen = id)}
	label="Which place?"
/>

<style>
	svg {
		display: block;
		width: 100%;
	}
	g {
		opacity: 0.35;
		transform-box: fill-box;
		transform-origin: 50% 100%;
		transition:
			opacity 0.35s,
			transform 0.5s cubic-bezier(0.3, 1.5, 0.5, 1);
	}
	.market .market,
	.slaughter .slaughter,
	.cemetery .cemetery {
		opacity: 1;
		transform: scale(1.05);
	}
	div {
		min-height: 8.6rem;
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
		g {
			transition: none;
		}
	}
</style>
