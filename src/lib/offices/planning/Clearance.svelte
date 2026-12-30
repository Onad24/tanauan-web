<script>
	import { onMount } from 'svelte';
	import { cubicOut } from 'svelte/easing';
	import { prefersReducedMotion, Tween } from 'svelte/motion';
	import Drawn from './Drawn.svelte';
	import { calm, enter, seen, words } from './reveal.js';
	import {
		buildingTypes,
		CERTIFICATION_FEE,
		CLEARANCE_TIME,
		clearanceFee,
		steps
	} from './content.js';

	let typeId = $state('house');
	let cost = $state(850_000);
	const LOW = Math.log(50_000);
	const HIGH = Math.log(20_000_000);
	const slide = $derived(((Math.log(Math.max(50_000, cost || 0)) - LOW) / (HIGH - LOW)) * 100);

	const type = $derived(buildingTypes.find((t) => t.id === typeId));
	const fee = $derived(clearanceFee(type, cost));
	// The fee runs to its new amount
	const running = Tween.of(() => (cost ? fee.total : 0), {
		duration: () => (prefersReducedMotion.current ? 0 : 450),
		easing: cubicOut
	});
	const shownFee = $derived(
		running.current === running.target ? running.current : Math.round(running.current)
	);
	let walked = $state(true); // the steps are simply there without scripts
	onMount(() => {
		if (!calm()) walked = false;
	});

	const peso = (n) =>
		'₱' +
		n.toLocaleString('en-PH', {
			minimumFractionDigits: n % 1 ? 2 : 0,
			maximumFractionDigits: 2
		});

	function typed(event) {
		const digits = event.currentTarget.value.replace(/\D/g, '').slice(0, 10);
		cost = Number(digits);
		event.currentTarget.value = digits ? cost.toLocaleString('en-PH') : '';
	}
	function slid(event) {
		const exact = Math.exp(LOW + (Number(event.currentTarget.value) / 100) * (HIGH - LOW));
		const round = exact < 1_000_000 ? 10_000 : 100_000;
		cost = Math.round(exact / round) * round;
	}
</script>

