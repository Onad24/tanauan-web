<script>
	import { getDeptDefaults, mergeOfficeData } from '$lib/deptDefaults';
	import { enter, words } from '$lib/offices/planning/reveal.js';
	import { onMount } from 'svelte';
	import { officeForms } from '$lib/offices/forms.js';
	import News from './News.svelte';
	import Route from '../Route.svelte';
	import { mswdo } from '../content.js';
	import { fieldOf } from '$lib/offices/fields.js';
	import '$lib/offices/palette.css';

	/**
	 * A page of one office. Each page brings its own opening (`show`) and may add sections
	 * before the checklist (`before`) and before the visit details (`more`).
	 * `book` holds the services and people, `links` the pages offered at the end, and
	 * `formsOf` the office whose uploaded forms are offered. `act` replaces the opening's buttons.
	 * `photo` ({ avif, webp, small, alt, caption }) puts a real photo behind the drawing, on a white page.
	 */
	let {
		dept,
		saved,
		need = '',
		want = null,
		notes = {},
		people = [],
		description,
		book = mswdo,
		charter = '/citizens-charter/social-welfare',
		links = [['Social Welfare Office', '/Departments/MSWDO']],
		near = '',
		formsOf = '',
		photo = null,
		show,
		act,
		before,
		more
	} = $props();

	let forms = $state([]);
	onMount(async () => {
		if (formsOf) forms = await officeForms(formsOf);
	});

	// What the admin saves for this office comes before the defaults
	const office = $derived(mergeOfficeData(getDeptDefaults(dept) ?? { department: dept }, saved));
	const schedule = $derived(office.schedule ?? {});
	const team = $derived(people.map((id) => book.staff.find((s) => s.id === id)));
	const charterUrl = $derived(
		!office.citizensCharterUrl || office.citizensCharterUrl === '/citizens-charter'
			? charter
			: office.citizensCharterUrl
	);
</script>

<svelte:head>
	<title>{office.officeName} | Tanauan, Leyte</title>
	<meta name="description" content={description} />
</svelte:head>

