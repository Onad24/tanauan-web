<script>
	import { words } from '$lib/offices/planning/reveal.js';

	/** From an empty lot to moving in. The building grows with each step. */
	const steps = [
		{
			name: 'Clear your lot',
			text: 'Get your zoning and locational clearances from the Planning Office, and your barangay clearance.'
		},
		{
			name: 'Submit your plans',
			text: 'Your engineer or architect signs the plans and forms. Bring them with your papers to the Engineering Office.'
		},
		{
			name: 'Have them checked',
			text: 'The office reviews your papers. The fire station checks the plans for fire safety.'
		},
		{
			name: 'Pay and get the permit',
			text: "Pay at the Treasurer's Office, then receive your building permit."
		},
		{
			name: 'Build',
			text: 'Post a signboard with your permit number and date. Write each activity in the logbook at the site.'
		},
		{
			name: 'Move in',
			text: 'Submit your logbook and as-built plans, pass the final inspection, and get your occupancy permit.'
		}
	];
	let at = $state(0);
</script>

<section class="stages">
	<div>
		<h2 use:words>From empty lot to moving in</h2>
		<ol>
			{#each steps as step, i (step.name)}
				<li class:past={i < at}>
					<button aria-expanded={at === i} onclick={() => (at = i)}>
						<span class="mark" aria-hidden="true"></span>{step.name}
					</button>
					<div class="more" class:open={at === i}><p>{step.text}</p></div>
				</li>
			{/each}
		</ol>
	</div>
	<svg viewBox="0 0 520 400" class="s{at}" aria-hidden="true">
		<path fill="#dbe4f0" d="M0 0h520v400H0z" />
		<circle class="sun" cx="420" cy="90" r="34" fill="#fccb04" />
		<path fill="#b9c6dc" d="M0 270q90-70 190-20t170-10 160 10v80H0z" />
		<path fill="#8b95b5" d="M0 320h520v80H0z" />
		<g class="stakes">
			<path stroke="#181d39" stroke-width="5" d="M110 330v-34M410 330v-34" />
			<path stroke="#fff" stroke-width="2" stroke-dasharray="7 5" d="M110 304h300" />
			<path fill="var(--blue)" d="M112 296l24 8-24 8zM408 296l-24 8 24 8z" />
		</g>
		<path
			class="plan"
			d="M140 330V200l120-80 120 80v130zM140 200h240M170 230h50v45h-50zM300 230h50v45h-50zM238 330v-70h44v70"
		/>
		<g class="tick">
			<circle cx="380" cy="150" r="26" fill="var(--blue)" />
			<path
				fill="none"
				stroke="#fff"
				stroke-width="6"
				stroke-linecap="round"
				d="M368 151l9 9 16-18"
			/>
		</g>
		<g class="board">
			<path stroke="#181d39" stroke-width="6" d="M440 330v-60M484 330v-60" />
			<path fill="#fff" stroke="#181d39" stroke-width="4" d="M424 218h76v54h-76z" />
			<path stroke="var(--blue)" stroke-width="5" d="M434 234h56M434 246h56M434 258h30" />
		</g>
		<g class="walls">
			<path fill="#fff" d="M140 200h240v130H140z" />
			<path fill="#181d39" class="glass" d="M170 230h50v45h-50zM300 230h50v45h-50z" />
			<path fill="#8b95b5" class="entry" d="M238 260h44v70h-44z" />
		</g>
		<path class="roof" fill="var(--blue)" d="M120 204l140-94 140 94z" />
	</svg>
</section>

<style>
	.stages {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
		align-items: center;
		gap: 2.5rem clamp(2.5rem, 6vw, 7rem);
		padding: clamp(3.5rem, 7vw, 6rem) clamp(1.25rem, 4.5vw, 5rem);
		background: var(--pale);
	}
	h2 {
		font-size: clamp(1.8rem, 3.2vw, 3.1rem);
		font-weight: 600;
		line-height: 1.05;
		letter-spacing: -0.025em;
		text-wrap: balance;
	}
	ol {
		min-height: 27rem;
		margin-top: 1.5rem;
	}
	li {
		border-top: 1px solid var(--line);
	}
	button {
		display: flex;
		align-items: center;
		gap: 0.9rem;
		width: 100%;
		padding: 0.75rem 0;
		font-family: 'Saira', 'Inter', sans-serif;
		font-size: 1.1875rem;
		font-weight: 600;
		text-align: left;
		cursor: pointer;
	}
	button:focus-visible {
		outline: 3px solid var(--blue);
		outline-offset: 2px;
	}
	.mark {
		width: 1rem;
		height: 1rem;
		border: 2px solid var(--grey);
		transition: background 0.3s;
	}
	.past .mark {
		border-color: var(--blue);
		background: var(--blue);
	}
	[aria-expanded='true'] .mark {
		border-color: #181d39;
		background: #fccb04;
	}
	.more {
		display: grid;
		grid-template-rows: 0fr;
		visibility: hidden;
		transition:
			grid-template-rows 0.4s cubic-bezier(0.2, 0.8, 0.25, 1),
			visibility 0.4s;
	}
	.open {
		grid-template-rows: 1fr;
		visibility: visible;
	}
	.more p {
		overflow: hidden;
		padding-left: 1.9rem;
		line-height: 1.55;
	}
	.open p {
		padding-bottom: 1rem;
	}
	svg {
		display: block;
		width: 100%;
	}
	svg :is(g, .roof, .plan, .sun) {
		transform-box: fill-box;
		transform-origin: 50% 100%;
		transition:
			transform 0.7s cubic-bezier(0.25, 1.2, 0.4, 1),
			opacity 0.35s;
	}
	.plan {
		fill: none;
		stroke: #181d39;
		stroke-width: 3;
		stroke-dasharray: 9 6;
	}
	.glass,
	.entry {
		transition: fill 0.5s 0.3s;
	}
	/* What is not there yet at each step */
	.s0 .plan,
	:is(.s0, .s1, .s4, .s5) .tick,
	:is(.s4, .s5) .plan {
		opacity: 0;
	}
	:is(.s0, .s1, .s4, .s5) .tick {
		transform: scale(0.3);
	}
	:is(.s0, .s1, .s2) .board {
		opacity: 0;
		transform: translateY(40%);
	}
	:is(.s0, .s1, .s2, .s3) .walls {
		opacity: 0;
		transform: scaleY(0);
	}
	:is(.s0, .s1, .s2, .s3, .s4) .roof {
		opacity: 0;
		transform: translateY(-90%);
	}
	.s5 .stakes,
	.s5 .board {
		opacity: 0;
	}
	.s5 .glass {
		fill: #fccb04;
	}
	.s5 .entry {
		fill: #181d39;
	}
	svg:not(.s5) .sun {
		opacity: 0.55;
		transform: translateY(60%);
	}
	@media (prefers-reduced-motion: reduce) {
		svg *,
		.mark,
		.more {
			transition: none !important;
		}
	}
	@media (max-width: 899px) {
		.stages {
			grid-template-columns: minmax(0, 1fr);
		}
		svg {
			order: -1;
		}
		ol {
			min-height: 29rem;
		}
	}
</style>