<section class="clearance" id="clearance">
	<div>
		<div class="picture">
			<Drawn
				name="roofs"
				alt="Homes, the market and the bridge road in the town centre, seen from the air"
				sizes="(max-width: 899px) 92vw, 38vw"
			/>
		</div>
	</div>
	<div class="side">
		<header>
			<h2 use:words>Planning to build? Get your zoning clearance first.</h2>
			<p use:enter={{ delay: 250 }}>
				It shows that what you want to build is allowed on that land. Developers, lot owners and
				organizations can apply.
			</p>
		</header>

		<div class="work">
			<div class="ask" use:enter>
				<fieldset>
					<legend>What are you building?</legend>
					<div class="types">
						{#each buildingTypes as t (t.id)}
							<label class:on={t.id === typeId}>
								<input type="radio" name="building" value={t.id} bind:group={typeId} />
								{t.label}
							</label>
						{/each}
					</div>
				</fieldset>
				<div class="cost">
					<label for="project-cost">How much will it cost to build?</label>
					<div class="amount">
						<span aria-hidden="true">₱</span>
						<input
							id="project-cost"
							inputmode="numeric"
							autocomplete="off"
							value={cost ? cost.toLocaleString('en-PH') : ''}
							oninput={typed}
						/>
					</div>
					<input
						type="range"
						min="0"
						max="100"
						step="0.5"
						value={slide}
						oninput={slid}
						style:--at="{slide}%"
						aria-label="Building cost"
						aria-valuetext={peso(cost)}
					/>
				</div>
			</div>

			<div class="answer" use:enter={{ look: 'unroll', time: 900 }}>
				<p>Your clearance fee</p>
				<output for="project-cost">{peso(shownFee)}</output>
				<p class="sum">
					{#if !cost}
						Enter the building cost to see the fee.
					{:else if fee.over}
						{peso(fee.base)}, plus {peso(fee.extra)} for the cost above {peso(fee.over)}.
					{:else}
						A fixed fee for this type and cost.
					{/if}
				</p>
				<p class="small">
					Extending a building? Enter only the cost of the extension. A zoning certification is {peso(
						CERTIFICATION_FEE
					)} for each hectare or part of one. This is an estimate from the Citizen's Charter; the office
					confirms the final fee.
				</p>
			</div>
		</div>
	</div>
	<div class="path" class:walked use:seen={() => (walked = true)}>
		<h3 use:enter>Done in {CLEARANCE_TIME}, once your papers are complete</h3>
		<ol>
			{#each steps as step, i (step.title)}
				<li style:--i={i}>
					<p>
						{#if step.href}<a href={step.href}>{step.title}</a>{:else}{step.title}{/if}
					</p>
					<span>{step.time}</span>
				</li>
			{/each}
		</ol>
	</div>
</section>

<style>
	.clearance {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1.45fr);
		gap: 0 clamp(2rem, 5vw, 6rem);
		padding: clamp(4rem, 9vw, 8rem) clamp(1.25rem, 4.5vw, 5rem);
		background: var(--pale);
		color: #181d39;
		scroll-margin-top: 4rem;
	}
	.picture {
		position: sticky;
		top: 6.5rem;
		height: calc(100vh - 8.5rem);
		min-height: 28rem;
	}
	h2 {
		max-width: 17ch;
		font-size: clamp(2.2rem, 3.9vw, 4rem);
		font-weight: 600;
		line-height: 1;
		letter-spacing: -0.025em;
	}
	header p {
		max-width: 32rem;
		margin-top: 1.25rem;
		font-size: 1.0625rem;
		line-height: 1.6;
	}
	.work {
		display: grid;
		margin-top: 2.5rem;
	}
	.ask {
		padding: clamp(1.25rem, 2.6vw, 2.5rem);
		background: #fff;
	}
	legend,
	.cost > label {
		font-size: 1.125rem;
		font-weight: 600;
	}
	.types {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		margin-top: 0.9rem;
	}
	.types label {
		padding: 0.7rem 1rem;
		border-radius: 0.4rem;
		/* Navy fills up from the bottom when chosen */
		background: linear-gradient(#181d39 0 0) no-repeat 0 100% / 100% 0 #e9eef6;
		cursor: pointer;
		transition:
			background-size 0.3s cubic-bezier(0.2, 0.8, 0.25, 1),
			background-color 0.2s,
			color 0.2s,
			transform 0.2s;
	}
	.types label:active {
		transform: scale(0.96);
	}
	.types label:hover {
		background-color: #d5e0ef;
	}
	.types .on,
	.types .on:hover {
		background-size: 100% 100%;
		color: #fff;
	}
	.types label:focus-within {
		outline: 3px solid #181d39;
		outline-offset: 2px;
	}
	.types input {
		position: absolute;
		opacity: 0;
		pointer-events: none;
	}
	.cost {
		margin-top: 2.25rem;
	}
	.amount {
		display: flex;
		align-items: baseline;
		gap: 0.4rem;
		margin-top: 0.4rem;
		border-bottom: 3px solid #181d39;
		font-family: 'Saira', sans-serif;
		font-size: clamp(2rem, 3.6vw, 3.25rem);
		font-weight: 600;
	}
	.amount:focus-within {
		border-color: var(--blue);
	}
	.amount input {
		width: 100%;
		padding: 0.1em 0;
		border: 0;
		outline: 0;
		background: none;
		font: inherit;
		box-shadow: none;
	}
	input[type='range'] {
		width: 100%;
		height: 2.75rem;
		margin-top: 0.75rem;
		appearance: none;
		background:
			linear-gradient(var(--blue), var(--blue)) 0 50% / var(--at) 6px no-repeat,
			linear-gradient(#d5e0ef, #d5e0ef) 0 50% / 100% 6px no-repeat;
		cursor: pointer;
	}
	input[type='range']::-webkit-slider-thumb {
		width: 1.75rem;
		height: 1.75rem;
		appearance: none;
		border: 5px solid var(--blue);
		border-radius: 50%;
		background: #fff;
		transition: transform 0.25s cubic-bezier(0.3, 1.8, 0.5, 1);
	}
	input[type='range']:hover::-webkit-slider-thumb {
		transform: scale(1.2);
	}
	input[type='range']::-moz-range-thumb {
		width: 1.2rem;
		height: 1.2rem;
		border: 5px solid var(--blue);
		border-radius: 50%;
		background: #fff;
	}
	.answer {
		display: flex;
		flex-direction: column;
		padding: clamp(1.25rem, 2.6vw, 2.5rem);
		background: #181d39;
		color: #fff;
	}
	.answer > p:first-child {
		font-size: 1.125rem;
		font-weight: 600;
	}
	output {
		margin: 0.5rem 0;
		color: #fccb04;
		font-family: 'Saira', sans-serif;
		font-size: clamp(3.25rem, 5vw, 5rem);
		font-weight: 600;
		font-variant-numeric: tabular-nums;
		line-height: 1;
		letter-spacing: -0.03em;
	}
	.sum {
		min-height: 1.6em;
		line-height: 1.6;
	}
	.small {
		margin-top: auto;
		padding-top: 1.5rem;
		color: #d3e7f2;
		font-size: var(--tiny);
		line-height: 1.6;
	}
	.path {
		grid-column: 1 / -1;
		margin-top: clamp(3rem, 6vw, 5rem);
	}
	h3 {
		font-size: clamp(1.4rem, 2.2vw, 2rem);
		font-weight: 600;
	}
	ol {
		display: grid;
		grid-template-columns: 1fr 1.6fr 1fr 1fr;
		margin-top: 2rem;
		counter-reset: step;
	}
	li {
		position: relative;
		padding: 1.75rem 1.5rem 0 0;
		counter-increment: step;
	}
	/* The line runs from step to step, and each number lands as it arrives */
	li::after {
		position: absolute;
		top: 0;
		right: 0;
		left: 0;
		height: 2px;
		background: #181d39;
		content: '';
		transform: scaleX(0);
		transform-origin: 0 0;
	}
	.walked li::after {
		transform: none;
		transition: transform 0.45s calc(var(--i) * 0.4s + 0.15s) linear;
	}
	li > * {
		opacity: 0;
		transform: translateY(1rem);
	}
	.walked li > * {
		opacity: 1;
		transform: none;
		transition: 0.45s calc(var(--i) * 0.4s + 0.1s) ease-out;
		transition-property: opacity, transform;
	}
	li::before {
		position: absolute;
		z-index: 1;
		top: -1.1rem;
		display: grid;
		width: 2.1rem;
		height: 2.1rem;
		place-items: center;
		border-radius: 50%;
		background: #181d39;
		color: #fff;
		content: counter(step);
		font-weight: 600;
		transform: scale(0);
	}
	.walked li::before {
		transform: none;
		transition: transform 0.45s calc(var(--i) * 0.4s) cubic-bezier(0.3, 1.8, 0.5, 1);
	}
	li p {
		font-size: 1.0625rem;
		font-weight: 600;
		line-height: 1.4;
	}
	li a {
		text-decoration: underline;
		text-underline-offset: 0.2em;
	}
	li span {
		display: block;
		margin-top: 0.4rem;
	}
	@media (max-width: 899px) {
		.clearance {
			grid-template-columns: minmax(0, 1fr);
		}
		.picture {
			position: static;
			height: auto;
			min-height: 0;
			aspect-ratio: 5 / 4;
			margin-bottom: 2.5rem;
		}
		ol {
			grid-template-columns: 1fr;
			margin-left: 1rem;
		}
		li {
			padding: 0 0 1.75rem 2rem;
		}
		li::after {
			top: 0;
			right: auto;
			bottom: 0;
			width: 2px;
			height: auto;
			transform: scaleY(0);
		}
		li:last-child {
			padding-bottom: 0;
		}
		li:last-child::after {
			display: none;
		}
		li::before {
			top: -0.25rem;
			left: -1.05rem;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.types label,
		.walked li > *,
		.walked li::before,
		.walked li::after {
			transition: none;
		}
	}
</style>
