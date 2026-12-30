<script>
	import { onMount } from 'svelte';
	import { cubicOut } from 'svelte/easing';
	import { prefersReducedMotion, Tween } from 'svelte/motion';
	import { enter } from './reveal.js';
	import {
		buildingTypes,
		CERTIFICATION_FEE,
		checklist,
		CLEARANCE_TIME,
		clearanceFee,
		clearanceForm,
		steps
	} from './content.js';

	/** One sheet of paper with the whole clearance errand: the fee, the papers and the steps */
	let { forms = [] } = $props();

	let typeId = $state('house');
	let cost = $state(850_000);
	const LOW = Math.log(50_000);
	const HIGH = Math.log(20_000_000);
	const slide = $derived(((Math.log(Math.max(50_000, cost || 0)) - LOW) / (HIGH - LOW)) * 100);
	const type = $derived(buildingTypes.find((t) => t.id === typeId));
	const fee = $derived(clearanceFee(type, cost));
	const running = Tween.of(() => (cost ? fee.total : 0), {
		duration: () => (prefersReducedMotion.current ? 0 : 300),
		easing: cubicOut
	});
	const shownFee = $derived(
		running.current === running.target ? running.current : Math.round(running.current)
	);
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

	// Kept from the earlier page, so saved ticks carry over
	const KEY = 'planning-clearance-checklist';
	const all = checklist.flatMap((stop) => stop.items.map((item) => item.id));
	let ready = $state([]);
	const left = $derived(all.length - ready.length);
	onMount(() => {
		try {
			const saved = JSON.parse(localStorage.getItem(KEY) ?? '[]');
			ready = all.filter((id) => saved.includes(id));
		} catch {
			// The list still works when the browser blocks storage
		}
	});
	function save() {
		try {
			localStorage.setItem(KEY, JSON.stringify(ready));
		} catch {
			// Nothing to do: ticks last until the page closes
		}
	}
</script>