<main class="sister office {photo ? 'white' : fieldOf(dept)}">
	<section class="opening">
		<div class="words">
			<h1>{office.officeName}</h1>
			<p>{office.tagline}</p>
			{#if act}{@render act()}{:else}<div class="links">
					{#if need}<a class="main" href="#help">See what to bring</a>{/if}
					<a class="plain" href="#visit">Visit the office</a>
				</div>{/if}
		</div>
		{#if photo}
			<div class="scene">
				<figure>
					<picture>
						<source type="image/avif" media="(max-width: 899px)" srcset={photo.smallAvif} />
						<source type="image/avif" srcset={photo.avif} />
						<source media="(max-width: 899px)" srcset={photo.small} />
						<img
							src={photo.webp}
							alt={photo.alt}
							width="1200"
							height="900"
							fetchpriority="high"
							decoding="async"
						/>
					</picture>
					<figcaption>{photo.caption}</figcaption>
				</figure>
				<div class="show">{@render show()}</div>
			</div>
		{:else}<div class="show">{@render show()}</div>{/if}
	</section>

	{@render before?.()}

	<!-- The site menu links to these names -->
	<span class="jump" id="services"></span><span class="jump" id="resolutions"></span><span
		class="jump"
		id="ordinances"
	></span>
	{#if need}
		<Route
			chosen={need}
			{want}
			{notes}
			{book}
			{forms}
			place={schedule.location ?? 'Tanauan Municipal Hall'}
		/>
	{/if}

	<span class="jump" id="mission-vision"></span><span class="jump" id="org-chart"></span>
	<section class="about">
		<ul class="people" use:enter={{ each: 'li', gap: 90 }}>
			{#each team as person (person.id)}
				<li class:named={!book.photo(person.id)}>
					{#if book.photo(person.id)}<picture>
							<source type="image/avif" srcset={book.photo(person.id).avif} />
							<img
								src={book.photo(person.id).webp}
								alt=""
								width="332"
								height="332"
								loading="lazy"
								decoding="async"
							/>
						</picture>{/if}
					<div>
						<h3>{person.name}</h3>
						<p>{person.title}</p>
					</div>
				</li>
			{/each}
		</ul>
		{#if office.mandates?.length}
			<div>
				<h2 use:words>What the office does</h2>
				<div use:enter={{ each: '.duty', gap: 90 }}>
					{#each office.mandates as duty (duty.title)}
						<div class="duty">
							<h3>{duty.title}</h3>
							<div>
								<p>{duty.description}</p>
								{#if duty.details?.length}
									<ul>
										{#each duty.details as detail (detail)}<li>{detail}</li>{/each}
									</ul>
								{/if}
							</div>
						</div>
					{/each}
				</div>
			</div>
		{/if}
	</section>

	<span class="jump" id="staffing"></span>
	{@render more?.()}
	<span class="jump" id="announcements"></span>
	<News department={dept} />

	<section class="visit" id="visit">
		<h2 use:words>Visit the office</h2>
		<dl use:enter={{ each: 'div', gap: 90 }}>
			{#if schedule.hours}
				<div>
					<dt>Open</dt>
					<dd>{schedule.hours.replace(/\s*\|\s*/, ', ')}</dd>
				</div>
			{/if}
			{#if schedule.location}
				<div>
					<dt>Where</dt>
					<dd>
						{schedule.location}{#if near}<br />{near}{/if}
					</dd>
				</div>
			{/if}
			{#if schedule.contactNumber}
				<div>
					<dt>Call</dt>
					<dd>{schedule.contactNumber}</dd>
				</div>
			{/if}
			{#if schedule.email}
				<div>
					<dt>Email</dt>
					<dd><a href="mailto:{schedule.email}">{schedule.email}</a></dd>
				</div>
			{/if}
		</dl>
		<div class="links">
			{#each links as [name, href], i (href)}
				<a class={i ? 'plain' : 'main'} {href}>{name}</a>
			{/each}
			<a class="plain" href={charterUrl}>Citizen's Charter</a>
		</div>
	</section>
</main>

<style>
	.jump {
		display: block;
		scroll-margin-top: 4rem;
	}
	.sister {
		color: var(--ink);
	}
	.sister :global(:is(h1, h2, h3)) {
		font-family: 'Saira', 'Inter', sans-serif;
	}
	.opening {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1.45fr);
		align-items: center;
		gap: 2.5rem clamp(2rem, 5vw, 6rem);
		min-height: min(38rem, 82svh);
		padding: clamp(2rem, 4vw, 3.5rem) clamp(1.25rem, 4.5vw, 5rem);
		background: var(--field);
	}
	h1 {
		font-size: clamp(2.1rem, 3.9vw, 3.9rem);
		font-weight: 600;
		line-height: 1.02;
		letter-spacing: -0.025em;
		text-wrap: balance;
	}
	.words p {
		max-width: 34rem;
		margin-top: 1.1rem;
		color: var(--text);
		font-size: 1.0625rem;
		line-height: 1.6;
	}
	.links {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
		margin-top: 1.75rem;
	}
	.links a {
		padding: 0.85rem 1.25rem;
		border-radius: 0.4rem;
		font-weight: 600;
	}
	.main {
		/* White sweeps in from the left */
		background: linear-gradient(#fff 0 0) no-repeat 0 0 / 0 100% #fccb04;
		color: var(--ink);
		transition: background-size 0.35s cubic-bezier(0.2, 0.8, 0.25, 1);
	}
	.main:hover {
		background-size: 100% 100%;
	}
	.plain {
		box-shadow: inset 0 0 0 1.5px var(--shield);
		transition:
			background 0.25s,
			color 0.25s;
	}
	.plain:hover {
		background: var(--navy);
		color: #fff;
	}
	/* The drawing stands on the blue of the shield, over a line of gold */
	.show {
		padding: clamp(1.1rem, 2.4vw, 2.25rem);
		border-bottom: 5px solid var(--gold);
		border-radius: 0.6rem;
		background: var(--shield);
		color: #fff;
	}
	/* On the gold field, the yellow button needs an edge */
	.gold .opening .main {
		box-shadow: inset 0 0 0 1.5px var(--navy);
	}
	.visit .plain {
		box-shadow: inset 0 0 0 1.5px var(--pick-line);
	}
	.visit .plain:hover {
		background: #fff;
		color: var(--navy);
	}
	.words > *,
	.show {
		animation: up 0.75s cubic-bezier(0.2, 0.8, 0.25, 1) backwards;
	}
	.words p {
		animation-delay: 0.1s;
	}
	.words .links {
		animation-delay: 0.2s;
	}
	.show {
		animation-delay: 0.25s;
	}
	@keyframes up {
		from {
			opacity: 0;
			transform: translateY(1.6rem);
		}
	}
	.about {
		display: grid;
		grid-template-columns: minmax(0, 17rem) minmax(0, 1fr);
		align-items: start;
		gap: 3rem clamp(2.5rem, 7vw, 8rem);
		padding: clamp(3.5rem, 7vw, 6rem) clamp(1.25rem, 4.5vw, 5rem);
		background: var(--pale);
	}
	.people {
		display: grid;
		gap: 1.75rem;
	}
	.people picture {
		display: block;
		overflow: hidden;
		border-bottom: 4px solid #fccb04;
		background: var(--photo);
	}
	.people img {
		width: 100%;
		height: auto;
		mix-blend-mode: multiply;
		transform-origin: 50% 30%;
		transition: transform 0.6s cubic-bezier(0.2, 0.8, 0.25, 1);
	}
	.people li:hover img {
		transform: scale(1.05);
	}
	.people h3 {
		margin-top: 0.8rem;
	}
	.people p {
		font-size: var(--small);
	}
	h2 {
		font-size: clamp(1.8rem, 3.2vw, 3.1rem);
		font-weight: 600;
		line-height: 1.05;
		letter-spacing: -0.025em;
	}
	h3 {
		font-size: 1.1875rem;
		font-weight: 600;
		line-height: 1.3;
	}
	.duty {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1.6fr);
		gap: 0.5rem 2.5rem;
		padding: 1.4rem 0;
		border-top: 1px solid var(--line);
		line-height: 1.6;
	}
	h2 + div {
		margin-top: 1.75rem;
	}
	.duty ul {
		margin-top: 0.5rem;
		padding-left: 1.1rem;
		list-style: square;
	}
	.duty li::marker {
		color: var(--blue);
	}
	.visit {
		display: grid;
		grid-template-columns: auto minmax(0, 1fr) auto;
		align-items: center;
		gap: 2rem clamp(2rem, 5vw, 5rem);
		padding: clamp(2.5rem, 5vw, 4rem) clamp(1.25rem, 4.5vw, 5rem);
		background: var(--shield);
		color: #fff;
	}
	.visit h2 {
		max-width: 12rem;
		font-size: clamp(1.6rem, 2.4vw, 2.3rem);
	}
	dl {
		display: flex;
		flex-wrap: wrap;
		gap: 1rem 3rem;
	}
	dt {
		color: var(--soft);
		font-size: var(--small);
	}
	dd {
		max-width: 24rem;
		font-weight: 600;
		line-height: 1.45;
	}
	.visit .links {
		margin: 0;
	}
	/* A white page whose photo has one lot cut out of it, where the drawing stands */
	.white .opening {
		grid-template-columns: minmax(0, 1fr) minmax(0, 1.55fr);
		align-items: stretch;
		min-height: min(46rem, calc(100svh - 84px));
		padding-block: 0;
		padding-right: 0;
		border-bottom: 4px solid var(--gold);
	}
	.white .words {
		align-self: center;
		padding-block: 2.5rem;
	}
	.white .words .plain,
	.white .visit .plain {
		padding-inline: 0.5rem;
		box-shadow: none;
		color: var(--blue);
		text-decoration: underline;
		text-underline-offset: 0.3em;
	}
	.white .words .plain:hover,
	.white .visit .plain:hover {
		background: none;
		text-decoration-thickness: 3px;
	}
	.scene {
		display: grid;
		position: relative;
		min-width: 0;
		padding-top: clamp(6rem, 17svh, 11rem);
	}
	figure {
		position: absolute;
		inset: 0;
		overflow: hidden;
		animation: open 1.1s cubic-bezier(0.7, 0, 0.2, 1) backwards;
	}
	figure img {
		width: 100%;
		height: 108%;
		object-fit: cover;
		object-position: 60% 40%;
	}
	@supports (animation-timeline: scroll()) {
		figure img {
			animation: drift linear both;
			animation-timeline: scroll();
			animation-range: 0 100svh;
		}
	}
	@keyframes drift {
		to {
			transform: translateY(-7%);
		}
	}
	@keyframes open {
		from {
			clip-path: inset(0 0 0 100%);
		}
		to {
			clip-path: inset(0);
		}
	}
	figcaption {
		position: absolute;
		right: 0;
		bottom: 0;
		max-width: 34%;
		padding: 0.5rem 0.9rem;
		background: #fff;
		color: var(--text);
		font-size: var(--tiny);
	}
	.white .show {
		position: relative;
		align-self: end;
		width: min(34rem, 66%);
		padding: 1.5rem 1.75rem 1.75rem 0;
		border: 0;
		border-radius: 0;
		background: #fff;
		color: var(--navy);
	}
	.white .visit {
		background: var(--pale);
		color: var(--navy);
	}
	.white .visit dt {
		color: var(--text);
	}
	.white .links {
		align-items: center;
	}
	.white :is(a, button):focus-visible {
		outline: 3px solid var(--navy);
		outline-offset: 3px;
	}
	@media (prefers-reduced-motion: reduce) {
		figure,
		figure img {
			animation: none;
		}
		.words > *,
		.show {
			animation: none;
		}
		.main,
		.plain,
		.people img {
			transition: none;
		}
	}
	@media (max-width: 1099px) {
		.visit {
			grid-template-columns: minmax(0, 1fr);
		}
		.visit h2 {
			max-width: none;
		}
	}
	@media (max-width: 899px) {
		.opening,
		.about,
		.duty {
			grid-template-columns: minmax(0, 1fr);
		}
		.opening {
			min-height: 0;
		}
		.white .opening {
			grid-template-columns: minmax(0, 1fr);
			gap: 0;
			min-height: 0;
			padding: 0;
		}
		.white .words {
			padding: 2rem clamp(1.25rem, 4.5vw, 5rem) 1.75rem;
		}
		.scene {
			padding-top: 0;
		}
		figure {
			position: relative;
			inset: auto;
			height: clamp(13rem, 46vw, 24rem);
		}
		figcaption {
			max-width: none;
		}
		.white .show {
			width: 100%;
			max-width: 40rem;
			padding: 1.25rem clamp(1.25rem, 4.5vw, 5rem) 2rem;
		}
		.people li {
			display: grid;
			grid-template-columns: 7rem minmax(0, 1fr);
			align-items: center;
			gap: 1rem;
		}
		.people .named {
			grid-template-columns: minmax(0, 1fr);
		}
		.people h3 {
			margin: 0;
		}
	}
</style>
