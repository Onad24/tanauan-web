<script>
	import { onMount, tick } from 'svelte';
	import { cubicInOut, cubicOut } from 'svelte/easing';
	import { prefersReducedMotion } from 'svelte/motion';
	import { currentLang, languages } from '$lib/i18n';
	import { sections } from './menu.js';

	let { offices, path, here, home, onsearch, onclose } = $props();

	// The way in: a section, then an office group
	let trail = $state([]);
	let forward = $state(true);
	let sheet;
	const section = $derived(sections.find((item) => item.id === trail[0]));
	const group = $derived(offices[trail[1]]);
	const title = $derived(group?.name ?? section?.name);

	async function go(next) {
		const left = trail.at(-1);
		forward = next.length > trail.length;
		trail = next;
		await tick();
		// Going back lands on the row you came from
		const at = sheet.querySelector('.level:not([inert])');
		(forward ? at.querySelector('.back') : at.querySelector(`[data-key="${left}"]`))?.focus({
			preventScroll: true
		});
	}
	const back = () => (trail.length ? go(trail.slice(0, -1)) : onclose());

	onMount(() => {
		document.documentElement.style.overflow = 'hidden';
		return () => (document.documentElement.style.overflow = '');
	});

	// The sheet opens out of the menu button
	const spread = () => ({
		duration: prefersReducedMotion.current ? 0 : 520,
		easing: cubicInOut,
		css: (t) => `clip-path: circle(${t * 150}% at calc(100% - 2.4rem) 2.6rem)`
	});
	const slide = (node, { side }) => ({
		duration: prefersReducedMotion.current ? 0 : 380,
		easing: cubicOut,
		css: (t, u) => `transform: translateX(${side * u * 100}%); opacity: ${t}`
	});
	const language = $derived(languages.findIndex((item) => item.code === $currentLang));
</script>

<svelte:window onkeydown={(event) => event.key === 'Escape' && back()} />

