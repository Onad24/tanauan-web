<script>
	import '$lib/offices/palette.css';
	import '$lib/offices/seal.css';
	import { getDeptDefaults, mergeOfficeData } from '$lib/deptDefaults';
	import News from '$lib/offices/mswdo/sister/News.svelte';
	import { enter, words } from '$lib/offices/planning/reveal.js';
	import { permits } from '$lib/offices/permits/content.js';
	import Opening from '$lib/offices/permits/Opening.svelte';
	import shelves from '$lib/offices/permits/scene/shelves.webp';
	import shelvesAvif from '$lib/offices/permits/scene/shelves.avif';

	let { data } = $props();
	// What the admin saves for this office comes before the defaults
	const office = $derived(
		mergeOfficeData(
			getDeptDefaults('Licensing') ?? { department: 'Licensing' },
			data?.officePageData
		)
	);
	const schedule = $derived(office.schedule ?? {});
	const charter = $derived(
		!office.citizensCharterUrl || office.citizensCharterUrl === '/citizens-charter'
			? '/citizens-charter/business-permit'
			: office.citizensCharterUrl
	);
</script>

<svelte:head>
	<title>{office.officeName} | Tanauan, Leyte</title>
	<meta
		name="description"
		content="Open, renew, move or close a business in Tanauan, Leyte. See the papers to bring for a business, tricycle or pedicab permit, and get the forms."
	/>
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link
		rel="stylesheet"
		href="https://fonts.googleapis.com/css2?family=Sofia+Sans:wght@400..700&family=Sofia+Sans+Extra+Condensed:wght@600..800&display=swap"
	/>
</svelte:head>

<main class="licensing office seal">
	<Opening
		title={office.officeName}
		tagline={office.tagline}
		place={schedule.location ?? 'Tanauan Municipal Hall'}
	/>

	<!-- The site menu links to these names -->
	<span class="jump" id="mission-vision"></span><span class="jump" id="org-chart"></span>
	<section class="office-work" id="staffing">
		<div>
			<h2 use:words>The people who will help you</h2>
			<ul class="people" use:enter={{ each: 'li', gap: 60 }}>
				{#each permits.staff as person (person.id)}
					<li>
						<h3>{person.name}</h3>
						<p>{person.title}</p>
					</li>
				{/each}
			</ul>
		</div>
		{#if office.mandates?.length}
			<div>
				<h2 use:words>What the office does</h2>
				<div class="duties" use:enter={{ each: '.duty', gap: 60 }}>
					{#each office.mandates as duty (duty.title)}
						<div class="duty">
							<h3>{duty.title}</h3>
							<p>{duty.description}</p>
							{#if duty.details?.length}
								<ul>
									{#each duty.details as detail (detail)}<li>{detail}</li>{/each}
								</ul>
							{/if}
						</div>
					{/each}
				</div>
			</div>
		{/if}
	</section>

	<span class="jump" id="announcements"></span>
	<News department="Licensing" />

	<section class="visit" id="visit">
		<picture>
			<source type="image/avif" srcset={shelvesAvif} />
			<img src={shelves} alt="" width="2000" height="1053" loading="lazy" decoding="async" />
		</picture>
		<div class="card">
			<h2>Visit the Licensing Office</h2>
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
							<svg viewBox="0 0 24 24" aria-hidden="true"
								><path
									d="M12 2a7.5 7.5 0 0 0-7.5 7.5C4.5 15 12 22 12 22s7.5-7 7.5-12.5A7.5 7.5 0 0 0 12 2Zm0 10.3a2.8 2.8 0 1 1 0-5.6 2.8 2.8 0 0 1 0 5.6Z"
								/></svg
							>Where
						</dt>
						<dd>{schedule.location}</dd>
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
			<p class="more">
				<a href={charter}>Citizen's Charter</a>
				<a href="/Departments/Treasurer">Treasurer's Office</a>
				<a href="/Offices">All offices</a>
			</p>
		</div>
	</section>
</main>

<style>
	.jump {
		display: block;
	}
	.jump,
	.office-work,
	.visit {
		scroll-margin-top: 4rem;
	}
	h2,
	.licensing :global(.news h2) {
		font-size: clamp(2.7rem, 4.2vw, 4rem);
		letter-spacing: -0.005em;
		line-height: 0.94;
	}
	.licensing :global(.news h3) {
		font-size: 1.75rem;
	}
	.licensing :global(.news button) {
		min-height: 2.9rem;
	}
	.office-work {
		display: grid;
		grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
		gap: 3.5rem clamp(2.5rem, 6vw, 6rem);
		padding: clamp(3.5rem, 6vw, 5.5rem) clamp(1.25rem, 4.5vw, 5rem);
		background: #fff;
	}
	.people {
		margin-top: 1.75rem;
	}
	.people li + li {
		margin-top: 1.4rem;
	}
	.people h3 {
		font-size: clamp(2rem, 2.8vw, 2.5rem);
	}
	.people p {
		color: var(--grey);
	}
	.duties {
		display: grid;
		gap: 1.9rem;
		margin-top: 1.75rem;
	}
	.duty h3 {
		font-size: 1.75rem;
	}
	.duty p {
		margin-top: 0.4rem;
	}
	.duty ul {
		display: flex;
		flex-wrap: wrap;
		gap: 0 2rem;
		margin-top: 0.4rem;
		padding-left: 1.1rem;
		list-style: square;
	}
	.duty li::marker {
		color: var(--shield);
	}
	.visit {
		position: relative;
		display: grid;
		align-items: center;
		justify-items: end;
		min-height: min(46rem, 92vh);
		padding: 3.5rem clamp(1.25rem, 4.5vw, 5rem);
	}
	.visit img {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: 0 60%;
	}
	.card {
		position: relative;
		width: min(100%, 33rem);
		padding: clamp(1.5rem, 3vw, 2.75rem);
		border-radius: 0.35rem;
		background: #fff;
		box-shadow:
			0 0.35rem 0.5rem -0.2rem rgb(42 28 14 / 0.3),
			0 2.5rem 4rem -1.5rem rgb(42 28 14 / 0.55);
	}
	dl {
		display: grid;
		gap: 0.9rem;
		margin-top: 1.4rem;
	}
	dt {
		color: var(--grey);
		font-size: 1rem;
	}
	dt svg {
		display: inline-block;
		width: 1.25rem;
		height: 1.25rem;
		margin: -0.2rem 0.35rem 0 -0.15rem;
		fill: var(--red);
		vertical-align: middle;
	}
	dd {
		font-weight: 600;
		line-height: 1.4;
		overflow-wrap: anywhere;
	}
	.card a {
		color: var(--blue);
		text-decoration: underline;
		text-underline-offset: 0.2em;
	}
	.more {
		display: flex;
		flex-wrap: wrap;
		gap: 0 1.5rem;
		margin-top: 1.25rem;
	}
	.more a {
		padding: 0.5rem 0;
	}
	@media (max-width: 899px) {
		.office-work {
			grid-template-columns: minmax(0, 1fr);
		}
		.visit {
			padding: 50vw 1.25rem 3rem;
			background: #eef2ea;
		}
		.visit img {
			height: 64vw;
		}
	}
</style>
