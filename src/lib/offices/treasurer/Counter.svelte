<script>
	import { onMount } from 'svelte';
	import { cubicOut } from 'svelte/easing';
	import { prefersReducedMotion, Tween } from 'svelte/motion';
	import { printSlip } from '$lib/charter/print.js';
	import { today } from '$lib/offices/health/week.js';
	import { treasurer } from './content.js';
	import desk from './scene/desk.webp';
	import deskAvif from './scene/desk.avif';
	import grille from './scene/window.webp';
	import grilleAvif from './scene/window.avif';

	/**
	 * The cashier's window. Choose a payment and one long receipt prints: the amount, the papers
	 * to bring and the steps. It hangs over the counter and runs down beside the tax year.
	 * The wood, brass and coins are rendered pictures; every word is live text.
	 */
	let { title, tagline, forms = [], place } = $props();

	const programs = treasurer.needs[0].programs;
	let chosen = $state('cedula');
	let answers = $state({ cedula: 'person' });
	let ticks = $state({});
	const base = $derived(programs.find((p) => p.id === chosen));
	const answer = $derived(base.who ? (answers[chosen] ?? base.who.options[0][0]) : null);
	const program = $derived({ ...base, ...base.by?.[answer] });

	// The office's charter gives the rates; the Local Government Code sets the most you can pay
	let income = $state(120000);
	let gross = $state(500000);
	let land = $state(0);
	let tax = $state(5000);
	let early = $state(true);
	const lines = $derived.by(() => {
		if (chosen === 'property')
			return [
				['Property tax', tax],
				...(early ? [['First quarter discount, 20%', -tax * 0.2]] : [])
			];
		if (chosen === 'cedula' && answer === 'person')
			return [
				['Basic tax', 5],
				['₱1 for every ₱1,000', Math.min(5000, Math.floor(income / 1000))]
			];
		if (chosen === 'cedula')
			return [
				['Basic tax', 500],
				[
					'₱2 for every ₱5,000',
					Math.min(10000, 2 * Math.floor(gross / 5000) + 2 * Math.floor(land / 5000))
				]
			];
		return [['Certificate fee', 80]];
	});
	const total = $derived(lines.reduce((sum, [, n]) => sum + n, 0));
	const missing = $derived(
		(chosen === 'property' && !tax && 'Enter your property tax to see the amount.') ||
			(chosen === 'cedula' && answer === 'person' && !income && 'Enter your income in a year.') ||
			(chosen === 'cedula' && answer === 'business' && !gross && 'Enter the gross receipts.')
	);
	const running = Tween.of(() => total, {
		duration: () => (prefersReducedMotion.current ? 0 : 300),
		easing: cubicOut
	});
	const peso = (n) =>
		(n < 0 ? '−₱' : '₱') +
		Math.abs(n).toLocaleString('en-PH', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
	const typed = (set) => (event) => {
		const digits = event.currentTarget.value.replace(/\D/g, '').slice(0, 11);
		set(Number(digits));
		event.currentTarget.value = digits ? Number(digits).toLocaleString('en-PH') : '';
	};
	const say = (n) => (n ? n.toLocaleString('en-PH') : '');

	// The same keys as the earlier page, so saved ticks carry over
	const KEY = `${treasurer.key}-papers`;
	const WHO = `${treasurer.key}-answers`;
	onMount(() => {
		try {
			ticks = JSON.parse(localStorage.getItem(KEY) ?? '{}') || {};
			answers = { ...answers, ...JSON.parse(localStorage.getItem(WHO) ?? '{}') };
		} catch {
			// The list still works when the browser blocks storage
		}
	});
	function save() {
		try {
			localStorage.setItem(KEY, JSON.stringify(ticks));
			localStorage.setItem(WHO, JSON.stringify(answers));
		} catch {
			// Nothing to do: ticks last until the page closes
		}
	}
	const papers = $derived(program.papers.filter((p) => !p.who || p.who.includes(answer)));
	const ready = $derived(
		papers.map((p) => p.id).filter((id) => (ticks[chosen] ?? []).includes(id))
	);
	const stops = $derived([...new Set(papers.map((p) => p.from))]);
	function tick(id) {
		const now = ticks[chosen] ?? [];
		ticks[chosen] = now.includes(id) ? now.filter((x) => x !== id) : [...now, id];
		save();
	}
	const form = $derived(
		program.form && forms.find((f) => f.url.toLowerCase().includes(program.form.file))
	);
	const helpers = $derived(program.staff.map((id) => treasurer.staff.find((s) => s.id === id)));
	function print() {
		printSlip(
			{
				name: program.title,
				time: program.time,
				fee: program.fee,
				source: treasurer.source,
				papers: papers.map((p) => ({
					text: p.note ? `${p.name} (${p.note})` : p.name,
					from: treasurer.places[p.from]
				})),
				steps: program.after.map((s) => ({ you: s.text, at: s.at }))
			},
			{ place },
			{ papers: papers.flatMap((p, i) => (ready.includes(p.id) ? [i] : [])), stamps: [] }
		);
	}

	// The tax year
	const DAY = 86400000;
	const quarters = [
		'January to March',
		'April to June',
		'July to September',
		'October to December'
	];
	const ways = [
		['Once a year', 1],
		['Twice a year', 2],
		['Every quarter', 4]
	];
	let parts = $state(1);
	let now = $state(null);
	onMount(() => (now = today()));
	const year = $derived(now && new Date(now).getUTCFullYear());
	const along = $derived(
		now ? (now - Date.UTC(year, 0, 1)) / (Date.UTC(year + 1, 0, 1) - Date.UTC(year, 0, 1)) : 0
	);
	const left = $derived(now ? Math.round((Date.UTC(year, 2, 31) - now) / DAY) : 0);
	const wait = $derived(now ? Math.round((Date.UTC(year + 1, 0, 1) - now) / DAY) : 0);
	const days = (n) => `${n} ${n === 1 ? 'day' : 'days'}`;
	const news = $derived(
		!now
			? 'The discount runs from January 1 to March 31.'
			: left > 0
				? `The discount is open. You have ${days(left)} left, until March 31.`
				: left === 0
					? 'Today is the last day of the discount.'
					: `The next discount opens in ${days(wait)}, on January 1, ${year + 1}.`
	);
	let top;
	function property() {
		chosen = 'property';
		early = true;
		top.scrollIntoView({ behavior: prefersReducedMotion.current ? 'auto' : 'smooth' });
	}
</script>

{#snippet money(id, label, value, set)}
	<div class="money">
		<label for={id}>{label}</label>
		<div class="amount">
			<span aria-hidden="true">₱</span>
			<input
				{id}
				inputmode="numeric"
				autocomplete="off"
				placeholder="0"
				value={say(value)}
				oninput={typed(set)}
			/>
		</div>
	</div>
{/snippet}

<section class="counter" id="help" bind:this={top}>
	<picture class="desk">
		<source type="image/avif" srcset={deskAvif} />
		<img src={desk} alt="" width="2400" height="1440" fetchpriority="high" />
	</picture>

	<div class="ask">
		<h1>{title}</h1>
		<p class="tagline">{tagline}</p>
		<!-- The site menu links to these names -->
		<span class="jump" id="services"></span><span class="jump" id="resolutions"></span><span
			class="jump"
			id="ordinances"
		></span>
		<fieldset>
			<legend>What are you paying?</legend>
			<div class="tabs">
				{#each programs as p (p.id)}
					<label><input type="radio" name="pay" value={p.id} bind:group={chosen} />{p.label}</label>
				{/each}
			</div>
		</fieldset>
		<div class="details" class:three={chosen === 'cedula' && answer === 'business'}>
			{#if chosen === 'cedula'}
				<fieldset>
					<legend>{base.who.question}</legend>
					<div class="tabs two">
						{#each base.who.options as [id, label] (id)}
							<label
								><input
									type="radio"
									name="who"
									value={id}
									checked={answer === id}
									onchange={() => {
										answers.cedula = id;
										save();
									}}
								/>{label}</label
							>
						{/each}
					</div>
				</fieldset>
				{#if answer === 'person'}
					{@render money('income', 'Your income in a year', income, (n) => (income = n))}
				{:else}
					{@render money('gross', 'Gross receipts in a year', gross, (n) => (gross = n))}
					{@render money('land', 'Assessed value of real property', land, (n) => (land = n))}
				{/if}
			{:else if chosen === 'property'}
				{@render money('tax', 'Property tax for the year', tax, (n) => (tax = n))}
				<label class="check">
					<input type="checkbox" bind:checked={early} />
					<span class="box" aria-hidden="true"
						><svg viewBox="0 0 24 24"><path d="M5 12.5l4.6 4.6L19 7.5" /></svg></span
					>
					I will pay from January to March, and I have no unpaid tax
				</label>
			{:else}
				<p class="about">{program.note}</p>
			{/if}
		</div>
	</div>

	<div class="printer">
		<picture class="grille">
			<source type="image/avif" srcset={grilleAvif} />
			<img src={grille} alt="" width="1400" height="728" fetchpriority="high" />
		</picture>
		<div class="out">
			{#key chosen + answer}
				<article class="receipt" aria-label="{program.title}: amount, papers and steps">
					<p class="from">
						Municipality of Tanauan, Leyte<br />A guide to your visit, not an official receipt
					</p>
					<h2>{program.title}</h2>
					<dl>
						{#if chosen === 'transfer'}
							<div>
								<dt>Transfer tax</dt>
								<dd>By value</dd>
							</div>
						{/if}
						{#each chosen === 'transfer' ? [] : lines as [name, amount] (name)}
							<div>
								<dt>{name}</dt>
								<dd>{peso(amount)}</dd>
							</div>
						{/each}
					</dl>
					{#if missing}
						<p class="missing">{missing}</p>
					{:else}
						<p class="total">
							<span>{chosen === 'transfer' ? 'Plus certificate' : 'You pay'}</span>
							<output
								><i>₱</i>{running.current.toLocaleString('en-PH', {
									minimumFractionDigits: 2,
									maximumFractionDigits: 2
								})}</output
							>
						</p>
					{/if}
					<p class="fine">
						{chosen === 'clearance'
							? 'Pay any collection clerk.'
							: 'An estimate. The clerk computes the final amount.'}
					</p>

					<div class="part">
						<h3>Papers</h3>
						<p aria-live="polite">
							{ready.length === papers.length
								? 'You have everything'
								: `${ready.length} of ${papers.length} ready`}
						</p>
					</div>
					{#each stops as from (from)}
						<p class="stop">{treasurer.places[from]}</p>
						{#each papers.filter((p) => p.from === from) as paper (paper.id)}
							<label class="check">
								<input
									type="checkbox"
									checked={ready.includes(paper.id)}
									onchange={() => tick(paper.id)}
								/>
								<span class="box" aria-hidden="true"
									><svg viewBox="0 0 24 24"><path d="M5 12.5l4.6 4.6L19 7.5" /></svg></span
								>
								<span
									>{paper.name}{#if paper.note}<small>{paper.note}</small>{/if}</span
								>
							</label>
						{/each}
					{/each}

					<div class="part">
						<h3>At the window</h3>
						<p class="time">{program.time}</p>
					</div>
					<ol>
						{#each program.after as step (step.text)}<li>{step.text}</li>{/each}
					</ol>
					<div class="keep">
						<button onclick={print}>Print this list</button>
						{#if form}<a href={form.url} target="_blank" rel="noopener">Open {program.form.name}</a>
						{/if}
					</div>
					<p class="fine">Your ticks stay on this device only.</p>
				</article>
			{/key}
		</div>
	</div>

	<div class="year">
		<h2>Pay your property tax early and save 20%</h2>
		<p>Pay in the first quarter, with no unpaid tax on the property. <strong>{news}</strong></p>
		<div class="bar">
			{#each quarters as name, i (name)}
				<div class:early={i === 0}>
					{#if i === 0}<b>20% off</b>{/if}<span class="long">{name}</span><span
						class="short"
						aria-hidden="true">{name.replace(/([A-Z][a-z]{2})[a-z]*/g, '$1')}</span
					>
				</div>
			{/each}
			{#if now}
				<i class="today" class:flip={along > 0.5} style:left="{along * 100}%"><span>Today</span></i>
			{/if}
		</div>
		<div class="pay">
			{#each { length: parts } as _, i (parts + '-' + i)}
				<span style:--i={i}>{parts === 1 ? 'One payment' : `Payment ${i + 1}`}</span>
			{/each}
		</div>
		<div class="choices">
			<div class="ways" role="group" aria-label="How do you want to pay?">
				{#each ways as [name, n] (n)}
					<button aria-pressed={parts === n} onclick={() => (parts = n)}>{name}</button>
				{/each}
			</div>
			<button class="go" onclick={property}>See my discount</button>
		</div>

		<h3>They will help you at the window</h3>
		<ul>
			{#each helpers as person (person.id)}
				<li>
					<picture>
						<source type="image/avif" srcset={treasurer.photo(person.id).avif} />
						<img
							src={treasurer.photo(person.id).webp}
							alt=""
							width="332"
							height="332"
							loading="lazy"
							decoding="async"
						/>
					</picture>
					<p><strong>{person.name}</strong>{person.title}</p>
				</li>
			{/each}
		</ul>
	</div>
</section>

<style>
	.counter {
		--window: clamp(34rem, 45vw, 43rem);
		scroll-margin-top: 84px;
		position: relative;
		display: grid;
		grid-template-columns: minmax(0, 1fr) var(--window);
		gap: 0 clamp(1.5rem, 4vw, 4rem);
		padding: 0 clamp(0.75rem, 3vw, 3.5rem) clamp(3.5rem, 6vw, 5.5rem) clamp(1.25rem, 4.5vw, 5rem);
		overflow: clip;
		background: #e6ece2;
	}
	.desk {
		position: absolute;
		inset: 0;
		grid-row: 1 / 2;
		overflow: clip;
	}
	/* A little of the front edge stays below, so the counter sits under the questions */
	.desk img {
		width: 100%;
		height: calc(100% + 2.5rem);
		object-fit: cover;
		object-position: 0 100%;
	}
	.counter {
		/* The first row grows with the questions, so the wood always starts below them */
		grid-template-rows: minmax(max(41rem, calc(100svh - 84px)), auto) 1fr;
	}
	.ask {
		position: relative;
		padding-top: clamp(1.25rem, 4.2vh, 3.5rem);
		/* The wood is the lowest quarter of the picture */
		padding-bottom: max(15.3vw, 25.5svh);
	}
	h1 {
		max-width: 17ch;
		font-size: clamp(3.9rem, min(7.2vw, 15svh), 7.75rem);
		line-height: 0.84;
	}
	.jump {
		display: block;
		scroll-margin-top: 6rem;
	}
	.tagline {
		max-width: 33rem;
		margin-top: 0.9rem;
		color: var(--text);
		line-height: 1.45;
	}
	legend,
	.money label {
		margin-bottom: 0.4rem;
		font-weight: 600;
		line-height: 1.35;
	}
	fieldset {
		min-width: 0;
	}
	.ask > fieldset {
		margin-top: 1.1rem;
	}
	.tabs {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
	}
	.tabs label,
	.ways button {
		display: inline-flex;
		align-items: center;
		min-height: 3rem;
		padding: 0.35rem 1.05rem;
		border-radius: 0.6rem;
		background: #fff;
		box-shadow:
			0 0 0 1px rgb(23 37 29 / 0.12),
			0 0.5rem 0.9rem -0.6rem rgb(23 37 29 / 0.4);
		font-weight: 600;
		line-height: 1.2;
		cursor: pointer;
		transition:
			transform 0.16s var(--out),
			background-color 0.2s,
			color 0.2s;
	}
	.tabs label:active,
	button:active,
	.keep a:active {
		transform: scale(0.97);
	}
	.tabs label:has(:checked),
	.ways button[aria-pressed='true'] {
		background: var(--navy);
		color: #fff;
	}
	.tabs input,
	.check input {
		position: absolute;
		opacity: 0;
	}
	.tabs label:has(:focus-visible),
	.check input:focus-visible + .box,
	button:focus-visible,
	a:focus-visible {
		outline: 3px solid var(--blue);
		outline-offset: 3px;
	}
	.details {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-start;
		gap: 0.75rem 1.75rem;
		min-height: 6.5rem;
		margin-top: 0.9rem;
	}
	.money {
		flex: 0 1 12.5rem;
	}
	.money label {
		display: block;
	}
	/* Three questions stay on one row, so no label lands on the wood */
	.three {
		align-items: flex-end;
		gap: 0.75rem 1.1rem;
	}
	.three .money {
		flex: 1 1 8.9rem;
		max-width: 10rem;
	}
	.amount {
		display: flex;
		align-items: center;
		gap: 0.15rem;
		height: 3rem;
		padding: 0 0.9rem;
		border-radius: 0.6rem;
		background: #fff;
		box-shadow: inset 0 0 0 2px var(--line);
		font-family: var(--head);
		font-size: 1.9rem;
		font-weight: 800;
	}
	.amount span {
		font-size: 0.72em;
		font-weight: 600;
	}
	.amount input {
		width: 100%;
		padding: 0;
		border: 0;
		background: none;
		box-shadow: none;
		font: inherit;
		outline: 0;
	}
	.amount:focus-within {
		box-shadow:
			inset 0 0 0 2px var(--ink),
			0 0 0 3px var(--gold);
	}
	.about {
		font-weight: 600;
		max-width: 31rem;
	}
	.details .check {
		flex: 1 1 15rem;
		max-width: 21rem;
		margin-top: 1.1rem;
	}

	/* The slot of the grille sits at 90% of the picture, and is 66% as wide */
	.printer {
		position: relative;
		grid-column: 2;
		grid-row: 1 / 3;
		align-self: start;
		padding-top: clamp(0.5rem, 2vh, 1.5rem);
	}
	.grille img {
		display: block;
		width: 100%;
		height: auto;
		filter: drop-shadow(1.4rem 1.7rem 1.4rem rgb(42 36 20 / 0.3));
	}
	.out {
		position: relative;
		margin: calc(var(--window) * -0.0505) 16% 0;
		overflow: clip;
		filter: drop-shadow(0 1.1rem 1.1rem rgb(42 36 20 / 0.3));
	}
	.receipt {
		position: relative;
		padding: 1.9rem clamp(1.1rem, 1.7vw, 1.6rem) 2.5rem;
		background:
			linear-gradient(rgb(60 48 24 / 0.34), rgb(60 48 24 / 0.05) 1.1rem, transparent 3rem),
			linear-gradient(90deg, #f3f2ec, #fff 9%, #fff 90%, #efeee7);
		/* The torn end */
		mask:
			linear-gradient(#000 0 0) 0 0 / 100% calc(100% - 0.6rem) no-repeat,
			conic-gradient(from -45deg at bottom, #0000, #000 1deg 89deg, #0000 90deg) 0 100% / 1.1rem
				0.6rem repeat-x;
		line-height: 1.4;
	}
	.from {
		color: var(--grey);
		font-size: 1rem;
		text-align: center;
	}
	.receipt h2 {
		margin-top: 0.7rem;
		font-size: 2.3rem;
		text-align: center;
	}
	dl {
		margin-top: 0.9rem;
	}
	dl div {
		display: flex;
		justify-content: space-between;
		gap: 1rem;
		padding: 0.25rem 0;
	}
	dd {
		font-variant-numeric: tabular-nums;
		font-weight: 600;
		white-space: nowrap;
	}
	.total {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 0.75rem;
		margin-top: 0.4rem;
		padding-top: 0.5rem;
		border-top: 2px dashed var(--line);
		font-weight: 600;
	}
	output {
		font-family: var(--head);
		font-size: clamp(3.4rem, 5vw, 4.6rem);
		font-variant-numeric: tabular-nums;
		font-weight: 800;
		letter-spacing: -0.015em;
		line-height: 0.95;
	}
	output i {
		margin-right: 0.06em;
		font-size: 0.5em;
		font-style: normal;
		font-weight: 600;
		vertical-align: 0.42em;
	}
	.missing {
		margin-top: 0.75rem;
		padding-top: 0.75rem;
		border-top: 2px dashed var(--line);
		color: var(--red);
		font-weight: 600;
	}
	.fine,
	small {
		color: var(--grey);
		font-size: 1rem;
	}
	.fine {
		margin-top: 0.5rem;
	}
	small {
		display: block;
	}
	.part {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 1rem;
		margin-top: 1.5rem;
		padding-top: 1.1rem;
		border-top: 2px dashed var(--line);
	}
	h3 {
		font-size: 1.9rem;
	}
	.stop {
		margin-top: 0.75rem;
		font-weight: 600;
	}
	.check {
		display: flex;
		align-items: flex-start;
		gap: 0.85rem;
		min-height: 2.9rem;
		padding: 0.5rem 0;
		line-height: 1.35;
		cursor: pointer;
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
	.check:active .box {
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
	.check input:checked + .box {
		border-color: var(--ink);
		background: var(--gold);
	}
	.check input:checked + .box svg {
		stroke-dashoffset: 0;
	}
	.time {
		color: var(--clay);
		font-family: var(--head);
		font-size: 1.6rem;
		font-weight: 800;
		line-height: 1;
	}
	ol {
		display: grid;
		gap: 0.6rem;
		margin-top: 0.75rem;
		padding-left: 1.4rem;
		list-style: decimal;
	}
	ol li::marker {
		font-weight: 600;
	}
	.keep {
		display: flex;
		flex-wrap: wrap;
		gap: 0.6rem 1.25rem;
		align-items: center;
		margin-top: 1.4rem;
	}
	.keep button,
	.go {
		min-height: 3.1rem;
		padding: 0.4rem 1.35rem;
		border-radius: 0.6rem;
		background: var(--shield);
		color: #fff;
		font-weight: 600;
		transition:
			transform 0.16s var(--out),
			background-color 0.2s;
	}
	.keep a {
		color: var(--blue);
		text-decoration: underline;
		text-underline-offset: 0.2em;
	}

	/* The tax year, beside the rest of the receipt */
	.year {
		position: relative;
		padding-top: clamp(3rem, 6vw, 5rem);
	}
	.year h2 {
		max-width: 15ch;
		font-size: clamp(2.7rem, 5vw, 4.75rem);
	}
	.year > p {
		max-width: 34rem;
		margin-top: 1rem;
	}
	.bar {
		position: relative;
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		align-items: end;
		gap: 0.35rem;
		margin-top: 2.75rem;
	}
	.bar div {
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		min-height: 5.5rem;
		padding: 0.8rem 0.9rem;
		border-radius: 0.5rem 0.5rem 0 0;
		background: var(--rail);
		font-size: 1rem;
		line-height: 1.25;
	}
	.bar .early {
		min-height: 10rem;
		background: var(--gold);
	}
	b {
		font-family: var(--head);
		font-size: clamp(2.6rem, 4.4vw, 4rem);
		font-weight: 800;
		line-height: 0.84;
	}
	.short {
		display: none;
	}
	.bar div:not(.early) {
		justify-content: flex-end;
	}
	.today {
		position: absolute;
		top: 0;
		bottom: -0.35rem;
		width: 3px;
		background: var(--red);
		font-style: normal;
	}
	.today span {
		position: absolute;
		top: 0;
		left: 0;
		padding: 0.1rem 0.6rem;
		border-radius: 0 0.3rem 0.3rem 0;
		background: var(--red);
		color: #fff;
		font-size: 1rem;
		font-weight: 600;
	}
	.today.flip span {
		right: 0;
		left: auto;
		border-radius: 0.3rem 0 0 0.3rem;
	}
	.pay {
		display: flex;
		gap: 0.35rem;
		margin-top: 0.35rem;
	}
	.pay span {
		flex: 1;
		padding: 0.55rem 0.4rem;
		border-radius: 0 0 0.5rem 0.5rem;
		background: #fff;
		box-shadow: inset 0 0 0 1px var(--rail);
		font-size: 1rem;
		font-weight: 600;
		text-align: center;
	}
	.choices {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem 1.5rem;
		margin-top: 1rem;
	}
	.ways {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
	}
	.year h3 {
		margin-top: clamp(2.5rem, 4vw, 3.5rem);
	}
	.year ul {
		display: flex;
		flex-wrap: wrap;
		gap: 1.25rem 2.5rem;
		margin-top: 1rem;
	}
	.year li {
		display: flex;
		align-items: center;
		gap: 1rem;
		line-height: 1.35;
	}
	.year li img {
		width: 6.5rem;
		height: 6.5rem;
		border-radius: 0.75rem;
	}
	.year li strong {
		display: block;
		font-weight: 600;
	}
	.year li p {
		max-width: 11rem;
		color: var(--grey);
	}
	.year li strong {
		color: var(--ink);
	}

	/* One moment: the paper feeds out of the slot when the payment changes */
	@media (prefers-reduced-motion: no-preference) {
		.receipt {
			animation: feed 0.75s var(--out) backwards;
		}
		.pay span {
			animation: part 0.25s calc(var(--i) * 40ms) var(--out) backwards;
		}
	}
	@keyframes feed {
		from {
			transform: translateY(-30rem);
		}
	}
	@keyframes part {
		from {
			opacity: 0;
			transform: translateY(-0.5rem);
		}
	}
	@media (hover: hover) and (pointer: fine) {
		.tabs label:not(:has(:checked)):hover,
		.ways button[aria-pressed='false']:hover {
			background: #e6ece4;
		}
		.keep button:hover,
		.go:hover {
			background: var(--shield-deep);
		}
	}
	@media (max-width: 1279px) {
		.counter {
			--window: min(46rem, 138vw);
			display: flex;
			flex-direction: column;
			align-items: stretch;
			padding-inline: clamp(1.25rem, 4.5vw, 5rem);
		}
		.ask {
			padding-bottom: 0;
		}
		.desk {
			inset: 0 0 auto;
			height: 44rem;
		}
		.desk img {
			object-position: 40% 0;
			mask: linear-gradient(#000 45%, #0000 74%);
		}
		.printer {
			align-self: center;
			margin-top: 1.75rem;
			width: var(--window);
			margin-inline: calc((100vw - var(--window)) / 2 - clamp(1.25rem, 4.5vw, 5rem));
		}
		.year {
			padding-top: 1.5rem;
		}
	}
	@media (max-width: 599px) {
		h1 {
			font-size: clamp(3.9rem, 18vw, 5.5rem);
		}
		.ask > fieldset .tabs {
			display: grid;
			grid-template-columns: 1fr 1fr;
		}
		.money,
		.three .money {
			flex: 1 1 100%;
			max-width: none;
		}
		.bar div {
			padding: 0.6rem 0.5rem;
		}
		.short {
			display: block;
		}
		.long {
			position: absolute;
			width: 1px;
			height: 1px;
			overflow: hidden;
			clip-path: inset(50%);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.tabs label,
		.ways button,
		.box,
		.box svg,
		.go,
		.keep button {
			transition: none;
		}
	}
</style>
