<script>
	import { onMount } from 'svelte';
	import '$lib/offices/palette.css';
	import '$lib/offices/seal.css';
	import { getDeptDefaults, mergeOfficeData } from '$lib/deptDefaults';
	import { officeForms } from '$lib/offices/forms.js';
	import Units from '$lib/offices/health/Units.svelte';
	import News from '$lib/offices/mswdo/sister/News.svelte';
	import { enter } from '$lib/offices/planning/reveal.js';
	import Counter from '$lib/offices/treasurer/Counter.svelte';
	import { treasurer, units } from '$lib/offices/treasurer/content.js';
	import bell from '$lib/offices/treasurer/scene/bell.webp';
	import bellAvif from '$lib/offices/treasurer/scene/bell.avif';

	let { data } = $props();
	// What the admin saves for this office comes before the defaults
	const office = $derived(
		mergeOfficeData(
			getDeptDefaults('Treasurer') ?? { department: 'Treasurer' },
			data?.officePageData
		)
	);
	const schedule = $derived(office.schedule ?? {});
	const charter = $derived(
		!office.citizensCharterUrl || office.citizensCharterUrl === '/citizens-charter'
			? '/citizens-charter/treasurer'
			: office.citizensCharterUrl
	);
	const leads = ['prisno', 'garcia'].map((id) => treasurer.staff.find((s) => s.id === id));
	let forms = $state([]);
	onMount(async () => (forms = await officeForms('Treasurer')));
</script>

<svelte:head>
	<title>{office.officeName} | Tanauan, Leyte</title>
	<meta
		name="description"
		content="Compute your cedula, pay your property tax with the 20% discount, and get a tax clearance or transfer certificate in Tanauan, Leyte."
	/>
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link
		rel="stylesheet"
		href="https://fonts.googleapis.com/css2?family=Sofia+Sans:wght@400..700&family=Sofia+Sans+Extra+Condensed:wght@600..800&display=swap"
	/>
</svelte:head>

<main class="treasury office seal">
	<Counter
		title={office.officeName}
		tagline={office.tagline}
		{forms}
		place={schedule.location ?? 'Tanauan Municipal Hall'}
	/>

	<!-- The site menu links to these names -->
	<span class="jump" id="org-chart"></span>
	<section class="staff" id="staffing">
		<ul class="leads" use:enter={{ each: 'li', gap: 70 }}>
			{#each leads as person (person.id)}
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
					<h3>{person.name}</h3>
					<p>{person.title}</p>
				</li>
			{/each}
		</ul>
		<Units book={treasurer} {units} />
	</section>

	<span class="jump" id="mission-vision"></span>
	{#if office.mandates?.length}
		<section class="work">
			<h2>What the office does</h2>
			<div class="duties">
				{#each office.mandates as duty (duty.title)}
					<div>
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
		</section>
	{/if}

	<span class="jump" id="announcements"></span>
	<News department="Treasurer" />

	<section class="visit" id="visit">
		<picture>
			<source type="image/avif" srcset={bellAvif} />
			<img src={bell} alt="" width="1800" height="1300" loading="lazy" decoding="async" />
		</picture>
		<div class="card">
			<h2>Visit the Treasurer's Office</h2>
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
				<a href="/Tax and Fees">Taxes and fees</a>
				<a href="/Departments/Assessors">Assessor's Office</a>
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
	.staff,
	.visit {
		scroll-margin-top: 4rem;
	}
	h2,
	.treasury :global(:is(.units, .news) h2) {
		font-size: clamp(2.7rem, 4.6vw, 4.25rem);
		letter-spacing: -0.005em;
		line-height: 0.94;
	}
	.staff {
		display: grid;
		grid-template-columns: 15rem minmax(0, 1fr);
		gap: 2.5rem clamp(2.5rem, 6vw, 6rem);
		padding: clamp(3.5rem, 6vw, 5.5rem) clamp(1.25rem, 4.5vw, 5rem);
		background: #fff;
	}
	.leads {
		display: grid;
		gap: 1.75rem;
		align-content: start;
	}
	.leads img {
		width: 100%;
		height: auto;
		border-radius: 0.75rem;
	}
	.leads h3 {
		margin-top: 0.8rem;
		font-size: 1.9rem;
	}
	.staff :global(.units) {
		padding: 0;
	}
	.staff :global(.units h3) {
		font-family: var(--read);
		font-size: 1.125rem;
		font-weight: 600;
		letter-spacing: 0;
		line-height: 1.25;
	}
	.staff :global(.units li p) {
		font-size: 1rem;
	}
	.treasury :global(.news h3) {
		font-size: 1.75rem;
	}
	.staff :global(.units img) {
		border-radius: 0.6rem;
	}
	.work {
		padding: clamp(3.5rem, 6vw, 5.5rem) clamp(1.25rem, 4.5vw, 5rem);
		background: var(--field);
	}
	.duties {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 2.25rem 3rem;
		margin-top: 2rem;
	}
	.duties h3 {
		font-size: 1.75rem;
	}
	.duties p {
		margin-top: 0.5rem;
	}
	.duties ul {
		margin-top: 0.5rem;
		padding-left: 1.1rem;
		list-style: square;
	}
	.duties li::marker {
		color: var(--shield);
	}
	.visit {
		position: relative;
		display: grid;
		justify-items: end;
		align-items: center;
		min-height: min(46rem, 92vh);
		padding: 3.5rem clamp(1.25rem, 4.5vw, 5rem);
	}
	.visit img {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: 0 78%;
	}
	.card {
		position: relative;
		width: min(100%, 33rem);
		padding: clamp(1.5rem, 3vw, 2.75rem);
		border-radius: 0.35rem;
		background: #fff;
		box-shadow:
			0 0.35rem 0.5rem -0.2rem rgb(42 28 14 / 0.35),
			0 2.5rem 4rem -1.5rem rgb(42 28 14 / 0.65);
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
		.staff,
		.duties {
			grid-template-columns: minmax(0, 1fr);
		}
		.leads {
			grid-template-columns: 1fr 1fr;
			gap: 1.25rem;
		}
		.visit {
			padding: 56vw 1.25rem 3rem;
			background: #f3f6f0;
		}
		.visit img {
			height: 70vw;
		}
	}
</style>
