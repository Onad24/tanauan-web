<script>
	import { onMount, tick as painted } from 'svelte';
	import { flip } from 'svelte/animate';
	import { fly } from 'svelte/transition';
	import { replaceState } from '$app/navigation';
	import { page } from '$app/state';
	import HowTo from './HowTo.svelte';
	import Slip from './Slip.svelte';
	import { officeOf } from './finder.js';
	import { feed, tear, time } from './motion.js';
	import { kinds } from './nav.js';
	import { openSlips, slips } from './progress.svelte.js';
	import { search } from './search.svelte.js';
	import { services } from './services.js';

	/** `list` is what to choose from. `office` is set on an office's own page. */
	let { list, office = false } = $props();

	const FEW = 10;
	const start = page.url.searchParams.get('service') ?? '';
	const alone = $derived(office && list.length === 1);

	let pickedId = $state(office ? list[0].id : start);
	// On a phone the slip takes the place of the list once a service is chosen
	let opened = $state(Boolean(start));
	let all = $state(false);
	let printer;
	let desk;

	const shown = $derived(all || office ? list : list.slice(0, FEW));
	const picked = $derived(services.find((s) => s.id === pickedId));
	const kept = $derived(office ? [] : services.filter((s) => slips.all[s.id]));

	const share = (service) => {
		const slip = slips.all[service.id];
		return slip
			? (slip.papers.length + slip.stamps.length) / (service.papers.length + service.steps.length)
			: 0;
	};
	async function pick(service) {
		opened = Boolean(service);
		if (service) pickedId = service.id;
		else if (!office) pickedId = '';
		const url = new URL(page.url);
		if (office) url.hash = service ? (service.anchor ?? service.id) : '';
		else if (service) url.searchParams.set('service', service.id);
		else url.searchParams.delete('service');
		replaceState(url, page.state);
		await painted();
		const target = service ? printer : desk;
		if (target.getBoundingClientRect().top < 40 || window.innerWidth < 860)
			target.scrollIntoView({ behavior: time(1) ? 'smooth' : 'auto', block: 'start' });
	}
	// Links such as /citizens-charter/health#sanitary-permit open that slip
	$effect(() => {
		const anchor = decodeURIComponent(page.url.hash.slice(1));
		const linked = office && list.find((s) => s.anchor === anchor || s.id === anchor);
		if (linked) {
			pickedId = linked.id;
			opened = true;
		}
	});
	// A new search brings the list back on a phone
	let last = `${search.words}/${search.group}`;
	$effect(() => {
		const now = `${search.words}/${search.group}`;
		if (now === last) return;
		last = now;
		all = false;
		opened = false;
	});
	onMount(openSlips);
</script>