<section class="errand" id="clearance">
	<div class="sheet">
		<header>
			<h2>Planning to build? Get your zoning clearance first.</h2>
			<p>
				It shows that what you want to build is allowed on that land. Developers, lot owners and
				organizations can apply.
			</p>
		</header>

		<div class="work">
			<div class="fee">
				<fieldset>
					<legend>What are you building?</legend>
					<div class="types">
						{#each buildingTypes as t (t.id)}
							<label class="type">
								<input type="radio" name="building" value={t.id} bind:group={typeId} />
								<span class="dot" aria-hidden="true"></span>
								{t.label}
							</label>
						{/each}
					</div>
				</fieldset>
				<label class="ask" for="project-cost">How much will it cost to build?</label>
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
				<div class="total">
					<p>Your clearance fee</p>
					<output for="project-cost"><span class="sign">₱</span>{peso(shownFee).slice(1)}</output>
					<p class:missing={!cost}>
						{#if !cost}
							Enter the building cost to see the fee.
						{:else if fee.over}
							{peso(fee.base)}, plus {peso(fee.extra)} for the cost above {peso(fee.over)}.
						{:else}
							A fixed fee for this type and cost.
						{/if}
					</p>
				</div>
				<p class="small">
					Extending a building? Enter only the cost of the extension. This is an estimate from the
					Citizen's Charter; the office confirms the final fee.
				</p>
			</div>

			<div class="papers" id="papers">
				<div class="bring">
					<h3>What to bring</h3>
					<p aria-live="polite">
						{left ? `${ready.length} of ${all.length} ready` : 'You have everything'}
					</p>
				</div>
				<div class="meter" class:full={!left} aria-hidden="true">
					{#each all as id, i (id)}<i style:--i={i} class:on={i < ready.length}></i>{/each}
				</div>
				{#each checklist as stop (stop.from)}
					<div class="stop">
						<h4>{stop.from}</h4>
						<ul>
							{#each stop.items as item (item.id)}
								<li>
									<label class="paper">
										<input type="checkbox" value={item.id} bind:group={ready} onchange={save} />
										<span class="box" aria-hidden="true"
											><svg viewBox="0 0 24 24"><path d="M5 12.5l4.6 4.6L19 7.5" /></svg></span
										>
										<span>
											{item.text}
											{#if item.where || item.copies}
												<small
													>{[item.where, item.copies && '2 photocopies']
														.filter(Boolean)
														.join(', ')}</small
												>
											{/if}
										</span>
									</label>
								</li>
							{/each}
						</ul>
					</div>
				{/each}
				<div class="files">
					{#each [clearanceForm, ...forms] as form (form.url)}
						<a class="file" href={form.url} target="_blank" rel="noopener">Open {form.name}</a>
					{/each}
				</div>
				<p class="small">
					Tick off each paper as you get it. Your ticks stay on this device only. The
					<a href="/citizens-charter/planning">Citizen's Charter</a> also lists tax clearance, a technical
					description, technical specifications, and your engineer or architect's PRC license and tax
					receipt. Ask the office which of these your project needs.
				</p>
			</div>
		</div>

		<div class="path">
			<h3>Done in {CLEARANCE_TIME}, once your papers are complete</h3>
			<ol use:enter={{ each: 'li', gap: 70, time: 500 }}>
				{#each steps as step (step.title)}
					<li>
						<span>{step.time}</span>
						{#if step.href}<a href={step.href}>{step.title}</a>{:else}{step.title}{/if}
					</li>
				{/each}
			</ol>
			<p class="small">
				Only need a zoning certification ({peso(CERTIFICATION_FEE)} for each hectare or part of one)
				or planning data? <a href="#help">See those requests</a>.
			</p>
		</div>
	</div>
</section>

<style>
	.errand {
		position: relative;
		z-index: 2;
		margin-top: -6.5rem;
		padding: 0 clamp(0.75rem, 4.5vw, 5rem) clamp(4rem, 7vw, 6.5rem);
		scroll-margin-top: 5.5rem;
	}
	.sheet {
		max-width: 82rem;
		margin: 0 auto;
		padding: clamp(1.5rem, 4vw, 4rem);
		border-radius: 0.35rem;
		background: linear-gradient(#fff, #fcfdfb);
		box-shadow:
			0 0 0 1px rgb(23 37 29 / 0.07),
			0 0.35rem 0.5rem -0.2rem rgb(23 37 29 / 0.24),
			0 2.5rem 4rem -1.75rem rgb(23 37 29 / 0.38);
	}
	header {
		display: grid;
		grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr);
		align-items: end;
		gap: 1rem clamp(2rem, 5vw, 5rem);
	}
	h2 {
		max-width: 20ch;
		font-size: clamp(2.7rem, 5vw, 4.75rem);
	}
	h3 {
		font-size: 2rem;
	}
	.work {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1.35fr);
		gap: 3rem clamp(2.5rem, 6vw, 6rem);
		margin-top: clamp(2rem, 4vw, 3.5rem);
	}
	legend,
	.ask,
	h4 {
		font-family: var(--read);
		font-size: 1.125rem;
		font-weight: 600;
		letter-spacing: 0;
		line-height: 1.35;
	}
	legend {
		margin-bottom: 0.5rem;
	}
	.types {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 0.25rem 1.25rem;
	}
	/* The fee stays in view while the longer list of papers goes by */
	.fee {
		position: sticky;
		top: 6.5rem;
		align-self: start;
	}
	.type {
		display: flex;
		align-items: center;
		gap: 0.9rem;
		min-height: 3.25rem;
		line-height: 1.25;
		cursor: pointer;
	}
	.type input,
	.paper input {
		position: absolute;
		opacity: 0;
	}
	.dot {
		flex: none;
		width: 1.5rem;
		height: 1.5rem;
		border: 2px solid var(--line);
		border-radius: 50%;
		transition: border-color 0.18s;
	}
	.dot::after {
		display: block;
		width: 100%;
		height: 100%;
		border: 0.22rem solid #fff;
		border-radius: 50%;
		background: var(--shield);
		opacity: 0;
		transform: scale(0.6);
		content: '';
		transition:
			opacity 0.18s,
			transform 0.18s var(--out);
	}
	.type input:checked + .dot {
		border-color: var(--shield);
	}
	.type input:checked + .dot::after {
		opacity: 1;
		transform: none;
	}
	.type:active .dot {
		transform: scale(0.92);
	}
	.type:has(:checked) {
		font-weight: 600;
	}
	.ask {
		display: block;
		margin-top: 1.75rem;
	}
	.amount {
		display: flex;
		align-items: baseline;
		gap: 0.15rem;
		border-bottom: 2px solid var(--ink);
		font-family: var(--head);
		font-size: 3rem;
		font-weight: 800;
		line-height: 1.25;
	}
	.amount input {
		width: 100%;
		padding: 0;
		border: 0;
		background: none;
		font: inherit;
		box-shadow: none;
		outline: 0;
	}
	.amount:focus-within {
		box-shadow: 0 3px 0 var(--gold);
	}
	input[type='range'] {
		width: 100%;
		height: 2.75rem;
		appearance: none;
		background:
			linear-gradient(var(--shield) 0 0) 0 50% / var(--at) 6px no-repeat,
			linear-gradient(var(--rail) 0 0) 0 50% / 100% 6px no-repeat;
		cursor: pointer;
	}
	input[type='range']::-webkit-slider-thumb {
		width: 1.9rem;
		height: 1.9rem;
		appearance: none;
		border: 5px solid #fff;
		border-radius: 50%;
		background: var(--shield);
		box-shadow:
			0 0 0 1px rgb(23 37 29 / 0.2),
			0 3px 6px rgb(23 37 29 / 0.3);
	}
	input[type='range']::-moz-range-thumb {
		width: 1.4rem;
		height: 1.4rem;
		border: 5px solid #fff;
		border-radius: 50%;
		background: var(--shield);
		box-shadow: 0 2px 6px rgb(23 37 29 / 0.4);
	}
	.total {
		margin-top: 1.25rem;
	}
	output {
		display: block;
		font-family: var(--head);
		font-size: clamp(5.5rem, 10vw, 9.5rem);
		font-variant-numeric: tabular-nums;
		font-weight: 800;
		line-height: 0.92;
		letter-spacing: -0.02em;
	}
	.sign {
		margin-right: 0.06em;
		font-size: 0.5em;
		font-weight: 600;
		vertical-align: 0.42em;
	}
	.small {
		max-width: 68ch;
		margin-top: 1.25rem;
		color: var(--grey);
		font-size: 1rem;
		line-height: 1.55;
	}
	.bring {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 1rem;
	}
	.papers {
		scroll-margin-top: 6.5rem;
	}
	.meter {
		display: flex;
		gap: 0.25rem;
		margin: 0.5rem 0 0.75rem;
	}
	.meter i {
		flex: 1;
		height: 0.4rem;
		border-radius: 0.2rem;
		background: var(--rail);
		transition: background-color 0.25s;
	}
	.meter .on {
		background: var(--gold);
	}
	/* One small wave when the last paper is ready */
	@media (prefers-reduced-motion: no-preference) {
		.meter.full i {
			animation: wave 0.5s calc(var(--i) * 40ms) var(--out);
		}
	}
	@keyframes wave {
		40% {
			transform: translateY(-0.45rem);
		}
	}
	.missing {
		color: var(--red);
		font-weight: 600;
	}
	.stop {
		display: grid;
		grid-template-columns: 9.5rem minmax(0, 1fr);
		gap: 0 1.5rem;
		padding: 0.55rem 0;
	}
	.stop + .stop {
		border-top: 1px solid var(--rail);
	}
	h4 {
		padding-top: 0.6rem;
	}
	.paper {
		display: flex;
		min-height: 2.9rem;
		gap: 1rem;
		padding: 0.55rem 0.75rem;
		border-radius: 0.5rem;
		line-height: 1.4;
		cursor: pointer;
		transition: background-color 0.2s;
	}
	.paper:has(:checked) {
		background: #fdf4d3;
	}
	.box {
		flex: none;
		width: 1.75rem;
		height: 1.75rem;
		border: 2px solid var(--line);
		border-radius: 0.4rem;
		background: #fff;
		transition:
			background-color 0.16s,
			transform 0.16s var(--out);
	}
	.paper:active .box {
		transform: scale(0.92);
	}
	.box svg {
		display: block;
		fill: none;
		stroke: var(--ink);
		stroke-dasharray: 22;
		stroke-dashoffset: 22;
		stroke-linecap: round;
		stroke-linejoin: round;
		stroke-width: 3.2;
		transition: stroke-dashoffset 0.22s var(--out);
	}
	.paper input:checked + .box {
		border-color: var(--ink);
		background: var(--gold);
	}
	.paper input:checked + .box svg {
		stroke-dashoffset: 0;
	}
	input:focus-visible + :is(.box, .dot),
	input[type='range']:focus-visible {
		outline: 3px solid var(--blue);
		outline-offset: 3px;
	}
	small {
		display: block;
		color: var(--grey);
		font-size: 1rem;
	}
	.files {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
		margin-top: 1rem;
	}
	.file {
		display: inline-flex;
		align-items: center;
		min-height: 3.25rem;
		padding: 0.5rem 1.4rem;
		border-radius: 0.6rem;
		background: var(--shield);
		color: #fff;
		font-weight: 600;
		transition:
			transform 0.16s var(--out),
			background-color 0.2s;
	}
	.file:active {
		transform: scale(0.97);
	}
	.small a,
	li > a {
		color: var(--blue);
		text-decoration: underline;
		text-underline-offset: 0.2em;
	}
	.path {
		margin-top: clamp(2rem, 4vw, 3.5rem);
		padding-top: clamp(1.5rem, 3vw, 2.5rem);
		border-top: 2px solid var(--clay);
	}
	ol {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 1.5rem 2rem;
		margin-top: 1.25rem;
		line-height: 1.45;
	}
	ol span {
		display: block;
		margin-bottom: 0.2rem;
		color: var(--clay);
		font-family: var(--head);
		font-size: 1.6rem;
		font-weight: 800;
		line-height: 1.1;
	}
	@media (hover: hover) and (pointer: fine) {
		.paper:not(:has(:checked)):hover {
			background: #f1f5f0;
		}
		.file:hover {
			background: var(--shield-deep);
		}
	}
	@media (max-width: 899px), (max-height: 760px) {
		.fee {
			position: static;
		}
	}
	@media (max-width: 899px) {
		.errand {
			margin-top: -2rem;
		}
		header,
		.work {
			grid-template-columns: minmax(0, 1fr);
		}
		ol {
			grid-template-columns: 1fr 1fr;
		}
	}
	@media (max-width: 599px) {
		.types {
			grid-template-columns: minmax(0, 1fr);
			gap: 0;
		}
		.stop {
			grid-template-columns: minmax(0, 1fr);
		}
		.paper {
			margin-inline: -0.75rem;
		}
		ol {
			grid-template-columns: minmax(0, 1fr);
			gap: 1.1rem;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.dot,
		.dot::after,
		.box,
		.box svg,
		.meter i,
		.file {
			transition: none;
		}
	}
</style>
