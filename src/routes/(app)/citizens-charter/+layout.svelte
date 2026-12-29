<script>
	import { onMount } from 'svelte';
	import { fly, slide } from 'svelte/transition';
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import Rail from '$lib/charter/Rail.svelte';
	import { facts } from '$lib/charter/facts.js';
	import { groups } from '$lib/charter/finder.js';
	import { time } from '$lib/charter/motion.js';
	import { kinds } from '$lib/charter/nav.js';
	import { search } from '$lib/charter/search.svelte.js';
	import { offices, services } from '$lib/charter/services.js';

	let { children } = $props();

	const HOME = '/citizens-charter';
	const guidePages = {
		services: [
			'Services & Processes',
			"A short formal overview of the services offered by the Municipal Treasurer's Office and the process to avail them."
		],
		forms: ['Forms & Templates', 'Downloadable forms and templates related to municipal services.'],
		feedback: [
			'Feedback & Redress',
			'How to raise concerns, submit complaints, and the expected response timeline.'
		]
	};
	const path = $derived(page.url.pathname.replace(/\/$/, ''));
	const home = $derived(path === HOME);
	const slug = $derived(path.slice(HOME.length + 1));
	const office = $derived(facts[slug]);
	const place = $derived(offices.find((o) => o.slug === slug)?.place);
	const title = $derived(
		home
			? 'What do you need from the municipal hall?'
			: (office?.title ?? guidePages[slug]?.[0] ?? "Citizen's Charter")
	);

	// Typing on any charter page goes to the results without losing the search box
	function typed() {
		if (!home) goto(HOME, { keepFocus: true });
	}
	function choose(id) {
		search.group = search.group === id ? '' : id;
	}

	// The search box types out things people ask for
	const examples = ['birth certificate', 'cedula', 'building permit', 'tax clearance', 'basura'];
	let example = $state(examples[0]);
	onMount(() => {
		if (!time(1)) return;
		let word = 0;
		let letters = examples[0].length;
		let step = -1;
		let timer;
		const type = () => {
			letters += step;
			if (letters === 0) {
				word = (word + 1) % examples.length;
				step = 1;
			}
			example = examples[word].slice(0, letters);
			const full = step === 1 && letters === examples[word].length;
			if (full) step = -1;
			timer = setTimeout(type, full ? 2400 : step === 1 ? 70 : 32);
		};
		timer = setTimeout(type, 2400);
		return () => clearTimeout(timer);
	});
</script>

<svelte:head>
	<title>{home ? "Citizen's Charter" : `${title} | Citizen's Charter`} | Tanauan, Leyte</title>
	<link
		href="https://fonts.googleapis.com/css2?family=Saira:wght@400..700&display=swap"
		rel="stylesheet"
	/>
</svelte:head>

