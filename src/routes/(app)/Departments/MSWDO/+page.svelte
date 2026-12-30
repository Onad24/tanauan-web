<script>
	import '$lib/offices/palette.css';
	import { onMount, tick } from 'svelte';
	import { replaceState } from '$app/navigation';
	import { page } from '$app/state';
	import { getDeptDefaults, mergeOfficeData } from '$lib/deptDefaults';
	import Opening from '$lib/offices/mswdo/Opening.svelte';
	import Route from '$lib/offices/mswdo/Route.svelte';
	import Team from '$lib/offices/mswdo/Team.svelte';
	import { officeForms } from '$lib/offices/forms.js';
	import Drawn from '$lib/offices/planning/Drawn.svelte';
	import { about, needs, pages, photo } from '$lib/offices/mswdo/content.js';
	import { calm, enter, words } from '$lib/offices/planning/reveal.js';

	let { data } = $props();

	const defaults = getDeptDefaults('MSWDO') ?? { department: 'MSWDO' };

	// What the admin saves for this office comes before the defaults
	const office = $derived(mergeOfficeData(defaults, data?.officePageData));
	const schedule = $derived(office.schedule ?? {});
	const event = photo('payout');
	const eventSmall = photo('payout-small');

	// A link like /Departments/MSWDO?help=burial opens that help
	const asked = page.url.searchParams.get('help');
	let chosen = $state(needs.some((n) => n.id === asked) ? asked : needs[0].id);

	async function pick(id) {
		chosen = id;
		replaceState(`?help=${id}`, {});
		await tick();
		const help = document.getElementById('help');
		help.scrollIntoView({ behavior: calm() ? 'instant' : 'smooth' });
		help.querySelector('h2').focus({ preventScroll: true });
	}

	// Posts typed in only to try the admin stay off the page
	const trial = /^(re|test\s*\w*|lorem ipsum)$/i;
	const posts = $derived(
		(data?.posts ?? []).filter(
			(p) => (p.header || p.content) && !trial.test((p.header ?? '').trim())
		)
	);
	const picture = (post) => (post.media ?? []).find((url) => /\.(webp|jpe?g|png)$/i.test(url));
	const day = (date) =>
		new Date(date).toLocaleDateString('en-PH', { year: 'numeric', month: 'long', day: 'numeric' });

	// Forms the office uploads in the admin
	let forms = $state([]);
	onMount(async () => (forms = await officeForms('MSWDO')));
</script>

<svelte:head>
	<title>{office.officeName} | Tanauan, Leyte</title>
	<meta
		name="description"
		content="Get help from the Social Welfare Office of Tanauan, Leyte: medicine, dialysis, burial, fire, senior citizen, PWD and solo parent help, with the papers to bring and where to get them."
	/>
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link
		rel="stylesheet"
		href="https://fonts.googleapis.com/css2?family=Saira:wdth,wght@100..112,500..700&display=swap"
	/>
</svelte:head>

