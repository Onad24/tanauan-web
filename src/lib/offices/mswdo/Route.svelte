<script>
	import { onMount } from 'svelte';
	import { printSlip } from '$lib/charter/print.js';
	import Folder from './Folder.svelte';
	import { mswdo } from './content.js';

	/**
	 * What to bring for one kind of help, and where to go for it, in order.
	 * `want` opens one program of it, as { id, answer }, and `notes` replaces the note under a paper.
	 * `book` holds the office's services, places and people.
	 */
	let { chosen, place, forms = [], want = null, notes = {}, book = mswdo } = $props();
	const { needs, photo, places, staff, source, key } = $derived(book);

	const KEY = $derived(`${key}-papers`);
	const WHO = $derived(`${key}-answers`);
	let picked = $state({}); // program picked in each need
	let answers = $state({}); // answer to each program's own question
	let ticks = $state({}); // papers ready for each program

	const need = $derived(needs.find((n) => n.id === chosen));
	const base = $derived(need.programs.find((p) => p.id === picked[need.id]) ?? need.programs[0]);
	const answer = $derived(answers[base.id] ?? base.who?.options[0][0]);
	// An answer can change the title, fee, forms or note
	const program = $derived({ ...base, ...base.by?.[answer] });
	const papers = $derived(
		program.papers
			.filter((p) => !p.who || p.who.includes(answer))
			.map((p) => (notes[p.id] ? { ...p, note: notes[p.id] } : p))
	);
	const ready = $derived(
		papers.map((p) => p.id).filter((id) => (ticks[program.id] ?? []).includes(id))
	);
	const left = $derived(papers.length - ready.length);
	const stops = $derived(
		[...new Set(papers.map((p) => p.from))].map((from) => {
			const items = papers.filter((p) => p.from === from);
			return { from, items, done: items.every((p) => ready.includes(p.id)) };
		})
	);
	// The first stop with a missing paper is where the resident goes next
	const next = $derived(stops.findIndex((s) => !s.done));
	const helpers = $derived((program.staff ?? []).map((id) => staff.find((s) => s.id === id)));
	// A program that names its form shows only that one, found by file name or given as a url
	const links = $derived(
		program.form
			? [program.form]
					.flat()
					.flatMap(({ file, name, url }) =>
						url
							? [{ url, name }]
							: forms
									.filter((form) => form.url.toLowerCase().includes(file))
									.map((form) => ({ url: form.url, name }))
					)
			: book === mswdo
				? forms
				: []
	);
	const summary = $derived(
		left === 0
			? 'All ready. Bring it to the office.'
			: ready.length
				? `${ready.length} of ${papers.length} ready`
				: `${papers.length} ${papers.length === 1 ? 'paper' : 'papers'} to bring`
	);

	$effect(() => {
		if (!want) return;
		picked[chosen] = want.id;
		if (want.answer) answers[want.id] = want.answer;
	});
	onMount(() => {
		try {
			ticks = JSON.parse(localStorage.getItem(KEY) ?? '{}') || {};
			answers = JSON.parse(localStorage.getItem(WHO) ?? '{}') || {};
		} catch {
			// The list still works when the browser blocks storage
		}
	});
	function save(ids, who = answer) {
		ticks[program.id] = ids;
		if (who) answers[program.id] = who;
		try {
			localStorage.setItem(KEY, JSON.stringify(ticks));
			localStorage.setItem(WHO, JSON.stringify(answers));
		} catch {
			// Nothing to do: ticks last until the page closes
		}
	}
	function tick(id) {
		const now = ticks[program.id] ?? [];
		save(now.includes(id) ? now.filter((x) => x !== id) : [...now, id]);
	}
	function print() {
		printSlip(
			{
				name: program.title,
				time: program.time,
				fee: program.fee,
				source,
				papers: papers.map((p) => ({
					text: p.note ? `${p.name} (${p.note})` : p.name,
					from: places[p.from]
				})),
				steps: program.after.map((s) => ({ you: s.text, at: s.at }))
			},
			{ place },
			{ papers: papers.flatMap((p, i) => (ready.includes(p.id) ? [i] : [])), stamps: [] }
		);
	}
</script>

