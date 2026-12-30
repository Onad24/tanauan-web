<script>
	import { onMount } from 'svelte';
	import '$lib/offices/palette.css';
	import { getDeptDefaults, mergeOfficeData } from '$lib/deptDefaults';
	import Route from '$lib/offices/mswdo/Route.svelte';
	import Drawn from '$lib/offices/planning/Drawn.svelte';
	import Model from '$lib/offices/planning/Model.svelte';
	import Errand from '$lib/offices/planning/Errand.svelte';
	import Plan2034 from '$lib/offices/planning/Plan2034.svelte';
	import LandUseMap from '$lib/offices/planning/LandUseMap.svelte';
	import People from '$lib/offices/planning/People.svelte';
	import { requests } from '$lib/offices/planning/content.js';
	import { photo } from '$lib/offices/planning/photos.js';
	import { enter } from '$lib/offices/planning/reveal.js';

	let { data } = $props();

	const defaults = getDeptDefaults('Planning') ?? { department: 'Planning' };

	// What the admin saves for this office comes before the defaults
	const office = $derived(mergeOfficeData(defaults, data?.officePageData));
	const schedule = $derived(office.schedule ?? {});

	// Files and posts the office adds in the admin
	let files = $state([]);
	let posts = $state([]);
	// The checklist and the staff chart are part of the page itself, so their files are left out
	const forms = $derived(
		files.filter((f) => f.type === 'Downloadable Forms' && !/check\s*list/i.test(f.name))
	);
	const reports = $derived([
		...posts,
		...files.filter((f) => !['Downloadable Forms', 'Organizational Chart'].includes(f.type))
	]);

	/** The name the file was uploaded with, without its number, underscores and ending */
	function fileName(url) {
		const name = decodeURIComponent(url.split('/').pop());
		return name
			.replace(/^\d+_/, '')
			.replace(/\.\w+$/, '')
			.replaceAll('_', ' ')
			.trim();
	}
	const day = (date) =>
		new Date(date).toLocaleDateString('en-PH', { year: 'numeric', month: 'long', day: 'numeric' });
	const newestFirst = (a, b) => String(b.date_added).localeCompare(String(a.date_added));

	onMount(async () => {
		const read = async (list) => {
			const response = await fetch(`/api/${list}?department=Planning`);
			return response.ok ? ((await response.json()).posts ?? []).sort(newestFirst) : [];
		};
		// The page still works without these, so a failed request only leaves them out
		const [saved, written] = await Promise.all(
			['others', 'posts'].map((l) => read(l).catch(() => []))
		);
		files = saved.flatMap((item) =>
			(item.media ?? []).map((url) => ({
				url,
				name: fileName(url),
				type: item.type,
				date: item.date_added
			}))
		);
		posts = written.map((post) => ({
			url: post.media?.[0],
			name: post.header?.normalize('NFKC') || post.type,
			text: post.content !== post.header ? post.content : '',
			image: /\.(webp|jpe?g|png)$/i.test(post.media?.[0] ?? ''),
			type: post.type,
			date: post.date_added
		}));
	});
</script>

<svelte:head>
	<title>{office.officeName} | Tanauan, Leyte</title>
	<meta
		name="description"
		content="Get a zoning clearance in Tanauan, Leyte: estimate the fee, see what to bring, and explore the 2025–2034 land use plan on a 3D model of the town."
	/>
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link
		rel="stylesheet"
		href="https://fonts.googleapis.com/css2?family=Sofia+Sans:wght@400..700&family=Sofia+Sans+Extra+Condensed:wght@600..800&display=swap"
	/>
</svelte:head>

