<script>
	import { tick } from 'svelte';
	import { afterNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import { currentLang, languages, translations } from '$lib/i18n';
	import { groupOf, officeGroups, sectionOf, sections } from './menu.js';
	import PhoneMenu from './PhoneMenu.svelte';

	/** `over`: the page opens with a photo the bar may sit on. `waiting`: the loading screen is up. */
	let { groups, over = false, waiting = false, onsearch, phoneOpen = $bindable(false) } = $props();

	const path = $derived(decodeURIComponent(page.url.pathname).replace(/(.)\/$/, '$1'));
	const offices = $derived(officeGroups(groups));
	const here = $derived(path === '/' ? 'home' : path === '/Contact' ? 'contact' : sectionOf(path));
	const order = [...sections.map((section) => section.id), 'language'];
	const home = $derived.by(() => {
		const word = (translations[$currentLang] ?? translations.en).home;
		return word[0] + word.slice(1).toLowerCase();
	});

	// The bar steps aside while reading down and returns on the way up
	let y = $state(0);
	let hidden = $state(false);
	let last = 0;
	function onscroll() {
		y = window.scrollY;
		if (Math.abs(y - last) < 6) return;
		hidden = y > last && y > 120 && window.innerWidth >= 1280;
		last = y;
	}

	// One panel serves every menu: it moves and resizes from one to the next
	let open = $state('');
	let shown = $state('municipality'); // stays while the panel closes
	let pinned = false; // opened by a click, so moving the pointer over it does not close it
	let glide = $state(false);
	let box = $state({ x: 0, w: 0, h: 0 });
	let nav;
	let list;
	const triggers = $state({});
	const bodies = $state({});
	let timer;

	function fit() {
		const body = bodies[shown];
		const trigger = triggers[shown]?.getBoundingClientRect();
		if (!body || !trigger?.width) return;
		const w = body.offsetWidth;
		const room = document.documentElement.clientWidth - w - 20;
		const middle = trigger.left + trigger.width / 2 - w / 2;
		box = { x: Math.max(20, Math.min(room, middle)), w, h: body.offsetHeight };
	}
	async function show(id, pin = false) {
		clearTimeout(timer);
		pinned = pin || (pinned && open === id);
		if (open === id) return;
		const first = !open;
		if (first) glide = false;
		shown = id;
		open = id;
		if (id === 'offices') group = groupOf(offices, path);
		await tick();
		fit();
		point(triggers[id]);
		if (first) requestAnimationFrame(() => requestAnimationFrame(() => (glide = true)));
	}
	function close(focus = false) {
		clearTimeout(timer);
		if (!open) return;
		if (focus) triggers[open]?.focus();
		open = '';
		pinned = false;
		glow.on = false;
	}
	const hover = (event) => event.pointerType === 'mouse';
	function enter(event, id) {
		if (!hover(event)) return;
		point(event.currentTarget);
		clearTimeout(timer);
		// A short wait, so crossing the bar on the way to somewhere else opens nothing
		timer = setTimeout(() => (id ? show(id) : close()), open ? 110 : 90);
	}
	function leave(event) {
		if (!hover(event)) return;
		clearTimeout(timer);
		if (pinned) return;
		timer = setTimeout(() => {
			close();
			glow.on = false;
		}, 260);
	}
	const press = (id) => (open === id && pinned ? close() : show(id, true));

	// Pill behind the item under the pointer, and the yellow line under the open page
	let glow = $state({ x: 0, w: 0, on: false });
	let line = $state({ x: 0, w: 0 });
	const point = (item) =>
		item && list?.contains(item) && (glow = { x: item.offsetLeft, w: item.offsetWidth, on: true });
	function underline() {
		const item = triggers[here];
		line = item ? { x: item.offsetLeft, w: item.offsetWidth } : { x: line.x, w: 0 };
	}
	$effect(() => {
		here;
		$currentLang;
		tick().then(underline);
	});
	$effect(() => {
		const watch = new ResizeObserver(() => {
			underline();
			if (open) fit();
		});
		watch.observe(list);
		if (bodies[shown]) watch.observe(bodies[shown]);
		return () => watch.disconnect();
	});

	// Offices: groups on the left, the offices of one group on the right
	let group = $state(0);
	let groupTimer;
	const rows = $state([]);
	const bar = $derived(rows[group] && open === 'offices' ? spot(rows[group]) : null);
	const spot = (row) => ({ top: row.offsetTop, h: row.offsetHeight });
	function pointGroup(event, i) {
		if (!hover(event)) return;
		clearTimeout(groupTimer);
		groupTimer = setTimeout(() => (group = i), 90);
	}
	async function openGroup(i) {
		group = i;
		await tick();
		bodies.offices.querySelector('.office-list:not([hidden]) a')?.focus();
	}

	// Tourism: the photo of the place being pointed at
	const places = sections.find((section) => section.id === 'tourism').links;
	let place = $state(0);
	let near = $state(false); // the photos load once someone reaches for the menu
	$effect(() => {
		place = Math.max(
			0,
			places.findIndex((link) => link.href === path)
		);
	});

	const stops = () =>
		[...(bodies[shown]?.querySelectorAll('a, button') ?? [])].filter((el) => el.offsetParent);
	function onkeydown(event) {
		if (event.key === 'Escape') {
			if (open) close(true);
			return;
		}
		if (!list) return;
		const item = event.target;
		const bar = [...nav.querySelectorAll('.desk [data-top]')];
		const at = bar.indexOf(item);
		if (at >= 0) {
			if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
				event.preventDefault();
				bar[(at + (event.key === 'ArrowRight' ? 1 : -1) + bar.length) % bar.length].focus();
			} else if (item.dataset.top && event.key === 'ArrowDown') {
				event.preventDefault();
				show(item.dataset.top, true).then(() => stops()[0]?.focus());
			} else if (event.key === 'Tab' && !event.shiftKey && open && item === triggers[open]) {
				event.preventDefault();
				stops()[0]?.focus();
			}
			return;
		}
		const inside = stops();
		const i = inside.indexOf(item);
		if (i < 0) return;
		if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
			event.preventDefault();
			inside[(i + (event.key === 'ArrowDown' ? 1 : -1) + inside.length) % inside.length].focus();
		} else if (event.key === 'Tab' && event.shiftKey && i === 0) {
			event.preventDefault();
			close(true);
		} else if (event.key === 'Tab' && !event.shiftKey && i === inside.length - 1) {
			event.preventDefault();
			const next = bar[bar.indexOf(triggers[open]) + 1];
			close();
			next?.focus();
		}
	}
	function onfocusout(event) {
		if (open && event.relatedTarget && !nav.contains(event.relatedTarget)) close();
	}

	afterNavigate(() => {
		close();
		phoneOpen = false;
		hidden = false;
		y = last = window.scrollY;
	});

	const clear = $derived(over && y <= 50 && !open);
