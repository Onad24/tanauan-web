<script>
	import { onMount } from 'svelte';
	import { printSlip } from '$lib/charter/print.js';
	import { permits } from './content.js';
	import Store from './Store.svelte';

	/**
	 * Your papers open the shop. The store stays beside the list, and every ticked paper lifts its
	 * shutter, because the office starts only when the papers are complete.
	 */
	let { title, tagline, place } = $props();

	const programs = permits.needs[0].programs;
	const groups = [
		[
			'Your business',
			[
				['new', 'Open'],
				['renew', 'Renew'],
				['move', 'Move'],
				['owner', 'Change the owner'],
				['close', 'Close']
			]
		],
		[
			'Your ride',
			[
				['ride', 'Tricycle or motorcycle'],
				['pedal', 'Pedicab or e-trike']
			]
		],
		[
			'A document',
			[
				['copy', 'Certified copy'],
				['certificate', 'Good moral and other forms']
			]
		]
	];
	const extras = {
		move: 'boxes',
		ride: 'tricycle',
		pedal: 'pedicab',
		copy: 'paper',
		certificate: 'paper'
	};
	// Papers the office asks only from some people. They join the list when the answer is yes.
	const fits = [
		{ id: 'rent', label: 'I am renting the place', papers: ['lease', 'lessor'] },
		{ id: 'agent', label: 'Someone will file for me', papers: ['attorney'] },
		{ id: 'group', label: 'It is a corporation or cooperative', papers: ['resolution'] },
		{ id: 'again', label: 'I am renewing', papers: ['last'], only: ['ride', 'pedal'] }
	];

	let chosen = $state('new');
	let answers = $state({});
	let ticks = $state({});
	let mine = $state([]);
	let name = $state('');

	const base = $derived(programs.find((p) => p.id === chosen));
	const answer = $derived(base.who ? (answers[chosen] ?? base.who.options[0][0]) : null);
	const program = $derived({ ...base, ...base.by?.[answer] });
	const business = $derived(groups[0][1].some(([id]) => id === chosen));
	const asked = $derived(
		fits.filter(
			(fit) =>
				(!fit.only || fit.only.includes(chosen)) &&
				base.papers.some((paper) => fit.papers.includes(paper.id))
		)
	);
	const papers = $derived(
		program.papers
			.filter((p) => !p.who || p.who.includes(answer))
			.filter((p) => asked.every((fit) => !fit.papers.includes(p.id) || mine.includes(fit.id)))
			// "Only if you are renting" is already answered above the list
			.map((p) => ({
				...p,
				note: asked.some((fit) => fit.papers.includes(p.id))
					? p.note?.replace(/^Only (if|for)[^.]*\.?\s*/, '')
					: p.note
			}))
	);
	const ready = $derived(
		papers.map((p) => p.id).filter((id) => (ticks[chosen] ?? []).includes(id))
	);
	const complete = $derived(ready.length === papers.length);
	const share = $derived(ready.length / papers.length);
	const stops = $derived([...new Set(papers.map((p) => p.from))]);
	// Closing brings the shutter down. A little light shows before the first paper.
	const open = $derived(!business ? 1 : chosen === 'close' ? 1 - share : 0.07 + share * 0.93);
	const sign = $derived(name.trim() || 'Your shop');
	const total = $derived(`${papers.length} ${papers.length === 1 ? 'paper' : 'papers'} ready`);
	const message = $derived(
		complete
			? 'You have every paper. You are ready to go.'
			: chosen === 'close'
				? 'Each paper you tick brings the shutter down.'
				: business
					? 'Each paper you tick lifts the shutter.'
					: extras[chosen] === 'paper'
						? 'Tick each paper when you have it.'
						: 'Each paper you tick moves you forward.'
	);

	// The same keys as the earlier page, so saved ticks carry over
	const KEYS = { ticks: 'permits-papers', answers: 'permits-answers', shop: 'permits-shop' };
	const read = (key) => JSON.parse(localStorage.getItem(key) ?? 'null') || {};
	onMount(() => {
		try {
			ticks = read(KEYS.ticks);
			answers = read(KEYS.answers);
			const shop = read(KEYS.shop);
			mine = shop.mine ?? [];
			name = shop.name ?? '';
		} catch {
			// The list still works when the browser blocks storage
		}
	});
	function save() {
		try {
			localStorage.setItem(KEYS.ticks, JSON.stringify(ticks));
			localStorage.setItem(KEYS.answers, JSON.stringify(answers));
			localStorage.setItem(KEYS.shop, JSON.stringify({ name, mine }));
		} catch {
			// Nothing to do: the list lasts until the page closes
		}
	}
	const flip = (list, id) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);
	function tick(id) {
		ticks[chosen] = flip(ticks[chosen] ?? [], id);
		save();
	}
	function print() {
		printSlip(
			{
				name: program.title,
				time: program.time,
				fee: program.fee,
				source: permits.source,
				papers: papers.map((p) => ({
					text: p.note ? `${p.name} (${p.note})` : p.name,
					from: permits.places[p.from]
				})),
				steps: program.after.map((s) => ({ you: s.text, at: s.at }))
			},
			{ place },
			{ papers: papers.flatMap((p, i) => (ready.includes(p.id) ? [i] : [])), stamps: [] }
		);
	}