<div class="desk" class:opened={opened || alone} class:alone bind:this={desk}>
	{#if !alone}
		<section class="list" aria-label="Services">
			{#if kept.length}
				<h2>Your slips</h2>
				<div class="kept">
					{#each kept as service (service.id)}
						<button
							in:fly={{ x: -16, duration: time(250) }}
							aria-pressed={pickedId === service.id}
							onclick={() => pick(service)}
						>
							<svg viewBox="0 0 36 36" aria-hidden="true"
								><circle cx="18" cy="18" r="14" /><circle
									cx="18"
									cy="18"
									r="14"
									pathLength="1"
									style:stroke-dashoffset={1 - share(service)}
								/></svg
							>
							<span>{service.name}</span>
							<small>{share(service) >= 1 ? 'Done' : `${Math.round(share(service) * 100)}%`}</small>
						</button>
					{/each}
				</div>
			{/if}
			<h2 aria-live="polite">
				{list.length === 0
					? 'No service found'
					: `${list.length} ${list.length === 1 ? 'service' : 'services'}`}
			</h2>
			{#if !list.length}
				<p class="none">
					Try a shorter word, or <button
						onclick={() => {
							search.words = '';
							search.group = '';
						}}>show all services</button
					>.
				</p>
			{/if}
			<ul>
				{#each shown as service, i (service.id)}
					{@const kind =
						kinds[service.groups.includes(search.group) ? search.group : service.groups[0]]}
					<li
						animate:flip={{ duration: time(280) }}
						in:fly={{ y: 14, duration: time(260), delay: time(Math.min(i, 12) * 22) }}
					>
						<button
							style:--kind={kind.color}
							aria-pressed={pickedId === service.id}
							onclick={() => pick(service)}
						>
							<span class="tile" aria-hidden="true"
								><svg viewBox="0 0 24 24"><path d={kind.icon} /></svg></span
							>
							<span class="name">
								<strong>{service.name}</strong>
								<span class="line"
									><span
										>{office ? service.time : `${officeOf(service).name}, ${service.time}`}</span
									><span class="fee">{service.fee}</span></span
								>
							</span>
						</button>
					</li>
				{/each}
			</ul>
			{#if !office && list.length > FEW}
				<button class="more" onclick={() => (all = !all)}
					>{all ? 'Show fewer' : `Show all ${list.length}`}</button
				>
			{/if}
		</section>
	{/if}

	<section class="printer" aria-label="Your slip" bind:this={printer}>
		{#if !alone}<button class="back" onclick={() => pick(null)}>Back to the list</button>{/if}
		<div class="slot" aria-hidden="true">
			{#key pickedId}<i class:busy={picked}></i>{/key}
		</div>
		<div class="tray">
			{#key pickedId}
				<div in:feed out:tear>
					{#if picked}<Slip service={picked} />{:else}<HowTo />{/if}
				</div>
			{/key}
		</div>
	</section>
</div>

<style>
	.desk {
		display: grid;
		grid-template-columns: clamp(18rem, 24vw, 24rem) minmax(0, 1fr);
		align-items: start;
		gap: 1.75rem;
		scroll-margin-top: 5rem;
		font-size: 0.875rem;
	}
	.alone {
		grid-template-columns: minmax(0, 1fr);
	}
	.list {
		position: sticky;
		top: 5.25rem;
		max-height: calc(100vh - 6rem);
		overflow-y: auto;
	}
	.list::-webkit-scrollbar {
		width: 4px;
	}
	.list::-webkit-scrollbar-thumb {
		border-radius: 2px;
		background: #b4bed6;
	}
	h2 {
		margin-bottom: 0.4rem;
		font:
			600 1.0625rem/1.2 'Saira',
			sans-serif;
	}
	.kept + h2 {
		margin-top: 1rem;
	}
	li + li {
		border-top: 1px solid #cdd5e4;
	}
	li button {
		display: grid;
		width: 100%;
		grid-template-columns: 2.1rem minmax(0, 1fr);
		align-items: center;
		gap: 0.7rem;
		padding: 0.5rem 0.55rem;
		border-radius: 0.35rem;
		/* Navy sweeps in from the left when chosen */
		background: linear-gradient(#181d39 0 0) no-repeat 0 0 / 0 100%;
		line-height: 1.3;
		text-align: left;
		transition:
			background-size 0.35s cubic-bezier(0.3, 0.8, 0.3, 1),
			background-color 0.2s,
			color 0.2s;
	}
	li button:hover {
		background-color: #f7f8fb;
	}
	li button[aria-pressed='true'] {
		background-size: 100% 100%;
		color: #fff;
	}
	.tile {
		display: grid;
		width: 2.1rem;
		height: 2.1rem;
		place-items: center;
		border-radius: 0.35rem;
		background: color-mix(in srgb, var(--kind) 14%, #fff);
		color: var(--kind);
		transition: transform 0.35s cubic-bezier(0.3, 1.8, 0.5, 1);
	}
	li button:hover .tile {
		transform: rotate(-7deg) scale(1.08);
	}
	.tile svg {
		width: 1.2rem;
		fill: none;
		stroke: currentColor;
		stroke-linecap: round;
		stroke-linejoin: round;
		stroke-width: 1.8;
	}
	.name {
		display: grid;
	}
	strong {
		font-size: 0.906rem;
		font-weight: 600;
	}
	.line {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 0.9rem;
		color: #4c5677;
		font-size: 0.813rem;
	}
	.fee {
		max-width: 58%;
		flex: none;
		color: #181d39;
		font-weight: 600;
		text-align: right;
	}
	li [aria-pressed='true'] :is(.line, .fee) {
		color: #d3daf0;
	}
	.more,
	.back,
	.none button {
		font-weight: 600;
		text-decoration: underline;
		text-underline-offset: 0.25em;
	}
	.more,
	.back {
		min-height: 2.5rem;
	}
	.kept {
		display: grid;
		gap: 0.3rem;
	}
	.kept button {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		padding: 0.35rem 0.6rem;
		border-radius: 0.35rem;
		background: #fff;
		font-weight: 600;
		text-align: left;
		transition: box-shadow 0.2s;
	}
	.kept button:hover,
	.kept button[aria-pressed='true'] {
		box-shadow: inset 0 0 0 2px #181d39;
	}
	.kept svg {
		width: 1.6rem;
		flex: none;
		transform: rotate(-90deg);
	}
	circle {
		fill: none;
		stroke: #dbe1ec;
		stroke-width: 6;
	}
	circle + circle {
		stroke: #0674a8;
		stroke-dasharray: 1;
		transition: stroke-dashoffset 0.5s ease-out;
	}
	.kept small {
		margin-left: auto;
		font-size: 0.813rem;
		font-weight: 400;
	}

	.printer {
		scroll-margin-top: 5rem;
	}
	.back {
		display: none;
	}
	/* The slip comes out from under this bar */
	.slot {
		position: relative;
		z-index: 3;
		display: flex;
		height: 1.1rem;
		align-items: center;
		justify-content: flex-end;
		padding: 0 0.6rem;
		border-radius: 0.35rem;
		background: #181d39;
	}
	.slot i {
		width: 1.4rem;
		height: 0.25rem;
		border-radius: 1rem;
		background: #6b77b3;
	}
	.slot .busy {
		background: #fccb04;
		animation: blink 0.18s 4;
	}
	@keyframes blink {
		50% {
			opacity: 0.15;
		}
	}
	.tray {
		position: relative;
		margin: -0.4rem 0.6rem 0;
	}
	button:focus-visible {
		outline: 3px solid #0674a8;
		outline-offset: -3px;
	}
	@media (max-width: 859px) {
		.desk {
			grid-template-columns: minmax(0, 1fr);
		}
		.list {
			position: static;
			max-height: none;
		}
		/* One thing at a time: the list, or the slip */
		.desk:not(.opened) .printer,
		.opened .list {
			display: none;
		}
		/* Nothing is open yet while the list shows */
		li button[aria-pressed='true'] {
			background-size: 0 100%;
			color: inherit;
		}
		li [aria-pressed='true'] .line {
			color: #4c5677;
		}
		li [aria-pressed='true'] .fee {
			color: #181d39;
		}
		.back {
			display: block;
		}
		.tray {
			margin-inline: 0.3rem;
		}
		.printer {
			scroll-margin-top: 8.5rem;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.desk :global(*) {
			animation: none;
			transition: none;
		}
	}
</style>