</script>

<svelte:window
	{onscroll}
	onresize={() => {
		if (open) fit();
		if (window.innerWidth >= 1280) phoneOpen = false;
	}}
	onpointerdown={(event) => open && !nav.contains(event.target) && close()}
/>

{#snippet arrow()}
	<svg class="arrow" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" /></svg>
{/snippet}

{#snippet row(link, i, extra = undefined)}
	<a
		class="row"
		href={link.href}
		style:--i={i}
		aria-current={link.href === path ? 'page' : undefined}
		onclick={() => close()}
		onpointerenter={extra}
		onfocus={extra}><span>{link.name}</span></a
	>
{/snippet}

<div class="veil" class:on={open} aria-hidden="true"></div>

<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
<nav
	bind:this={nav}
	class="bar"
	class:clear={clear && !phoneOpen}
	class:dark={phoneOpen}
	class:small={y > 50}
	class:away={waiting || (hidden && !open && !phoneOpen)}
	aria-label="Main menu"
	{onkeydown}
	{onfocusout}
	onpointerenter={() => (near = true)}
	onfocusin={() => {
		hidden = false;
		near = true;
	}}
>
	<a class="brand" href="/" onclick={() => (phoneOpen = false)}>
		<img src="/images/tanauan-logo.jpg" alt="" width="56" height="56" />
		<span><small>Municipality of</small> <b>Tanauan, Leyte</b></span>
	</a>

	<!-- svelte-ignore a11y_no_static_element_interactions -->
	<div class="desk" onpointerleave={leave}>
		<div class="list" bind:this={list}>
			<i
				class="glow"
				class:on={glow.on}
				style:width="{glow.w}px"
				style:transform="translateX({glow.x}px)"
			></i>
			<a
				class="top"
				href="/"
				data-top=""
				bind:this={triggers.home}
				aria-current={here === 'home' ? 'page' : undefined}
				onpointerenter={(event) => enter(event)}>{home}</a
			>
			{#each sections as section (section.id)}
				<button
					class="top"
					class:open={open === section.id}
					class:here={here === section.id}
					data-top={section.id}
					bind:this={triggers[section.id]}
					aria-expanded={open === section.id}
					aria-controls="menu-{section.id}"
					onclick={() => press(section.id)}
					onpointerenter={(event) => enter(event, section.id)}
					>{section.name}{@render arrow()}</button
				>
			{/each}
			<a
				class="top"
				href="/Contact"
				data-top=""
				bind:this={triggers.contact}
				aria-current={here === 'contact' ? 'page' : undefined}
				onpointerenter={(event) => enter(event)}>Contact us</a
			>
			<i class="line" style:width="{line.w}px" style:transform="translateX({line.x}px)"></i>
		</div>
		<button
			class="tool"
			class:open={open === 'language'}
			data-top="language"
			bind:this={triggers.language}
			aria-label="Language, now {languages.find((l) => l.code === $currentLang)?.label}"
			aria-expanded={open === 'language'}
			aria-controls="menu-language"
			onclick={() => press('language')}
			onpointerenter={(event) => {
				glow.on = false;
				if (hover(event)) {
					clearTimeout(timer);
					timer = setTimeout(() => show('language'), 90);
				}
			}}>{$currentLang.toUpperCase()}{@render arrow()}</button
		>
		<button
			class="find"
			data-top=""
			onclick={() => {
				close();
				onsearch();
			}}
			onpointerenter={(event) => enter(event)}
		>
			<svg viewBox="0 0 24 24" aria-hidden="true"
				><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" /></svg
			>Search
		</button>

		<div
			class="panel"
			class:open
			class:glide
			style:width="{box.w}px"
			style:height="{box.h}px"
			style:transform="translateX({box.x}px)"
			onpointerenter={(event) => hover(event) && clearTimeout(timer)}
			role="presentation"
		>
			{#each sections as section, at (section.id)}
				<div
					class="body {section.id}"
					class:on={shown === section.id}
					class:before={at < order.indexOf(shown)}
					id="menu-{section.id}"
					bind:this={bodies[section.id]}
				>
					{#if section.columns}
						{#each section.columns as column, c (column.name)}
							<div>
								<p class="head">{column.name}</p>
								{#each column.links as link, i (link.href)}{@render row(link, i + c)}{/each}
							</div>
						{/each}
						<div class="wide">
							{#each section.wide as link, i (link.href)}{@render row(link, i + 4)}{/each}
						</div>
					{:else if section.id === 'offices'}
						<div class="groups">
							{#if bar}
								<i class="slab" style:height="{bar.h}px" style:transform="translateY({bar.top}px)"
								></i>
							{/if}
							{#each offices as item, i (item.name)}
								{#if i === 0 || item.national !== offices[i - 1].national}
									<p class="head">
										{item.national ? 'National government agencies' : 'Local government offices'}
									</p>
								{/if}
								<button
									class="group"
									class:on={group === i}
									bind:this={rows[i]}
									aria-expanded={group === i}
									aria-controls="offices-{i}"
									onpointerenter={(event) => pointGroup(event, i)}
									onpointerleave={() => clearTimeout(groupTimer)}
									onclick={() => openGroup(i)}>{item.name}{@render arrow()}</button
								>
							{/each}
						</div>
						<div class="office-lists">
							{#each offices as item, i (item.name)}
								<div class="office-list" id="offices-{i}" hidden={group !== i}>
									<p class="title">{item.name}</p>
									{#each item.links as link, n (link.href)}{@render row(link, n)}{/each}
								</div>
							{/each}
						</div>
					{:else if section.id === 'tourism'}
						<div>
							{#each section.links as link, i (link.href)}
								{@render row(link, i, () => (place = i))}
							{/each}
						</div>
						<div class="photos" aria-hidden="true">
							{#each section.links as link, i (link.href)}
								<img
									src={near ? link.photo : undefined}
									alt=""
									width="560"
									height="400"
									class:on={place === i}
								/>
							{/each}
							{#key place}<span>{section.links[place].name}</span>{/key}
						</div>
					{:else}
						{#each section.links as link, i (link.href)}{@render row(link, i)}{/each}
					{/if}
				</div>
			{/each}
			<div
				class="body language"
				class:on={shown === 'language'}
				id="menu-language"
				bind:this={bodies.language}
			>
				{#each languages as language, i (language.code)}
					<button
						class="row"
						style:--i={i}
						aria-pressed={$currentLang === language.code}
						onclick={() => {
							$currentLang = language.code;
							close(true);
						}}
						><span>{language.label}</span>
						{#if $currentLang === language.code}
							<svg class="tick" viewBox="0 0 12 12" aria-hidden="true"
								><path d="m2 6.5 3 3 5-6" /></svg
							>
						{/if}</button
					>
				{/each}
				<a class="row last" style:--i={3} href="/Language" onclick={() => close()}
					><span>Waray Phrasebook</span></a
				>
			</div>
		</div>
	</div>

	<div class="phone">
		<button aria-label="Search" onclick={onsearch}>
			<svg viewBox="0 0 24 24" aria-hidden="true"
				><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" /></svg
			>
		</button>
		<button
			class="burger"
			class:cross={phoneOpen}
			aria-label={phoneOpen ? 'Close menu' : 'Open menu'}
			aria-expanded={phoneOpen}
			aria-controls="phone-menu"
			onclick={() => (phoneOpen = !phoneOpen)}><i></i><i></i><i></i></button
		>
	</div>
</nav>

{#if phoneOpen}
	<PhoneMenu {offices} {path} {here} {home} {onsearch} onclose={() => (phoneOpen = false)} />
{/if}

<style>
	.bar {
		--ease: cubic-bezier(0.2, 0.8, 0.25, 1);
		position: fixed;
		z-index: 40;
		top: 0;
		right: 0;
		left: 0;
		display: flex;
		align-items: center;
		justify-content: space-between;
		height: 5.25rem;
		padding-inline: 1.5rem;
		background: #fff;
		color: #181d39;
		font:
			500 0.9375rem/1.3 'Inter',
			sans-serif;
		box-shadow: 0 1px 0 rgb(24 29 57 / 0.1);
		transition:
			height 0.35s var(--ease),
			transform 0.4s var(--ease),
			background 0.3s,
			color 0.3s,
			box-shadow 0.3s;
	}
	/* Pages cannot change the menu's typeface */
	.bar :global(*) {
		font-family: inherit !important;
	}
	.small {
		height: 4.25rem;
	}
	.away {
		transform: translateY(calc(-100% - 6px));
	}
	.clear,
	.dark {
		background: transparent;
		color: #fff;
		box-shadow: none;
	}
	.dark {
		z-index: 52;
	}
	/* Keeps white words readable on a bright photo */
	.bar::before {
		position: absolute;
		z-index: -1;
		inset: 0 0 -2.5rem;
		background: linear-gradient(rgb(14 18 40 / 0.62), rgb(14 18 40 / 0));
		content: '';
		opacity: 0;
		pointer-events: none;
		transition: opacity 0.3s;
	}
	.clear::before {
		opacity: 1;
	}
	button {
		cursor: pointer;
	}
	.bar :is(a, button):focus-visible {
		outline: 2px solid currentColor;
		outline-offset: 2px;
	}
	svg {
		fill: none;
		stroke: currentColor;
		stroke-linecap: round;
		stroke-linejoin: round;
		stroke-width: 1.6;
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}
	.brand img {
		width: 3.4rem;
		height: 3.4rem;
		border-radius: 50%;
		transition:
			width 0.35s var(--ease),
			height 0.35s var(--ease),
			transform 0.7s var(--ease);
	}
	.brand:hover img {
		transform: rotate(-12deg) scale(1.04);
	}
	.small .brand img {
		width: 2.75rem;
		height: 2.75rem;
	}
	.brand span {
		display: grid;
	}
	.brand small {
		font-size: 0.75rem;
		opacity: 0.78;
	}
	.brand b {
		font: 600 1.1875rem/1.15 'Saira';
		font-family: 'Saira', 'Inter', sans-serif !important;
	}

	.desk {
		display: none;
		height: 100%;
		align-items: center;
		gap: 0.4rem;
	}
	.list {
		position: relative;
		display: flex;
		height: 100%;
		align-items: center;
	}
	.top,
	.tool,
	.find {
		position: relative;
		display: inline-flex;
		height: 2.5rem;
		align-items: center;
		gap: 0.35rem;
		padding-inline: 0.8rem;
		border-radius: 0.5rem;
		white-space: nowrap;
	}
	.list .top::before {
		/* The whole height of the bar answers the pointer */
		position: absolute;
		inset: -1.25rem 0;
		content: '';
	}
	.arrow {
		width: 0.75rem;
		height: 0.75rem;
		opacity: 0.6;
		transition: transform 0.35s var(--ease);
	}
	.open > .arrow {
		transform: rotate(180deg);
	}
	.glow {
		position: absolute;
		top: calc(50% - 1.25rem);
		left: 0;
		height: 2.5rem;
		border-radius: 0.5rem;
		background: #e9eef6;
		opacity: 0;
		transition: opacity 0.2s;
	}
	.glow.on {
		opacity: 1;
		transition:
			opacity 0.2s,
			transform 0.35s var(--ease),
			width 0.35s var(--ease);
	}
	.clear .glow {
		background: rgb(255 255 255 / 0.16);
	}
	.line {
		position: absolute;
		bottom: 0;
		left: 0;
		height: 3px;
		background: #fccb04;
		transition:
			transform 0.5s var(--ease),
			width 0.5s var(--ease);
	}
	.tool {
		margin-left: 0.4rem;
		transition: background 0.2s;
	}
	.tool:hover,
	.tool.open {
		background: #e9eef6;
	}
	.clear .tool:hover {
		background: rgb(255 255 255 / 0.16);
	}
	.find {
		border: 1px solid rgb(24 29 57 / 0.25);
		transition:
			background 0.2s,
			color 0.2s,
			border-color 0.2s;
	}
	.find svg {
		width: 1.05rem;
		height: 1.05rem;
		stroke-width: 2.2;
		transition: transform 0.35s var(--ease);
	}
	.find:hover {
		border-color: #181d39;
		background: #181d39;
		color: #fff;
	}
	.find:hover svg {
		transform: scale(1.18) rotate(-10deg);
	}
	.clear .find {
		border-color: rgb(255 255 255 / 0.5);
	}
	.clear .find:hover {
		border-color: #fff;
		background: #fff;
		color: #181d39;
	}

	.veil {
		position: fixed;
		z-index: 39;
		inset: 0;
		background: rgb(14 18 40 / 0.38);
		opacity: 0;
		pointer-events: none;
		transition: opacity 0.3s;
	}
	.veil.on {
		opacity: 1;
	}

	.panel {
		position: absolute;
		top: 100%;
		left: 0;
		overflow: hidden;
		border-radius: 0 0 0.9rem 0.9rem;
		background: #fff;
		color: #181d39;
		clip-path: inset(0 0 100% 0);
		visibility: hidden;
		transition:
			clip-path 0.24s cubic-bezier(0.5, 0, 0.8, 0.4),
			visibility 0s 0.24s;
	}
	.panel.open {
		clip-path: inset(0);
		visibility: visible;
		transition: clip-path 0.42s var(--ease);
	}
	.panel.open.glide {
		transition:
			clip-path 0.42s var(--ease),
			transform 0.42s var(--ease),
			width 0.42s var(--ease),
			height 0.42s var(--ease);
	}
	/* Contents pass each other in the direction the pointer travels */
	.body {
		position: absolute;
		top: 0;
		left: 0;
		padding: 1rem;
		opacity: 0;
		transform: translateX(4rem);
		visibility: hidden;
		transition:
			opacity 0.16s,
			transform 0.42s var(--ease),
			visibility 0s 0.42s;
	}
	.body.before {
		transform: translateX(-4rem);
	}
	.body.on {
		opacity: 1;
		transform: none;
		visibility: inherit;
		transition:
			opacity 0.25s 0.06s,
			transform 0.42s var(--ease);
	}
	.row {
		position: relative;
		display: flex;
		width: 100%;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding: 0.55rem 0.8rem;
		border-radius: 0.45rem;
		text-align: left;
		transition: background 0.18s;
	}
	.open .on .row {
		animation: drop 0.42s calc(var(--i) * 24ms + 40ms) var(--ease) backwards;
	}
	@keyframes drop {
		from {
			opacity: 0;
			transform: translateY(-0.6rem);
		}
	}
	/* A yellow edge grows on the row being pointed at */
	.row::before {
		position: absolute;
		top: 0.55rem;
		bottom: 0.55rem;
		left: 0.15rem;
		width: 3px;
		border-radius: 2px;
		background: #fccb04;
		content: '';
		transform: scaleY(0);
		transition: transform 0.25s var(--ease);
	}
	.row span {
		transition: transform 0.25s var(--ease);
	}
	.row:hover,
	.row:focus-visible {
		background: #eef2f8;
	}
	.row:hover::before,
	.row:focus-visible::before,
	.row[aria-current]::before {
		transform: none;
	}
	.row:hover span,
	.row:focus-visible span {
		transform: translateX(0.2rem);
	}
	.row[aria-current] {
		font-weight: 600;
	}
	.head {
		padding: 0.4rem 0.8rem 0.35rem;
		color: #59617f;
		font-size: 0.8125rem;
	}

	.municipality {
		display: grid;
		width: 42rem;
		grid-template-columns: repeat(3, 1fr);
		column-gap: 0.5rem;
	}
	.wide {
		display: grid;
		grid-column: 1 / -1;
		grid-template-columns: 1fr 2fr;
		column-gap: 0.5rem;
		margin-top: 0.75rem;
		padding-top: 0.75rem;
		border-top: 1px solid #dbe1ec;
	}

	.offices {
		display: grid;
		width: 46rem;
		max-height: calc(100vh - 6rem);
		grid-template-columns: 21rem 1fr;
		padding: 0;
		overflow-y: auto;
	}
	.groups {
		position: relative;
		padding: 0.75rem;
		background: #eef2f8;
	}
	.groups .head:not(:first-of-type) {
		margin-top: 0.6rem;
	}
	.slab {
		position: absolute;
		top: 0;
		right: 0;
		left: 0.75rem;
		border-radius: 0.45rem 0 0 0.45rem;
		background: #fff;
		transition:
			transform 0.35s var(--ease),
			height 0.35s var(--ease);
	}
	.group {
		position: relative;
		display: flex;
		width: 100%;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding: 0.5rem 0.8rem;
		border-radius: 0.45rem;
		text-align: left;
	}
	.group.on {
		font-weight: 600;
	}
	.group .arrow {
		flex: none;
		opacity: 0;
		transform: rotate(-90deg) translateY(-0.4rem);
		transition:
			opacity 0.25s,
			transform 0.35s var(--ease);
	}
	.group.on .arrow {
		opacity: 1;
		transform: rotate(-90deg);
	}
	.office-lists {
		padding: 1rem;
	}
	.title {
		padding: 0.2rem 0.8rem 0.6rem;
		font: 600 1.25rem/1.2 'Saira';
		font-family: 'Saira', 'Inter', sans-serif !important;
	}

	.tourism {
		display: grid;
		width: 42rem;
		grid-template-columns: 14rem 1fr;
		gap: 1rem;
	}
	.photos {
		position: relative;
		overflow: hidden;
		border-radius: 0.6rem;
		background: #181d39;
		color: #fff;
	}
	/* The new photo opens over the old one */
	.photos img {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		clip-path: inset(0 0 0 100%);
		transform: scale(1.12);
		transition:
			clip-path 0s 0.55s,
			transform 0s 0.55s;
	}
	.photos img.on {
		z-index: 1;
		clip-path: inset(0);
		transform: none;
		transition:
			clip-path 0.55s var(--ease),
			transform 0.9s var(--ease);
	}
	.photos::after {
		position: absolute;
		z-index: 2;
		inset: 50% 0 0;
		background: linear-gradient(rgb(14 18 40 / 0), rgb(14 18 40 / 0.75));
		content: '';
	}
	.photos span {
		position: absolute;
		z-index: 3;
		bottom: 0.9rem;
		left: 1.1rem;
		font: 600 1.375rem/1.2 'Saira';
		font-family: 'Saira', 'Inter', sans-serif !important;
		animation: drop 0.4s 0.1s var(--ease) backwards;
	}

	.news {
		width: 15rem;
	}
	.transparency {
		width: 18rem;
	}
	.language {
		width: 14rem;
	}
	.last {
		margin-top: 0.5rem;
	}
	.last::after {
		position: absolute;
		top: -0.25rem;
		right: 0;
		left: 0;
		height: 1px;
		background: #dbe1ec;
		content: '';
	}
	.tick {
		width: 0.9rem;
		height: 0.9rem;
		stroke-width: 2;
	}

	.phone {
		display: flex;
		gap: 0.25rem;
	}
	.phone button {
		position: relative;
		display: grid;
		width: 2.75rem;
		height: 2.75rem;
		place-items: center;
		border-radius: 0.5rem;
	}
	.phone button:active {
		background: rgb(127 140 170 / 0.25);
	}
	.phone svg {
		width: 1.4rem;
		height: 1.4rem;
		stroke-width: 2.1;
	}
	.burger i {
		position: absolute;
		top: calc(50% - 1px);
		width: 1.4rem;
		height: 2px;
		border-radius: 1px;
		background: currentColor;
		transition:
			transform 0.4s var(--ease),
			opacity 0.2s;
	}
	.burger i:first-child {
		transform: translateY(-6px);
	}
	.burger i:last-child {
		width: 0.95rem;
		transform: translate(0.22rem, 6px);
	}
	.cross i:first-child {
		transform: rotate(45deg);
	}
	.cross i:nth-child(2) {
		opacity: 0;
		transform: translateX(0.6rem);
	}
	.cross i:last-child {
		width: 1.4rem;
		transform: rotate(-45deg);
	}

	@media (min-width: 1280px) {
		.desk {
			display: flex;
		}
		.phone {
			display: none;
		}
	}
	@media (max-width: 1279px) {
		.bar,
		.small {
			height: 4.75rem;
			padding-inline: 1rem;
		}
		.brand img,
		.small .brand img {
			width: 3rem;
			height: 3rem;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.bar,
		.bar :global(*) {
			animation: none !important;
			transition-duration: 0s !important;
			transition-delay: 0s !important;
		}
	}
	@media print {
		.bar,
		.veil {
			display: none;
		}
	}
</style>