<main class="mswdo office">
	<Opening title={office.officeName} tagline={office.tagline} {chosen} {pick} />
	<Route {chosen} {forms} place={schedule.location ?? 'Tanauan Municipal Hall'} />
	<Team {pick} />

	<section class="work">
		<figure>
			<picture use:enter={{ look: 'unroll', time: 1100 }}>
				<source
					type="image/avif"
					srcset="{eventSmall.avif} 720w, {event.avif} 1400w"
					sizes="(max-width: 899px) 100vw, 45vw"
				/>
				<img
					src={event.webp}
					alt="Social Welfare staff at a table in a covered court, with residents seated and waiting"
					width="1400"
					height="1050"
					loading="lazy"
					decoding="async"
				/>
			</picture>
			<figcaption>Social pension payout, September 3, 2026</figcaption>
		</figure>
		<div>
			<h2 use:words>What the office works for</h2>
			<dl class="about" use:enter={{ each: 'div', gap: 110 }}>
				{#each about as [name, text] (name)}
					<div>
						<dt>{name}</dt>
						<dd>{text}</dd>
					</div>
				{/each}
			</dl>
		</div>
		{#if office.mandates?.length}
			<div class="duties" use:enter={{ each: '.duty', gap: 110 }}>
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
		{/if}
		<nav aria-label="Pages of this office">
			<h3>More from this office</h3>
			<ul>
				{#each pages as [name, href] (href)}<li><a {href}>{name}</a></li>{/each}
			</ul>
		</nav>
	</section>

	{#if posts.length}
		<section class="news">
			<h2 use:words>From the office</h2>
			<div class="list">
				{#each posts as post (post.id)}
					<article use:enter>
						{#if picture(post)}<img src={picture(post)} alt="" loading="lazy" />{/if}
						<h3>{post.header || post.sectionLabel}</h3>
						{#if post.date_added}<p class="date">Posted {day(post.date_added)}</p>{/if}
						{#if post.content && post.content !== post.header}<p>{post.content}</p>{/if}
						{#if /^https?:/.test(post.link ?? '')}
							<a href={post.link} target="_blank" rel="noopener">Read more</a>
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
				sizes="(max-width: 899px) 100vw, 50vw"
			/>
		</div>
		<div class="details">
			<h2 use:words>Visit the Social Welfare Office</h2>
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
						<dd>{schedule.location}<small>Ground floor</small></dd>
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
			<a class="charter" use:enter href={office.citizensCharterUrl}>Read the Citizen's Charter</a>
		</div>
	</section>
</main>

<style>
	.mswdo :global(:is(h1, h2, h3)) {
		font-family: 'Saira', 'Inter', sans-serif;
	}
	.work,
	.news {
		padding: clamp(3.5rem, 7vw, 6.5rem) clamp(1.25rem, 4.5vw, 5rem);
		background: #fff;
		color: #181d39;
	}
	h2 {
		font-size: clamp(1.8rem, 3.2vw, 3.1rem);
		font-weight: 600;
		line-height: 1.05;
		letter-spacing: -0.025em;
		text-wrap: balance;
	}
	h3 {
		font-size: 1.25rem;
		font-weight: 600;
		line-height: 1.25;
	}
	.work {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
		align-items: center;
		gap: 3rem clamp(2rem, 6vw, 6rem);
	}
	figure picture {
		display: block;
	}
	figure img {
		width: 100%;
		height: auto;
		aspect-ratio: 3 / 2;
		object-fit: cover;
	}
	figcaption {
		margin-top: 0.6rem;
		font-size: 0.9375rem;
	}
	dl {
		display: grid;
		gap: 1.25rem;
		margin-top: 1.75rem;
	}
	.about dt {
		font-weight: 600;
	}
	.about dd {
		max-width: 36rem;
		margin-top: 0.2rem;
		font-size: 1.125rem;
		line-height: 1.55;
	}
	.duties {
		display: grid;
		grid-column: 1 / -1;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 2rem 3rem;
	}
	.duty {
		padding-top: 1.1rem;
		border-top: 3px solid var(--blue);
		line-height: 1.6;
	}
	.duty p {
		margin-top: 0.5rem;
	}
	.duty ul {
		margin-top: 0.6rem;
		padding-left: 1.1rem;
		list-style: square;
	}
	.duty li::marker {
		color: var(--blue);
	}
	nav {
		display: flex;
		flex-wrap: wrap;
		grid-column: 1 / -1;
		align-items: baseline;
		gap: 0.75rem 2rem;
	}
	nav ul {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem 1.75rem;
	}
	nav a,
	article a {
		display: inline-block;
		padding: 0.3rem 0;
		color: var(--blue);
		font-weight: 600;
		text-decoration: underline;
		text-underline-offset: 0.25em;
	}
	nav a:hover,
	article a:hover {
		color: #181d39;
	}
	.news {
		padding-top: 0;
	}
	.list {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 2.5rem 2rem;
		margin-top: 2rem;
	}
	article {
		line-height: 1.6;
	}
	article img {
		width: 100%;
		margin-bottom: 1rem;
		aspect-ratio: 3 / 2;
		object-fit: cover;
	}
	.date {
		margin: 0.3rem 0 0.6rem;
		color: var(--grey);
		font-size: 0.9375rem;
	}
	.visit {
		display: grid;
		grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
		background: var(--shield);
		color: #fff;
	}
	.hall {
		min-height: 30rem;
	}
	.details {
		align-self: center;
		padding: clamp(2.5rem, 5vw, 5rem) clamp(1.25rem, 4.5vw, 5rem);
	}
	.details dl {
		gap: 1rem;
	}
	.details dl div {
		padding-top: 0.8rem;
		border-top: 1px solid #4a9cc6;
	}
	.details dd {
		margin-top: 0.2rem;
		font-size: 1.125rem;
		font-weight: 600;
		line-height: 1.45;
		overflow-wrap: anywhere;
	}
	small {
		display: block;
		font-size: 1rem;
		font-weight: 400;
	}
	.details dd a:hover {
		text-decoration: underline;
	}
	.charter {
		display: inline-block;
		margin-top: 2rem;
		padding: 0.9rem 1.3rem;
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
		.work,
		.duties,
		.list,
		.visit {
			grid-template-columns: minmax(0, 1fr);
		}
		.hall {
			min-height: 0;
			aspect-ratio: 5 / 4;
		}
	}
</style>