<div class="charter">
	<header class="band">
		<!-- A route with its stops runs behind the title -->
		<svg
			class="route"
			viewBox="0 0 1440 260"
			preserveAspectRatio="xMidYMid slice"
			aria-hidden="true"
		>
			<path
				d="M-20 205C120 205 150 120 300 120S480 215 640 215 820 90 980 90 1180 190 1290 190 1400 110 1470 110"
			/>
			{#each [[300, 120], [640, 215], [980, 90], [1290, 190]] as [x, y] (x)}
				<circle cx={x} cy={y} r="13" />
			{/each}
			<circle class="walker" r="6" />
		</svg>
		<div class="inner">
			<div class="title">
				{#key title}
					<h1 in:fly={{ y: 22, duration: time(420) }}>{title}</h1>
				{/key}
				{#if office}
					<p>{place}</p>
					<p>Head of office: {office.head}, {office.position}</p>
				{:else if guidePages[slug]}
					<p>{guidePages[slug][1]}</p>
				{/if}
			</div>
			<form
				role="search"
				onsubmit={(event) => {
					event.preventDefault();
					document.querySelector('.charter .list li button')?.click();
				}}
			>
				<label for="need">Search {services.length} services of the Citizen's Charter</label>
				<div class="field">
					<svg viewBox="0 0 24 24" aria-hidden="true"
						><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5L21 21" /></svg
					>
					<input
						id="need"
						type="search"
						autocomplete="off"
						placeholder="Try {example}"
						bind:value={search.words}
						oninput={typed}
					/>
				</div>
			</form>
			{#if home}
				<div
					class="groups"
					role="group"
					aria-label="Kinds of service"
					transition:slide={{ duration: time(260) }}
				>
					{#each groups as kind, i (kind.id)}
						<button
							style:--i={i}
							aria-pressed={search.group === kind.id}
							onclick={() => choose(kind.id)}
							><svg viewBox="0 0 24 24" aria-hidden="true"><path d={kinds[kind.id].icon} /></svg
							>{kind.name} <span>{kind.count}</span></button
						>
					{/each}
				</div>
			{/if}
		</div>
	</header>

	<div class="work">
		<Rail />
		{#key path}
			<main in:fly={{ y: 18, duration: time(340) }}>
				{@render children()}
			</main>
		{/key}
	</div>
</div>

<style>
	.charter {
		--side: max(1.1rem, min(3vw, 2.75rem), (100vw - 92rem) / 2);
		min-height: 100vh;
		background: #e6eaf1;
		color: #181d39;
		font-size: 0.906rem;
		line-height: 1.5;
	}
	.band {
		position: relative;
		overflow: hidden;
		padding: 5.6rem var(--side) 1.4rem;
		background: #181d39;
		color: #fff;
	}
	.route {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		fill: #181d39;
		stroke: #333d70;
		/* It starts beside the title, never behind it */
		mask-image: linear-gradient(90deg, #0000 34%, #000 48%);
		stroke-width: 2;
	}
	.route path {
		fill: none;
		stroke-dasharray: 7 9;
		animation: march 1.6s linear infinite;
	}
	.walker {
		fill: #fccb04;
		stroke: none;
		offset-path: path(
			'M-20 205C120 205 150 120 300 120S480 215 640 215 820 90 980 90 1180 190 1290 190 1400 110 1470 110'
		);
		animation: walk 16s linear infinite;
	}
	@keyframes march {
		to {
			stroke-dashoffset: -16;
		}
	}
	@keyframes walk {
		to {
			offset-distance: 100%;
		}
	}
	.inner {
		position: relative;
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(20rem, 30rem);
		align-items: end;
		gap: 1.1rem 2.5rem;
	}
	h1 {
		max-width: 26ch;
		font:
			600 clamp(1.65rem, 2.6vw, 2.35rem) / 1.08 'Saira',
			'Inter',
			sans-serif;
		letter-spacing: -0.015em;
		text-wrap: balance;
	}
	.title p {
		max-width: 65ch;
		margin-top: 0.2rem;
		color: #d3daf0;
	}
	h1 + p {
		margin-top: 0.45rem;
	}
	label {
		font-size: 0.844rem;
	}
	.field {
		position: relative;
		margin-top: 0.3rem;
	}
	.field svg {
		position: absolute;
		top: 50%;
		left: 0.9rem;
		width: 1.35rem;
		fill: none;
		stroke: #181d39;
		stroke-linecap: round;
		stroke-width: 2.2;
		transform: translateY(-50%);
		transition: transform 0.35s cubic-bezier(0.3, 1.8, 0.5, 1);
	}
	.field:focus-within svg {
		transform: translateY(-50%) rotate(-14deg) scale(1.12);
	}
	input {
		width: 100%;
		height: 3rem;
		padding: 0 1rem 0 2.9rem;
		border: 0;
		border-radius: 0.4rem;
		background: #fff;
		color: #181d39;
		font-size: 1rem;
		transition: box-shadow 0.25s;
	}
	input:focus {
		outline: 0;
		box-shadow: 0 0 0 3px #fccb04;
	}
	input::placeholder {
		color: #5b6482;
	}
	.groups {
		display: flex;
		grid-column: 1 / -1;
		flex-wrap: wrap;
		gap: 0.4rem;
	}
	.groups button {
		display: flex;
		height: 2.25rem;
		flex: none;
		align-items: center;
		gap: 0.45rem;
		padding: 0 0.75rem;
		border-radius: 0.35rem;
		background: linear-gradient(#fccb04 0 0) no-repeat 0 100% / 100% 0 #2c3462;
		font-size: 0.844rem;
		font-weight: 600;
		animation: drop 0.45s calc(var(--i) * 45ms) both cubic-bezier(0.2, 0.9, 0.3, 1.1);
		transition:
			background-size 0.28s cubic-bezier(0.3, 0.8, 0.3, 1),
			background-color 0.2s,
			color 0.2s;
	}
	.groups svg {
		width: 1.05rem;
		fill: none;
		stroke: currentColor;
		stroke-linecap: round;
		stroke-linejoin: round;
		stroke-width: 1.9;
		transition: transform 0.35s cubic-bezier(0.3, 1.8, 0.5, 1);
	}
	.groups button:hover {
		background-color: #3d4780;
	}
	.groups button:hover svg {
		transform: rotate(-10deg) scale(1.2);
	}
	.groups span {
		color: #c5cdea;
		font-weight: 400;
	}
	.groups button[aria-pressed='true'] {
		background-size: 100% 100%;
		color: #181d39;
	}
	.groups button[aria-pressed='true'] span {
		color: #181d39;
	}
	.groups button:focus-visible {
		outline: 3px solid #fff;
		outline-offset: 2px;
	}
	@keyframes drop {
		from {
			opacity: 0;
			transform: translateY(-0.7rem);
		}
	}
	.work {
		display: grid;
		grid-template-columns: 13.5rem minmax(0, 1fr);
		align-items: start;
		gap: 1.75rem;
		padding: 1.25rem var(--side) 3.5rem;
	}
	main {
		min-width: 0;
	}
	/* All eight kinds stay on one line on a laptop */
	@media (min-width: 860px) and (max-width: 1499px) {
		.groups span {
			display: none;
		}
		.groups button {
			padding: 0 0.65rem;
			font-size: 0.813rem;
		}
	}
	@media (max-width: 1099px) {
		.work {
			grid-template-columns: minmax(0, 1fr);
			gap: 1rem;
		}
	}
	@media (max-width: 859px) {
		.band {
			padding-top: 5.25rem;
		}
		.inner {
			grid-template-columns: minmax(0, 1fr);
			gap: 0.9rem;
		}
		/* The kinds slide sideways instead of filling the screen */
		.groups {
			flex-wrap: nowrap;
			margin-inline: calc(var(--side) * -1);
			padding: 0.2rem var(--side);
			overflow-x: auto;
			scrollbar-width: none;
		}
		.groups button {
			height: 2.6rem;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.route path,
		.walker,
		.groups button {
			animation: none;
		}
		.walker {
			display: none;
		}
		.charter :global(*) {
			transition: none;
		}
	}
</style>