</script>

{#snippet box(checked, change, label, note)}
	<label class="check">
		<input type="checkbox" {checked} onchange={change} />
		<span class="box" aria-hidden="true"
			><svg viewBox="0 0 24 24"><path d="M5 12.5l4.6 4.6L19 7.5" /></svg></span
		>
		<span
			>{label}{#if note}<small>{note}</small>{/if}</span
		>
	</label>
{/snippet}

<section class="shop" id="help">
	<div class="ask">
		<h1>{title}</h1>
		<p class="tagline">{tagline}</p>
		<!-- The site menu links to these names -->
		<span class="jump" id="services"></span><span class="jump" id="resolutions"></span><span
			class="jump"
			id="ordinances"
		></span>
		<fieldset class="what">
			<legend>What do you need?</legend>
			{#each groups as [group, options] (group)}
				<div class="group" role="group" aria-label={group}>
					<p aria-hidden="true">{group}</p>
					<div class="tabs">
						{#each options as [id, label] (id)}
							<label
								><input type="radio" name="permit" value={id} bind:group={chosen} />{label}</label
							>
						{/each}
					</div>
				</div>
			{/each}
		</fieldset>
	</div>

	<div class="scene">
		<div class="stay">
			<div class="status">
				<div>
					<p class="count"><b>{ready.length}</b> of {total}</p>
					<p aria-live="polite">{message}</p>
				</div>
				{#if business}
					<div class="name">
						<label for="shop-name">Your shop's name</label>
						<input
							id="shop-name"
							maxlength="26"
							autocomplete="off"
							placeholder="Type it here"
							bind:value={name}
							oninput={save}
						/>
					</div>
				{/if}
			</div>
			<Store {open} {sign} extra={extras[chosen]} along={share} />
		</div>
	</div>

	<div class="todo">
		<h2>{program.title}</h2>
		<dl>
			{#if program.time}
				<div>
					<dt>Time at the office</dt>
					<dd class="time">{program.time}</dd>
				</div>
			{/if}
			<div>
				<dt>Fee</dt>
				<dd>{program.fee}</dd>
			</div>
		</dl>
		{#if program.note}<p class="note">{program.note}</p>{/if}

		<div class="about">
			{#if base.who}
				<fieldset>
					<legend>{base.who.question}</legend>
					<div class="tabs">
						{#each base.who.options as [id, label] (id)}
							<label
								><input
									type="radio"
									name="which"
									value={id}
									checked={answer === id}
									onchange={() => {
										answers[chosen] = id;
										save();
									}}
								/>{label}</label
							>
						{/each}
					</div>
				</fieldset>
			{/if}
			{#if asked.length}
				<fieldset>
					<legend>Does this fit you? A tick adds its papers to your list.</legend>
					{#each asked as fit (fit.id)}
						{@render box(
							mine.includes(fit.id),
							() => {
								mine = flip(mine, fit.id);
								save();
							},
							fit.label
						)}
					{/each}
				</fieldset>
			{/if}
		</div>

		<div class="follow" aria-hidden="true">
			<p>{ready.length} of {total}</p>
			<i><span style:transform="scaleX({share})"></span></i>
		</div>
		<ul class="stops">
			{#each stops as from (from)}
				<li>
					<h3>
						{#if from !== 'home'}<svg viewBox="0 0 24 24" aria-hidden="true"
								><path
									d="M12 2a7.5 7.5 0 0 0-7.5 7.5C4.5 15 12 22 12 22s7.5-7 7.5-12.5A7.5 7.5 0 0 0 12 2Zm0 10.3a2.8 2.8 0 1 1 0-5.6 2.8 2.8 0 0 1 0 5.6Z"
								/></svg
							>{/if}{permits.places[from]}
					</h3>
					{#each papers.filter((p) => p.from === from) as paper (paper.id)}
						{@render box(ready.includes(paper.id), () => tick(paper.id), paper.name, paper.note)}
					{/each}
				</li>
			{/each}
		</ul>

		<h2 class="then">When you have everything</h2>
		<ol>
			{#each program.after as step, i (i)}
				<li><strong>{step.at}</strong>{step.text}</li>
			{/each}
		</ol>
		<div class="keep">
			<button onclick={print}>Print this list</button>
			{#each program.form ?? [] as form (form.url)}
				<a href={form.url} target="_blank" rel="noopener">Open {form.name}</a>
			{/each}
		</div>
		<p class="fine">Your ticks and your shop's name stay on this device only.</p>
	</div>
</section>

<style>
	.shop {
		display: grid;
		grid-template-columns: minmax(0, 1fr) 54vw;
		grid-template-rows: auto 1fr;
		gap: 0 clamp(1.5rem, 3vw, 3.5rem);
		padding-left: clamp(1.25rem, 4.5vw, 5rem);
		background: linear-gradient(#dfe7da, #eef2ea 60rem);
	}
	.jump {
		display: block;
		scroll-margin-top: 6rem;
	}
	.ask {
		padding-top: clamp(1.5rem, 5vh, 3.5rem);
	}
	h1 {
		max-width: 13ch;
		font-size: clamp(3.6rem, min(6.1vw, 12svh), 6.75rem);
		line-height: 0.86;
	}
	.tagline {
		max-width: 32rem;
		margin-top: 1rem;
		color: var(--text);
		line-height: 1.45;
	}
	fieldset {
		min-width: 0;
	}
	legend,
	.name label {
		display: block;
		margin-bottom: 0.45rem;
		font-weight: 600;
		line-height: 1.35;
	}
	.what {
		margin-top: 1.35rem;
	}
	.group + .group {
		margin-top: 0.7rem;
	}
	.group p {
		margin-bottom: 0.25rem;
		color: var(--grey);
		font-size: 1rem;
		line-height: 1.3;
	}
	.tabs {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
	}
	.tabs label {
		display: inline-flex;
		align-items: center;
		min-height: 2.85rem;
		padding: 0.3rem 1rem;
		border-radius: 0.6rem;
		background: #fff;
		box-shadow: 0 0 0 1px rgb(23 37 29 / 0.14);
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
	.tabs label:has(:checked) {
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

	/* The store stays in view while the list scrolls */
	.scene {
		grid-column: 2;
		grid-row: 1 / 3;
	}
	.stay {
		position: sticky;
		top: 84px;
		display: flex;
		flex-direction: column;
		justify-content: flex-end;
		height: calc(100svh - 84px);
		min-height: 34rem;
		overflow: clip;
	}
	/* On a short, wide screen the store shrinks, so it never reaches the words above it */
	.stay :global(.store) {
		width: min(100%, (100svh - 84px - 8.25rem) * 1.345);
		margin-left: auto;
	}
	.status {
		position: relative;
		z-index: 1;
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		gap: 0.75rem 1.5rem;
		padding: 1.25rem 12% 0 9.5%;
		margin-bottom: auto;
		line-height: 1.35;
	}
	.count {
		font-family: var(--head);
		font-size: clamp(1.9rem, 2.6vw, 2.6rem);
		font-weight: 800;
		line-height: 1;
	}
	.count b {
		display: inline-block;
		min-width: 1ch;
		font-size: 1.75em;
		font-variant-numeric: tabular-nums;
		font-weight: 800;
		line-height: 0.8;
	}

	.todo {
		max-width: 38rem;
		padding: clamp(2.5rem, 5vw, 4rem) 0 clamp(3.5rem, 6vw, 5.5rem);
	}
	h2 {
		font-size: clamp(2.7rem, 4.2vw, 4rem);
	}
	dl {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem 2.5rem;
		margin-top: 1.1rem;
	}
	dt {
		color: var(--grey);
		font-size: 1rem;
	}
	dd {
		font-family: var(--head);
		font-size: 1.75rem;
		font-weight: 800;
		line-height: 1.05;
	}
	.time {
		color: var(--clay);
	}
	.note {
		margin-top: 1rem;
	}
	.about {
		display: grid;
		gap: 1.5rem;
		margin-top: 1.75rem;
	}
	.name {
		flex: 0 1 15rem;
	}
	.name input {
		width: 100%;
		height: 3rem;
		padding: 0 0.95rem;
		border: 2px solid var(--line);
		border-radius: 0.6rem;
		background: #fff;
		font: inherit;
		font-weight: 600;
	}
	.name input::placeholder {
		color: var(--grey);
		font-weight: 400;
	}
	.name input:focus {
		border-color: var(--ink);
		box-shadow: 0 0 0 3px var(--gold);
		outline: 0;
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
	small,
	.fine {
		color: var(--grey);
		font-size: 1rem;
	}
	small {
		display: block;
	}
	.stops {
		margin-top: 2rem;
	}
	.stops li:first-child {
		border-top: 0;
		padding-top: 0;
	}
	.stops li {
		padding: 1.1rem 0 0.7rem;
		border-top: 1px solid #c3cec2;
	}
	h3 {
		display: flex;
		align-items: center;
		gap: 0.45rem;
		margin-bottom: 0.25rem;
		font-size: 1.75rem;
	}
	h3 svg {
		flex: none;
		width: 1.35rem;
		height: 1.35rem;
		fill: var(--red);
	}
	.then {
		margin-top: 2.25rem;
	}
	ol {
		display: grid;
		gap: 1rem;
		margin-top: 1.25rem;
		padding-left: 1.6rem;
		list-style: decimal;
	}
	ol li::marker {
		font-weight: 600;
	}
	ol strong {
		display: block;
		font-weight: 600;
	}
	.keep {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.6rem 1.4rem;
		margin-top: 1.75rem;
	}
	.keep button {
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
		padding: 0.4rem 0;
		color: var(--blue);
		text-decoration: underline;
		text-underline-offset: 0.2em;
	}
	.fine {
		margin-top: 0.75rem;
	}
	.follow {
		display: none;
	}

	@media (hover: hover) and (pointer: fine) {
		.tabs label:not(:has(:checked)):hover {
			background: #e6ece4;
		}
		.keep button:hover {
			background: var(--shield-deep);
		}
	}
	@media (max-width: 1099px) {
		.shop {
			display: block;
			padding: 0 clamp(1.25rem, 4.5vw, 5rem);
		}
		.scene {
			margin: 1.75rem calc(clamp(1.25rem, 4.5vw, 5rem) * -1) 0;
		}
		.stay {
			position: static;
			height: auto;
			min-height: 0;
		}
		.stay :global(.store) {
			width: 100%;
		}
		.name {
			flex: 1 1 15rem;
		}
		.status {
			flex-wrap: wrap;
			padding: 0 clamp(1.25rem, 4.5vw, 5rem);
			margin-bottom: 0.75rem;
		}
		.todo {
			max-width: none;
		}
		/* The store has scrolled away, so a slim bar keeps the count in view */
		.follow {
			position: sticky;
			z-index: 2;
			top: 76px;
			display: block;
			margin: 1.75rem calc(clamp(1.25rem, 4.5vw, 5rem) * -1) 0;
			padding: 0.6rem clamp(1.25rem, 4.5vw, 5rem) 0.7rem;
			background: #fff;
			box-shadow: 0 0.6rem 1rem -0.8rem rgb(23 37 29 / 0.5);
			font-weight: 600;
		}
		.follow i {
			display: block;
			height: 0.4rem;
			margin-top: 0.3rem;
			overflow: hidden;
			border-radius: 1rem;
			background: var(--rail);
		}
		.follow i span {
			display: block;
			height: 100%;
			background: var(--gold);
			transform-origin: 0 50%;
			transition: transform 0.4s var(--out);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.tabs label,
		.box,
		.box svg,
		.keep button,
		.follow i span {
			transition: none;
		}
	}
</style>