<main class="planning office desk">
	<div class="scene">
		<img class="ground" src={photo('coast').drawing} alt="" />
		<Model title={office.officeName} tagline={office.tagline} />
	</div>
	<Errand {forms} />
	<Plan2034 />
	<div class="map"><LandUseMap /></div>
	<Route chosen="more" book={requests} place={schedule.location ?? 'Tanauan Municipal Hall'} />
	<div class="crew"><People mandates={office.mandates} /></div>

	{#if reports.length}
		<section class="reports">
			<h2>From the office</h2>
			<div class="list">
				{#each reports as item (item.url ?? item.name)}
					<article>
						{#if item.image}<img src={item.url} alt="" loading="lazy" />{/if}
						<h3>{item.name}</h3>
						{#if item.date}<p class="date">Posted {day(item.date)}</p>{/if}
						{#if item.text}<p>{item.text}</p>{/if}
						{#if item.url && !item.image}
							<a href={item.url} target="_blank" rel="noopener">Open the file</a>
						{/if}
					</article>
				{/each}
			</div>
		</section>
	{/if}

	<section class="visit" id="visit">
		<div class="hall">
			<Drawn
				name="presidencia"
				alt="The front of the Tanauan Presidencia, with its flag and garden"
				sizes="100vw"
			/>
		</div>
		<div class="card" use:enter>
			<h2>Visit the Planning Office</h2>
			<dl>
				{#if schedule.hours}
					<div>
						<dt>Open</dt>
						<dd>{schedule.hours.replace(/\s*\|\s*/, ', ')}</dd>
					</div>
				{/if}
				{#if schedule.location}
					<div>
						<dt>
							<svg class="pin" viewBox="0 0 24 24" aria-hidden="true"
								><path
									d="M12 2a7.5 7.5 0 0 0-7.5 7.5C4.5 15 12 22 12 22s7.5-7 7.5-12.5A7.5 7.5 0 0 0 12 2Zm0 10.3a2.8 2.8 0 1 1 0-5.6 2.8 2.8 0 0 1 0 5.6Z"
								/></svg
							>Where
						</dt>
						<dd>{schedule.location}<small>At the back of the Presidencia</small></dd>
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
			<a class="charter" href={office.citizensCharterUrl}>Read the full Citizen's Charter</a>
		</div>
	</section>
</main>

<style>
	.planning {
		--head: 'Sofia Sans Extra Condensed', 'Saira', 'Arial Narrow', sans-serif;
		--read: 'Sofia Sans', 'Inter', sans-serif;
		--out: cubic-bezier(0.23, 1, 0.32, 1);
		--navy: #1c2a55;
		--red: #a92f2b;
		--ink: #17251d;
		--text: #33433a;
		--grey: #4b584f;
		--shield: #2a5a3f;
		--shield-deep: #1e4430;
		--gold: #f4c31f;
		--clay: #8f4f3f;
		--blue: #1c668a;
		--field: #dde5da;
		--pale: #f1f5f0;
		--line: #7b887f;
		--rail: #d6dfd6;
		--soft: #4b584f;
		--fold-back: #1e4430;
		--fold-paper: #2f6146;
		--fold-line: #8fb09c;
		--fold-text: #f1f5f0;
		--fold-front: #2a5a3f;
		--tiny: 1rem;
		--small: 1.125rem;
		background: #eef2ec;
		color: var(--ink);
		font-family: var(--read);
		font-size: 1.125rem;
		line-height: 1.55;
	}
	.planning :global(:is(h1, h2, h3)) {
		font-family: var(--head);
		font-weight: 800;
		letter-spacing: -0.005em;
		line-height: 0.94;
		text-wrap: balance;
	}

	/* Drawings are dark lines on pale paper here, like the ground under the 3D town */
	.planning :global(.frame) {
		background: #e3eadf;
	}
	.planning :global(.frame .drawing) {
		filter: invert(1) grayscale(1) contrast(1.35) sepia(0.12);
	}

	/* The table: the planner's own drawing of the coast, with the 3D town standing on it */
	.scene {
		position: relative;
		overflow: clip;
		background: radial-gradient(90% 80% at 66% 36%, #f7f9f3 0, #e3eadf 55%, #cdd9cc 100%);
	}
	.ground {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: 0 40%;
		filter: invert(1) grayscale(1) contrast(1.5);
		mix-blend-mode: multiply;
		opacity: 0.3;
	}
	.scene :global(.table) {
		min-height: calc(100svh + 1.25rem);
		background: none;
	}
	.scene :global(.table .top) {
		position: static;
	}
	.scene :global(.table .stage) {
		inset: -1rem 0 13rem;
	}
	.scene :global(.table .words) {
		max-width: 40rem;
		margin: clamp(1.25rem, 4vh, 4rem) 0 auto;
		padding-block: 0 1.25rem;
	}
	.scene :global(.table h1) {
		max-width: 11ch;
		font-size: clamp(4rem, min(7.6vw, 12.5svh), 8.25rem);
		line-height: 0.84;
	}
	.scene :global(.table .tagline) {
		max-width: 27rem;
		margin-top: 1.1rem;
		font-size: 1.125rem;
		line-height: 1.5;
	}
	.scene :global(.table .actions) {
		align-items: center;
		gap: 1.5rem;
		margin-top: 1.5rem;
	}
	.scene :global(.table .actions a) {
		padding: 0.95rem 1.5rem;
		font-size: 1.125rem;
		border-radius: 0.6rem;
		font-weight: 600;
	}
	.scene :global(.table .actions .main) {
		background: var(--shield);
		color: #fff;
	}
	.scene :global(.table .actions .main:hover) {
		background: var(--shield-deep);
	}
	.scene :global(.table .actions .plain) {
		padding-inline: 0;
		background: none;
		box-shadow: none;
		color: var(--ink);
		text-decoration: underline;
		text-underline-offset: 0.25em;
	}
	.scene :global(.table .controls) {
		grid-template-columns: auto auto 1fr;
		gap: 0.5rem 1.75rem;
		width: calc(100% - 2 * clamp(0.75rem, 4.5vw, 5rem));
		max-width: 82rem;
		margin: 0 auto 8rem;
		padding: 0.8rem 1.25rem 0.8rem 0.8rem;
		border: 0;
		border-radius: 0.9rem;
		background: #fffffff2;
		box-shadow:
			0 0 0 1px rgb(23 37 29 / 0.08),
			0 1.25rem 2.5rem -1.25rem rgb(23 37 29 / 0.45);
		color: var(--ink);
	}
	.scene :global(.table .years) {
		border-radius: 0.6rem;
		background: #e6ece4;
	}
	.scene :global(.table .years button) {
		padding: 0.45rem 1.15rem 0.5rem;
		font-size: 1rem;
		line-height: 1.25;
	}
	.scene :global(.table .years strong) {
		font-family: var(--head);
		font-size: 2rem;
		font-weight: 800;
		line-height: 0.95;
	}
	.scene :global(.table .years button[aria-pressed='true']) {
		color: #fff;
	}
	.scene :global(.table .slider) {
		border-radius: 0.6rem;
		background: var(--shield);
	}
	.scene :global(.table .find span) {
		font-size: 1rem;
	}
	.scene :global(.table .find select) {
		min-height: 2.75rem;
		box-shadow: inset 0 0 0 1.5px var(--line);
	}
	.scene :global(.table .uses button) {
		min-height: 2.75rem;
		font-size: 1rem;
	}
	.scene :global(.table .uses button:hover) {
		background: #e6ece4;
	}
	.scene :global(.table .uses button[aria-pressed='true']) {
		background: var(--navy);
		color: #fff;
	}
	.scene :global(.table .uses i) {
		border-radius: 0.2rem;
		box-shadow: none;
	}
	.scene :global(.table .note) {
		padding-left: 0.45rem;
		font-size: 1rem;
	}

	.planning :global(p) {
		text-wrap: pretty;
	}
	.planning :global(.route .front strong) {
		font-family: var(--head);
		font-size: 1.75rem;
		font-weight: 800;
		line-height: 1;
	}
	.planning :global(.route .options .on) {
		border-color: var(--navy);
		background: var(--navy);
	}
	.planning :global(.route .next .pin) {
		animation-iteration-count: 3;
	}

	/* Every control answers a press */
	.planning
		:global(
			:is(
				.table .actions a,
				.table .uses button,
				.maps .choice button,
				.maps .tools button,
				.maps .reset,
				.route .options label,
				.route .form
			)
		) {
		transition:
			transform 0.16s var(--out),
			background-color 0.2s,
			color 0.2s;
	}
	.planning
		:global(
			:is(
				.table .actions a,
				.table .uses button,
				.maps .choice button,
				.maps .tools button,
				.maps .reset,
				.route .options label,
				.route .form
			):active
		) {
		transform: scale(0.97);
	}
	.planning :global(.table .years button:active strong) {
		transform: scale(0.97);
	}
	.planning :global(.table .slider) {
		transition: transform 0.28s cubic-bezier(0.77, 0, 0.175, 1);
	}
	@media (prefers-reduced-motion: no-preference) {
		.planning :global(.hall .frame.shown .photo) {
			transition: clip-path 1.1s cubic-bezier(0.77, 0, 0.175, 1) 0.15s;
		}
		.planning :global(.hall .frame.shown i) {
			transition:
				left 1.1s cubic-bezier(0.77, 0, 0.175, 1) 0.15s,
				opacity 0.2s 0.1s;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.planning :global(:is(.table .slider, .table .actions a, .maps button, .route .options label)) {
			transition: none;
		}
		.planning :global(button:active),
		.planning :global(a:active) {
			transform: none;
		}
	}

	.planning :global(.route .stop h3) {
		font-family: var(--read);
		font-size: 1.125rem;
		font-weight: 600;
		letter-spacing: 0;
		line-height: 1.3;
	}
	.planning :global(:is(.route .tools button, .route .paper)) {
		min-height: 2.75rem;
	}

	/* The 3D map: edge to edge, on one surface with its controls */
	.map :global(.maps) {
		padding: clamp(3.5rem, 6vw, 5.5rem) 0 0;
		background: #e6eff3;
		color: var(--ink);
	}
	.map :global(.maps header) {
		padding-inline: clamp(1.25rem, 4.5vw, 5rem);
	}
	.map :global(.maps h2) {
		max-width: none;
		font-size: clamp(2.7rem, 5vw, 4.75rem);
		line-height: 0.94;
	}
	.map :global(.maps header p) {
		max-width: 33rem;
		font-size: 1.125rem;
	}
	.map :global(.maps .desk) {
		grid-template-columns: minmax(0, 1fr) 22rem;
		gap: 0;
		margin-top: 1rem;
	}
	.map :global(.maps .stage) {
		height: min(52rem, 84vh);
	}
	.map :global(.maps .tag.left) {
		left: clamp(1.25rem, 4.5vw, 5rem);
	}
	.map :global(.maps .panel) {
		align-self: center;
		padding: 2rem clamp(1.25rem, 4.5vw, 4rem) 2rem 1rem;
	}
	.map :global(.maps .choice) {
		border-radius: 0.6rem;
		box-shadow: inset 0 0 0 1.5px var(--rail);
	}
	.map :global(.maps .stage) {
		background: none;
	}
	.map :global(.maps .choice button[aria-pressed='true']) {
		background: var(--blue);
	}

	/* Everyone in the office, then what it does, in columns */
	.crew :global(.people) {
		padding-block: clamp(3.5rem, 6vw, 5.5rem);
		background: #fff;
		color: var(--ink);
	}
	.crew :global(.people .lead) {
		align-items: center;
		border: 0;
	}
	.crew :global(.people .lead img) {
		width: clamp(8rem, 15vw, 13rem);
		border-radius: 0.75rem;
	}
	.crew :global(.people .lead div) {
		padding: 0;
	}
	.crew :global(.people h2) {
		font-size: clamp(2.5rem, 4.6vw, 4.25rem);
		line-height: 0.94;
	}
	.crew :global(.people .team) {
		grid-template-columns: repeat(10, minmax(0, 1fr));
		gap: 1.75rem 1rem;
		margin-top: 2.25rem;
	}
	/* Portraits and duties are not links, so they stay still under the pointer */
	.crew :global(.people .team li:hover img),
	.crew :global(.people .duty:hover h3) {
		transform: none;
	}
	.crew :global(.people .team picture::after) {
		display: none;
	}
	.crew :global(.people .team picture) {
		border-radius: 0.6rem;
	}
	.crew :global(.people :is(.team h3, .duty h3)) {
		font-family: var(--read);
		font-size: 1.125rem;
		font-weight: 600;
		letter-spacing: 0;
		line-height: 1.25;
	}
	.crew :global(.people .team p) {
		font-size: 1rem;
	}
	.crew :global(.people .work) {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 1.5rem 3rem;
		margin-top: clamp(3rem, 5vw, 4.5rem);
	}
	.crew :global(.people .view),
	.crew :global(.people .work h2) {
		grid-column: 1 / -1;
		margin-bottom: 0;
	}
	.crew :global(.people .view) {
		aspect-ratio: 4 / 1;
		border-radius: 0.75rem;
	}
	.crew :global(.people .duty) {
		display: block;
		padding: 0.9rem 0 0;
		border-color: var(--rail);
	}
	.crew :global(.people .duty h3) {
		margin-bottom: 0.4rem;
		font-size: 1.25rem;
	}

	.reports {
		padding: clamp(3.5rem, 6vw, 5.5rem) clamp(1.25rem, 4.5vw, 5rem);
	}
	.reports h2,
	.card h2 {
		font-size: clamp(2.7rem, 4.6vw, 4.25rem);
	}
	.list {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 21rem), 1fr));
		gap: 2.5rem;
		margin-top: 2rem;
	}
	article img {
		width: 100%;
		margin-bottom: 1rem;
		border-radius: 0.6rem;
	}
	article h3 {
		font-size: 1.75rem;
	}
	.date {
		color: var(--grey);
		font-size: 1rem;
	}
	article a,
	dd a {
		color: var(--blue);
		text-decoration: underline;
		text-underline-offset: 0.2em;
	}

	/* The Presidencia fills the last screen, with the office's card laid on it */
	.visit {
		position: relative;
		display: grid;
		justify-items: end;
		align-items: end;
		min-height: min(50rem, 96vh);
		padding: 4rem clamp(1.25rem, 4.5vw, 5rem);
	}
	.hall {
		position: absolute;
		inset: 0;
	}
	.card {
		position: relative;
		width: min(100%, 31rem);
		padding: clamp(1.5rem, 3vw, 2.75rem);
		border-radius: 0.35rem;
		background: #fff;
		box-shadow:
			0 0.35rem 0.5rem -0.2rem rgb(23 37 29 / 0.3),
			0 2.5rem 4rem -1.5rem rgb(23 37 29 / 0.6);
	}
	dl {
		display: grid;
		gap: 1rem;
		margin-top: 1.5rem;
	}
	.pin {
		display: inline-block;
		width: 1.25rem;
		height: 1.25rem;
		margin: -0.2rem 0.35rem 0 -0.15rem;
		fill: var(--red);
		vertical-align: middle;
	}
	dt {
		color: var(--grey);
		font-size: 1rem;
	}
	dd {
		font-weight: 600;
		line-height: 1.4;
		overflow-wrap: anywhere;
	}
	dd small {
		display: block;
		font-size: 1rem;
		font-weight: 400;
	}
	.charter {
		display: inline-flex;
		align-items: center;
		min-height: 3.25rem;
		margin-top: 1.75rem;
		padding: 0.5rem 1.4rem;
		border-radius: 0.6rem;
		background: var(--shield);
		color: #fff;
		font-weight: 600;
		transition:
			transform 0.16s var(--out),
			background-color 0.2s;
	}
	@media (hover: hover) and (pointer: fine) {
		.charter:hover {
			background: var(--shield-deep);
		}
	}
	.charter:active {
		transform: scale(0.97);
	}

	@media (max-width: 1299px) {
		.crew :global(.people .team) {
			grid-template-columns: repeat(5, minmax(0, 1fr));
		}
	}
	@media (max-width: 1199px) {
		.scene :global(.table .controls) {
			grid-template-columns: auto 1fr;
		}
	}
	@media (max-width: 899px) {
		.scene :global(.table) {
			min-height: 0;
		}
		.scene :global(.table .stage) {
			inset: auto;
			height: min(100vw, 58svh);
		}
		.scene :global(.table h1) {
			font-size: clamp(3.9rem, 18vw, 7rem);
		}
		.scene :global(.table .controls) {
			grid-template-columns: minmax(0, 1fr);
			gap: 0.9rem;
			margin-bottom: 4rem;
			padding: 0.8rem;
		}
		.map :global(.maps .desk) {
			grid-template-columns: minmax(0, 1fr);
		}
		.map :global(.maps .stage) {
			height: 112vw;
			max-height: 78vh;
			margin-inline: 0;
		}
		.map :global(.maps .panel) {
			padding: 1.25rem;
		}
		.crew :global(.people .team) {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}
		.crew :global(.people .work) {
			grid-template-columns: minmax(0, 1fr);
		}
		.crew :global(.people .view) {
			aspect-ratio: 16 / 9;
		}
		.visit {
			padding: 58vw 1.25rem 3rem;
		}
		.hall {
			bottom: auto;
			height: 68vw;
		}
	}
	@media (max-width: 599px) {
		.crew :global(.people .team) {
			grid-template-columns: 1fr 1fr;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.charter {
			transition: none;
		}
	}
</style>