{#snippet choices(name, options, value, choose)}
	<div class="options">
		{#each options as [id, label] (id)}
			<label class:on={value === id}>
				<input type="radio" {name} value={id} checked={value === id} onchange={() => choose(id)} />
				{label}
			</label>
		{/each}
	</div>
{/snippet}

<section class="route" id="help">
	<div class="head">
		{#key program.title}<h2 tabindex="-1">{program.title}</h2>{/key}
		{#if program.amount || program.send || program.time || program.fee}
			<dl>
				{#if program.amount}<div>
						<dt>Amount</dt>
						<dd>{program.amount}</dd>
					</div>{/if}
				{#if program.send}<div>
						<dt>Send it</dt>
						<dd>{program.send}</dd>
					</div>{/if}
				{#if program.time}<div>
						<dt>Office time</dt>
						<dd>{program.time}</dd>
					</div>{/if}
				{#if program.fee}<div>
						<dt>Fee</dt>
						<dd>{program.fee}</dd>
					</div>{/if}
			</dl>
		{/if}
	</div>
	{#if need.programs.length > 1 || program.who}
		<div class="questions">
			{#if need.programs.length > 1}
				<fieldset>
					<legend>{need.question ?? 'What do you need?'}</legend>
					{@render choices(
						'program',
						need.programs.map((p) => [p.id, p.label]),
						program.id,
						(id) => (picked[need.id] = id)
					)}
				</fieldset>
			{/if}
			{#if program.who}
				<fieldset>
					<legend>{program.who.question}</legend>
					{@render choices('who', program.who.options, answer, (id) =>
						save(ticks[program.id] ?? [], id)
					)}
				</fieldset>
			{/if}
		</div>
	{/if}

	<div class="body" class:plain={!papers.length}>
		{#if papers.length}
			<div class="side">
				<p class="sr-only" aria-live="polite">{summary}</p>
				<Folder id={program.id} title={program.title} {papers} {ready} text={summary} />
				<p class="hint">Tick each paper as you get it. Your ticks stay on this device only.</p>
				<div class="tools">
					<button onclick={print}>Print this list</button>
					{#if ready.length}<button onclick={() => save([])}>Clear my ticks</button>{/if}
				</div>
				<!-- A long set of forms goes in two columns under one heading -->
				{#if links.length > 4}<p class="set">Open a form</p>{/if}
				<div class:many={links.length > 4}>
					{#each links as form (form.url)}
						<a class="form" href={form.url} target="_blank" rel="noopener"
							>{links.length > 4
								? form.name.replace(/^the (.)/, (_, letter) => letter.toUpperCase())
								: `Open ${form.name}`}</a
						>
					{/each}
				</div>
			</div>
		{/if}

		{#key program.id}
			<ol class="stops">
				{#each stops as stop, i (stop.from)}
					<li class="stop" class:done={stop.done} class:next={i === next} style:--i={i}>
						<span class="pin" aria-hidden="true"
							><svg viewBox="0 0 24 24"><path d="M5 12.5l4.6 4.6L19 7.5" /></svg></span
						>
						<h3>{places[stop.from]}</h3>
						<div>
							{#each stop.items as paper (paper.id)}
								<label class="paper">
									<input
										type="checkbox"
										checked={ready.includes(paper.id)}
										onchange={() => tick(paper.id)}
									/>
									<span class="box" aria-hidden="true"
										><svg viewBox="0 0 24 24"><path d="M5 12.5l4.6 4.6L19 7.5" /></svg></span
									>
									<span class="what"
										>{paper.name}{#if paper.note}<small>{paper.note}</small>{/if}</span
									>
								</label>
							{/each}
						</div>
					</li>
				{/each}
				<li class="stop last" class:next={next < 0} style:--i={stops.length}>
					<span class="pin" aria-hidden="true"></span>
					<h3>{papers.length ? 'When you have everything' : 'What happens'}</h3>
					<div>
						<ol class="after">
							{#each program.after as step, i (i)}
								<li>
									{#if step.at}<b>{step.at}</b>{/if}{step.text}
								</li>
							{/each}
						</ol>
						{#if helpers.length}
							<div class="helpers">
								{#each helpers as person (person.id)}
									<div class="helper">
										{#if photo(person.id)}<picture>
												<source type="image/avif" srcset={photo(person.id).avif} />
												<img src={photo(person.id).webp} alt="" width="332" height="332" />
											</picture>{/if}
										<p><strong>{person.name}</strong>{person.title}</p>
									</div>
								{/each}
							</div>
						{/if}
						{#if program.note || need.note}<p class="note">{program.note ?? need.note}</p>{/if}
					</div>
				</li>
			</ol>
		{/key}
	</div>
</section>

<style>
	.route {
		--ease: cubic-bezier(0.2, 0.8, 0.25, 1);
		padding: clamp(3rem, 6vw, 5.5rem) clamp(1.25rem, 4.5vw, 5rem) clamp(4rem, 8vw, 7rem);
		background: #fff;
		color: var(--ink);
		scroll-margin-top: 4rem;
	}
	.head {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-end;
		justify-content: space-between;
		gap: 1.25rem 3rem;
		padding-bottom: 1.5rem;
		border-bottom: 1px solid var(--ink);
	}
	h2 {
		max-width: 44rem;
		font-size: clamp(1.8rem, 3.2vw, 3.1rem);
		font-weight: 600;
		line-height: 1.05;
		letter-spacing: -0.025em;
		outline: none;
		text-wrap: balance;
		animation: in 0.5s var(--ease);
	}
	dl {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem 2.25rem;
	}
	dt {
		color: var(--grey);
		font-size: var(--tiny);
	}
	dd {
		font-weight: 600;
	}
	.questions {
		display: flex;
		flex-wrap: wrap;
		gap: 1.5rem 3.5rem;
		margin-top: 1.5rem;
	}
	legend {
		font-weight: 600;
	}
	.options {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		margin-top: 0.6rem;
	}
	.options label {
		padding: 0.6rem 1rem;
		border: 1px solid var(--line);
		border-radius: 0.4rem;
		font-size: var(--small);
		cursor: pointer;
		transition:
			background 0.25s,
			color 0.25s,
			border-color 0.25s;
	}
	.options label:hover {
		border-color: var(--ink);
		background: var(--pale);
	}
	.options .on,
	.options .on:hover {
		border-color: var(--ink);
		background: var(--ink);
		color: #fff;
	}
	.options label:has(:focus-visible),
	.paper:has(:focus-visible) .box {
		outline: 3px solid var(--blue);
		outline-offset: 2px;
	}
	input {
		position: absolute;
		opacity: 0;
		pointer-events: none;
	}
	.body {
		display: grid;
		grid-template-columns: minmax(0, 23rem) minmax(0, 1fr);
		align-items: start;
		gap: 3rem clamp(2.5rem, 7vw, 8rem);
		margin-top: 2.75rem;
	}
	.body.plain {
		grid-template-columns: minmax(0, 56rem);
	}
	.side {
		position: sticky;
		top: 6rem;
	}
	.hint {
		margin-top: 1rem;
		font-size: var(--small);
		line-height: 1.5;
	}
	.tools {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem 1.5rem;
		margin-top: 0.75rem;
	}
	.tools button,
	.form {
		padding: 0.35rem 0;
		color: var(--blue);
		font-weight: 600;
		text-decoration: underline;
		text-underline-offset: 0.25em;
		cursor: pointer;
	}
	.tools button:hover,
	.form:hover {
		color: var(--ink);
	}
	.form {
		display: block;
	}
	.set {
		margin-top: 0.6rem;
		font-weight: 600;
	}
	.many {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 0 1.25rem;
		font-size: var(--small);
	}
	.stop {
		position: relative;
		display: grid;
		grid-template-columns: 12.5rem minmax(0, 1fr);
		gap: 0.25rem 2rem;
		padding: 0 0 1.6rem 3.25rem;
		animation: in 0.55s calc(var(--i) * 70ms) var(--ease) backwards;
	}
	/* The road between stops. It turns blue once a stop is finished. */
	.stop:not(.last)::before,
	.stop:not(.last)::after {
		position: absolute;
		top: 2.1rem;
		bottom: -0.35rem;
		left: 0.95rem;
		width: 3px;
		background: var(--rail);
		content: '';
	}
	.stop:not(.last)::after {
		background: var(--blue);
		transform: scaleY(0);
		transform-origin: 0 0;
		transition: transform 0.55s var(--ease);
	}
	.stop.done::after {
		transform: none;
	}
	.pin {
		position: absolute;
		z-index: 1;
		top: 0.35rem;
		left: 0;
		width: 2rem;
		height: 2rem;
		border: 3px solid var(--line);
		border-radius: 50%;
		background: #fff;
		transition:
			background 0.3s,
			border-color 0.3s;
	}
	.pin svg,
	.box svg {
		fill: none;
		stroke: #fff;
		stroke-dasharray: 22;
		stroke-dashoffset: 22;
		stroke-width: 3.2;
		transition: stroke-dashoffset 0.25s;
	}
	/* Where to go next */
	.next .pin {
		border-color: var(--ink);
		background: #fccb04;
		animation: here 2.2s infinite;
	}
	.done .pin {
		border-color: var(--blue);
		background: var(--blue);
	}
	.done .pin svg {
		stroke-dashoffset: 0;
	}
	@keyframes here {
		from {
			box-shadow: 0 0 0 0 #fccb04b3;
		}
		60%,
		to {
			box-shadow: 0 0 0 0.8rem #fccb0400;
		}
	}
	@keyframes in {
		from {
			opacity: 0;
			transform: translateY(1.2rem);
		}
	}
	h3 {
		padding-top: 0.55rem;
		font-size: 1.125rem;
		font-weight: 600;
		line-height: 1.35;
	}
	.paper {
		display: flex;
		gap: 0.9rem;
		padding: 0.55rem 0.7rem;
		border-radius: 0.4rem;
		cursor: pointer;
		transition: background 0.2s;
	}
	.paper:hover {
		background: var(--pale);
	}
	.box {
		flex: none;
		width: 1.6rem;
		height: 1.6rem;
		border: 1.5px solid var(--ink);
		border-radius: 0.3rem;
		transition:
			background 0.2s,
			transform 0.4s cubic-bezier(0.3, 2, 0.5, 1);
	}
	.box svg {
		stroke: var(--ink);
	}
	input:checked + .box {
		background: #fccb04;
		transform: rotate(-7deg) scale(1.08);
	}
	input:checked + .box svg {
		stroke-dashoffset: 0;
	}
	.what {
		font-size: 1.0625rem;
		font-weight: 500;
		line-height: 1.5;
	}
	small {
		display: block;
		color: var(--grey);
		font-size: var(--small);
		font-weight: 400;
		line-height: 1.45;
	}
	.last {
		padding-bottom: 0;
	}
	.after {
		padding: 0.55rem 0.7rem 0;
		counter-reset: step;
	}
	.after li {
		position: relative;
		padding: 0 0 0.9rem 2.1rem;
		line-height: 1.5;
		counter-increment: step;
	}
	.after li::before {
		position: absolute;
		left: 0;
		font-family: 'Saira', 'Inter', sans-serif;
		font-size: 1.125rem;
		font-weight: 600;
		content: counter(step);
	}
	b {
		display: block;
		font-weight: 600;
	}
	.helpers {
		display: flex;
		flex-wrap: wrap;
		gap: 1rem 2rem;
		margin: 0.5rem 0.7rem 0;
	}
	.helper {
		display: flex;
		align-items: center;
		gap: 1rem;
	}
	.helper picture {
		flex: none;
		width: 5rem;
		overflow: hidden;
		border-radius: 0.4rem;
		background: var(--rail);
	}
	.helper img {
		width: 100%;
		height: auto;
		mix-blend-mode: multiply;
	}
	.helper p {
		max-width: 15rem;
		font-size: var(--small);
		line-height: 1.4;
	}
	.helper strong {
		display: block;
		font-size: 1.0625rem;
		font-weight: 600;
	}
	.note {
		max-width: 38rem;
		margin: 1.25rem 0.7rem 0;
		padding: 0.9rem 1.1rem;
		background: var(--pale);
		font-size: var(--small);
		line-height: 1.55;
	}
	@media (prefers-reduced-motion: reduce) {
		h2,
		.stop,
		.next .pin {
			animation: none;
		}
		.stop:not(.last)::after,
		.options label,
		.box,
		.paper,
		svg {
			transition: none;
		}
	}
	@media (max-width: 1099px) {
		.stop {
			grid-template-columns: minmax(0, 1fr);
		}
	}
	@media (max-width: 899px) {
		.body {
			grid-template-columns: minmax(0, 1fr);
			gap: 2.5rem;
			margin-top: 2rem;
		}
		/* The checklist comes first on a phone, then the folder it fills */
		.side {
			position: static;
			order: 1;
		}
		.stop {
			padding-left: 2.75rem;
		}
		.paper,
		.after {
			padding-inline: 0;
		}
		.helpers,
		.note {
			margin-inline: 0;
		}
	}
</style>
