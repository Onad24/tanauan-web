<script>
	import { getDeptDefaults, mergeOfficeData } from '$lib/deptDefaults';
	import { enter, words } from '$lib/offices/planning/reveal.js';
	import { onMount } from 'svelte';
	import { officeForms } from '$lib/offices/forms.js';
	import News from './News.svelte';
	import Route from '../Route.svelte';
	import { mswdo } from '../content.js';

	/**
	 * A page of one office. Each page brings its own opening (`show`) and may add sections
	 * before the checklist (`before`) and before the visit details (`more`).
	 * `book` holds the services and people, `links` the pages offered at the end, and
	 * `formsOf` the office whose uploaded forms are offered. `act` replaces the opening's buttons.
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

<main class="sister">
	<section class="opening">
		<div class="words">
			<h1>{office.officeName}</h1>
			<p>{office.tagline}</p>
			{#if act}{@render act()}{:else}<div class="links">
					{#if need}<a class="main" href="#help">See what to bring</a>{/if}
					<a class="plain" href="#visit">Visit the office</a>
				</div>{/if}
		</div>
		<div class="show">{@render show()}</div>
	</section>

	{@render before?.()}

	<!-- The site menu links to these names -->
	<span class="jump" id="services"></span><span class="jump" id="resolutions"></span><span class="jump" id="ordinances"></span>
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
		color: #181d39;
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
		padding: 7rem clamp(1.25rem, 4.5vw, 5rem) clamp(3rem, 6vw, 5rem);
		background: #181d39;
		color: #fff;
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
		color: #d3daf0;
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
		color: #181d39;
		transition: background-size 0.35s cubic-bezier(0.2, 0.8, 0.25, 1);
	}
	.main:hover {
		background-size: 100% 100%;
	}
	.plain {
		box-shadow: inset 0 0 0 1.5px #8f9ac9;
		color: #fff;
		transition:
			background 0.25s,
			color 0.25s;
	}
	.plain:hover {
		background: #fff;
		color: #181d39;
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
		background: #f3f5f9;
	}
	.people {
		display: grid;
		gap: 1.75rem;
	}
	.people picture {
		display: block;
		overflow: hidden;
		border-bottom: 4px solid #fccb04;
		background: #e0e6f0;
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
		font-size: 0.9375rem;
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
		border-top: 1px solid #b9c1d6;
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
		color: #0674a8;
	}
	.visit {
		display: grid;
		grid-template-columns: auto minmax(0, 1fr) auto;
		align-items: center;
		gap: 2rem clamp(2rem, 5vw, 5rem);
		padding: clamp(2.5rem, 5vw, 4rem) clamp(1.25rem, 4.5vw, 5rem);
		background: #181d39;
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
		color: #d3daf0;
		font-size: 0.9375rem;
	}
	dd {
		max-width: 24rem;
		font-weight: 600;
		line-height: 1.45;
	}
	.visit .links {
		margin: 0;
	}
	@media (prefers-reduced-motion: reduce) {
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
			padding-top: 6.5rem;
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
