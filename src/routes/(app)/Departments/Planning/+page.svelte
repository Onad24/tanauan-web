<script>
	import { onMount } from 'svelte';
	import { getDeptDefaults, mergeOfficeData } from '$lib/deptDefaults';
	import Route from '$lib/offices/mswdo/Route.svelte';
	import Drawn from '$lib/offices/planning/Drawn.svelte';
	import Model from '$lib/offices/planning/Model.svelte';
	import Clearance from '$lib/offices/planning/Clearance.svelte';
	import Checklist from '$lib/offices/planning/Checklist.svelte';
	import Change from '$lib/offices/planning/Change.svelte';
	import LandUseMap from '$lib/offices/planning/LandUseMap.svelte';
	import People from '$lib/offices/planning/People.svelte';
	import { requests } from '$lib/offices/planning/content.js';
	import { enter, words } from '$lib/offices/planning/reveal.js';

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
		href="https://fonts.googleapis.com/css2?family=Saira:wdth,wght@100..112,500..700&display=swap"
	/>
</svelte:head>

<main class="planning">
	<Model title={office.officeName} tagline={office.tagline} />
	<Clearance />
	<Checklist {forms} />
	<Route chosen="more" book={requests} place={schedule.location ?? 'Tanauan Municipal Hall'} />
	<Change />
	<LandUseMap />
	<People mandates={office.mandates} />

	{#if reports.length}
		<section class="reports">
			<h2 use:words>From the office</h2>
			<div class="list">
				{#each reports as item (item.url ?? item.name)}
					<article class:pictured={item.image} use:enter>
						{#if item.image}<img src={item.url} alt="" loading="lazy" />{/if}
						<div>
							<h3>{item.name}</h3>
							{#if item.date}<p class="date">Posted {day(item.date)}</p>{/if}
							{#if item.text}<p>{item.text}</p>{/if}
							{#if item.url && !item.image}
								<a href={item.url} target="_blank" rel="noopener">Open the file</a>
							{/if}
						</div>
					</article>
				{/each}
			</div>
		</section>
	{/if}

	<section class="visit" id="visit">
		<div class="hall">
			<div class="drift">
				<Drawn
					name="presidencia"
					alt="The front of the Tanauan Presidencia, with its flag and garden"
					sizes="(max-width: 899px) 100vw, 50vw"
				/>
			</div>
		</div>
		<div class="details">
			<h2 use:words>Visit the Planning Office</h2>
			<dl use:enter={{ each: 'div', gap: 110 }}>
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
							{schedule.location}
							<small>At the back of the Presidencia</small>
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
			<a class="charter" use:enter href={office.citizensCharterUrl}
				>Read the full Citizen's Charter</a
			>
		</div>
	</section>
</main>

<style>
	.planning :global(:is(h1, h2, h3)) {
		font-family: 'Saira', 'Inter', sans-serif;
	}
	section {
		padding: clamp(4rem, 9vw, 8rem) clamp(1.25rem, 4.5vw, 5rem);
	}
	h2 {
		font-size: clamp(2.2rem, 4.6vw, 4.5rem);
		font-weight: 600;
		line-height: 1;
		letter-spacing: -0.025em;
	}
	.reports {
		background: #fff;
		color: #181d39;
	}
	.list {
		display: grid;
		grid-template-columns: repeat(12, minmax(0, 1fr));
		gap: 2.5rem 3rem;
		margin-top: 2.5rem;
	}
	article {
		grid-column: span 6;
		padding-top: 1.5rem;
		border-top: 1px solid #b9c1d6;
		line-height: 1.65;
	}
	.pictured {
		display: grid;
		grid-column: 1 / -1;
		grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
		gap: 1.5rem 3rem;
	}
	article img {
		width: 100%;
	}
	h3 {
		font-size: 1.5rem;
		font-weight: 600;
		line-height: 1.25;
	}
	.date {
		margin: 0.4rem 0 0.9rem;
		color: #4a5170;
	}
	article a {
		color: #0674a8;
		font-weight: 600;
		text-decoration: underline;
		text-underline-offset: 0.2em;
	}
	.visit {
		display: grid;
		grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
		padding: 0;
		background: #181d39;
		color: #fff;
	}
	.hall {
		position: relative;
		min-height: 38rem;
		overflow: clip;
	}
	.drift {
		position: absolute;
		inset: 0;
	}
	/* The photo moves slower than the page */
	@supports (animation-timeline: view()) {
		@media (prefers-reduced-motion: no-preference) {
			.drift {
				bottom: -16%;
				animation: drift linear both;
				animation-timeline: view();
			}
		}
	}
	@keyframes drift {
		from {
			transform: translateY(-13.7%);
		}
	}
	.details {
		align-self: center;
		padding: clamp(3rem, 6vw, 6rem) clamp(1.25rem, 4.5vw, 5rem);
	}
	dl {
		display: grid;
		gap: 1.4rem;
		margin-top: 2.5rem;
	}
	dl div {
		padding-top: 1rem;
		border-top: 1px solid #4b568c;
	}
	dd {
		margin-top: 0.35rem;
		font-size: 1.25rem;
		font-weight: 600;
		line-height: 1.45;
		overflow-wrap: anywhere;
	}
	dd small {
		display: block;
		margin-top: 0.2rem;
		font-size: 1rem;
		font-weight: 400;
	}
	dd a:hover {
		text-decoration: underline;
	}
	.charter {
		display: inline-block;
		margin-top: 2.75rem;
		padding: 0.95rem 1.4rem;
		border-radius: 0.4rem;
		/* White sweeps in from the left */
		background: linear-gradient(#fff 0 0) no-repeat 0 0 / 0 100% #fccb04;
		color: #181d39;
		font-weight: 600;
		transition: background-size 0.35s cubic-bezier(0.2, 0.8, 0.25, 1);
	}
	.charter:hover {
		background-size: 100% 100%;
	}
	@media (prefers-reduced-motion: reduce) {
		.charter {
			transition: none;
		}
	}
	@media (max-width: 899px) {
		.visit {
			grid-template-columns: minmax(0, 1fr);
		}
		.hall {
			min-height: 0;
			aspect-ratio: 5 / 4;
		}
		.list {
			grid-template-columns: minmax(0, 1fr);
		}
		article {
			grid-column: 1;
		}
		.pictured {
			grid-template-columns: minmax(0, 1fr);
		}
	}
</style>