{#snippet chevron()}
	<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M4.5 2.5 8 6l-3.5 3.5" /></svg>
{/snippet}

{#snippet leaf(link, i)}
	<li style:--i={i}>
		<a
			href={link.href}
			class:pictured={link.photo}
			aria-current={link.href === path ? 'page' : undefined}
			onclick={onclose}
		>
			{#if link.photo}<img src={link.photo} alt="" width="84" height="60" />{/if}{link.name}</a
		>
	</li>
{/snippet}

<div
	class="sheet"
	id="phone-menu"
	role="group"
	aria-label="Menu"
	bind:this={sheet}
	transition:spread
>
	{#key trail.join()}
		<div
			class="level"
			class:root={!trail.length}
			in:slide={{ side: forward ? 1 : -1 }}
			out:slide={{ side: forward ? -1 : 1 }}
		>
			{#if !trail.length}
				<ul class="main">
					<li style:--i={0}>
						<a href="/" aria-current={here === 'home' ? 'page' : undefined} onclick={onclose}
							>{home}</a
						>
					</li>
					{#each sections as item, i (item.id)}
						<li style:--i={i + 1}>
							<button data-key={item.id} class:here={here === item.id} onclick={() => go([item.id])}
								>{item.name}{@render chevron()}</button
							>
						</li>
					{/each}
					<li style:--i={6}>
						<a
							href="/Contact"
							aria-current={here === 'contact' ? 'page' : undefined}
							onclick={onclose}>Contact us</a
						>
					</li>
				</ul>
				<div class="foot">
					<button
						class="find"
						onclick={() => {
							onclose();
							onsearch();
						}}
					>
						<svg viewBox="0 0 24 24" aria-hidden="true"
							><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" /></svg
						>Search services, offices and pages
					</button>
					<a class="survey" href="/Survey" onclick={onclose}>Answer the citizen survey</a>
					<div class="speak" role="group" aria-label="Language">
						<i style:transform="translateX({language * 100}%)"></i>
						{#each languages as item (item.code)}
							<button
								aria-pressed={$currentLang === item.code}
								onclick={() => ($currentLang = item.code)}>{item.label}</button
							>
						{/each}
					</div>
				</div>
			{:else}
				<button class="back" onclick={back}>{@render chevron()}{group ? 'Offices' : 'Menu'}</button>
				<p class="title">{title}</p>
				{#if group}
					<ul>
						{#each group.links as link, i (link.href)}{@render leaf(link, i)}{/each}
					</ul>
				{:else if section.id === 'offices'}
					{#each [false, true] as national (national)}
						<p class="head">
							{national ? 'National government agencies' : 'Local government offices'}
						</p>
						<ul>
							{#each offices as item, i (item.name)}
								{#if item.national === national}
									<li style:--i={i}>
										{#if item.links.length === 1}
											<a
												href={item.links[0].href}
												aria-current={item.links[0].href === path ? 'page' : undefined}
												onclick={onclose}>{item.name}</a
											>
										{:else}
											<button data-key={i} onclick={() => go(['offices', i])}
												>{item.name}{@render chevron()}</button
											>
										{/if}
									</li>
								{/if}
							{/each}
						</ul>
					{/each}
				{:else if section.columns}
					{#each section.columns as column, c (column.name)}
						<p class="head">{column.name}</p>
						<ul>
							{#each column.links as link, i (link.href)}{@render leaf(link, i + c * 4)}{/each}
						</ul>
					{/each}
					<ul class="more">
						{#each section.wide as link, i (link.href)}{@render leaf(link, i + 12)}{/each}
					</ul>
				{:else}
					<ul>
						{#each section.links as link, i (link.href)}{@render leaf(link, i)}{/each}
					</ul>
				{/if}
			{/if}
		</div>
	{/key}
</div>

<style>
	.sheet {
		position: fixed;
		/* Above the floating buttons some pages have */
		z-index: 51;
		inset: 4px 0 0;
		overflow: hidden;
		background: #181d39;
		color: #fff;
		font:
			400 1.0625rem/1.35 'Inter',
			sans-serif;
	}
	.level {
		position: absolute;
		inset: 0;
		padding: 5.5rem 1.25rem 2rem;
		overflow-y: auto;
		overscroll-behavior: contain;
	}
	.root {
		display: flex;
		flex-direction: column;
	}
	button {
		cursor: pointer;
	}
	svg {
		width: 0.95rem;
		height: 0.95rem;
		flex: none;
		fill: none;
		stroke: currentColor;
		stroke-linecap: round;
		stroke-linejoin: round;
		stroke-width: 1.6;
	}
	:is(a, button):focus-visible {
		outline: 2px solid #fccb04;
		outline-offset: -2px;
	}
	li {
		animation: rise 0.5s calc(min(var(--i), 12) * 32ms + 80ms) cubic-bezier(0.2, 0.8, 0.25, 1)
			backwards;
	}
	@keyframes rise {
		from {
			opacity: 0;
			transform: translateY(1.2rem);
		}
	}
	li :is(a, button) {
		position: relative;
		display: flex;
		width: 100%;
		min-height: 3rem;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		padding: 0.6rem 0;
		border-bottom: 1px solid rgb(255 255 255 / 0.14);
		text-align: left;
		transition: padding 0.25s cubic-bezier(0.2, 0.8, 0.25, 1);
	}
	li :is(a, button):active {
		padding-left: 0.75rem;
	}
	/* Marks the page, or the section it is in */
	li :is(a[aria-current], .here) {
		padding-left: 0.9rem;
	}
	li :is(a[aria-current], .here)::before {
		position: absolute;
		top: 0.8rem;
		bottom: 0.8rem;
		left: 0;
		width: 3px;
		border-radius: 2px;
		background: #fccb04;
		content: '';
	}
	.main {
		margin-bottom: 1.5rem;
		font:
			600 1.5rem/1.2 'Saira',
			'Inter',
			sans-serif;
	}
	.main li :is(a, button) {
		min-height: 3.4rem;
	}
	.pictured {
		justify-content: flex-start !important;
	}
	.pictured img {
		width: 5.25rem;
		height: 3.75rem;
		border-radius: 0.4rem;
		object-fit: cover;
	}

	.back {
		display: inline-flex;
		min-height: 2.75rem;
		align-items: center;
		gap: 0.5rem;
		padding-right: 1rem;
		color: #c5cfe6;
	}
	.back svg {
		transform: rotate(180deg);
	}
	.title {
		margin-bottom: 0.75rem;
		font:
			600 1.875rem/1.12 'Saira',
			'Inter',
			sans-serif;
		text-wrap: balance;
	}
	.head {
		padding-top: 1.1rem;
		color: #aebadb;
		font-size: 0.9375rem;
	}
	.more {
		margin-top: 1.5rem;
	}

	.foot {
		display: grid;
		gap: 0.9rem;
		margin-top: auto;
	}
	.find {
		display: flex;
		min-height: 3.1rem;
		align-items: center;
		gap: 0.7rem;
		padding-inline: 1rem;
		border-radius: 0.6rem;
		background: rgb(255 255 255 / 0.12);
		font-size: 1rem;
		text-align: left;
	}
	.find svg {
		width: 1.15rem;
		height: 1.15rem;
		stroke-width: 2.1;
	}
	.survey {
		padding-block: 0.4rem;
		text-decoration: underline;
		text-underline-offset: 0.25em;
	}
	.speak {
		position: relative;
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		border-radius: 0.6rem;
		box-shadow: inset 0 0 0 1px rgb(255 255 255 / 0.3);
		font-size: 0.9375rem;
	}
	.speak i {
		position: absolute;
		inset: 0 auto 0 0;
		width: calc(100% / 3);
		border-radius: 0.6rem;
		background: #fff;
		transition: transform 0.4s cubic-bezier(0.2, 0.8, 0.25, 1);
	}
	.speak button {
		position: relative;
		min-height: 2.75rem;
		transition: color 0.25s;
	}
	.speak [aria-pressed='true'] {
		color: #181d39;
		font-weight: 600;
	}
	@media (min-width: 700px) {
		.level {
			padding-inline: max(2rem, calc(50% - 19rem));
		}
	}
	@media (prefers-reduced-motion: reduce) {
		li {
			animation: none;
		}
		li :is(a, button),
		.speak i,
		.speak button {
			transition: none;
		}
	}
</style>
