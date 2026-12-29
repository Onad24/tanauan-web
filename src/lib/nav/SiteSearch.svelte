<script>
	import { onMount } from 'svelte';
	import { cubicOut } from 'svelte/easing';
	import { prefersReducedMotion } from 'svelte/motion';
	import { fade, fly } from 'svelte/transition';
	import { goto } from '$app/navigation';
	import { pages } from './pages.js';

	let { onclose } = $props();

	let query = $state('');
	let at = $state(0);
	let dialog;
	let results = $state();
	const examples = ['Business permit', 'Birth certificate', 'Cedula'];

	const found = $derived.by(() => {
		const words = query.trim().toLowerCase().split(/\s+/);
		if (!words[0]) return [];
		return pages.filter((page) => {
			const text = `${page.name} ${page.keywords ?? ''}`.toLowerCase();
			return words.every((word) => text.includes(word));
		});
	});
	const place = (href) =>
		href.startsWith('/Departments')
			? 'Office'
			: href.startsWith('/citizens-charter')
				? 'Citizen’s Charter'
				: href.startsWith('/Tourism')
					? 'Tourism'
					: href.startsWith('/News')
						? 'News'
						: '';

	function onkeydown(event) {
		if (!found.length) return;
		if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
			event.preventDefault();
			at = (at + (event.key === 'ArrowDown' ? 1 : -1) + found.length) % found.length;
			results?.children[at]?.scrollIntoView({ block: 'nearest' });
		} else if (event.key === 'Enter') {
			event.preventDefault();
			const { href } = found[at];
			onclose();
			goto(href);
		}
	}

	const time = (ms) => (prefersReducedMotion.current ? 0 : ms);
	onMount(() => dialog.showModal());
</script>

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
<dialog
	bind:this={dialog}
	aria-label="Search pages"
	oncancel={(event) => {
		event.preventDefault();
		onclose();
	}}
	onclick={(event) => event.target === dialog && onclose()}
	transition:fade={{ duration: time(200) }}
>
	<div class="box" transition:fly={{ y: -40, duration: time(380), easing: cubicOut }}>
		<div class="field">
			<svg viewBox="0 0 24 24" aria-hidden="true"
				><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" /></svg
			>
			<!-- svelte-ignore a11y_autofocus -->
			<input
				autofocus
				type="text"
				bind:value={query}
				oninput={() => (at = 0)}
				{onkeydown}
				placeholder="Search services, offices and pages"
				aria-label="Search services, offices and pages"
				autocomplete="off"
				enterkeyhint="search"
			/>
			<button aria-label="Close search" onclick={onclose}
				><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg></button
			>
		</div>
		<div class="under">
			{#if found.length}
				<ul bind:this={results}>
					{#each found as page, i (page.name + page.href)}
						<li>
							<a
								href={page.href}
								class:on={i === at}
								onclick={onclose}
								onpointermove={() => (at = i)}>{page.name}<small>{place(page.href)}</small></a
							>
						</li>
					{/each}
				</ul>
			{:else if query.trim()}
				<p>No page matches “{query}”. Try one word, like “permit”.</p>
			{:else}
				<p>Often searched</p>
				<div class="examples">
					{#each examples as example, i (example)}
						<button
							style:--i={i}
							onclick={() => {
								query = example;
								at = 0;
								dialog.querySelector('input').focus();
							}}>{example}</button
						>
					{/each}
				</div>
			{/if}
			<span class="sr-only" role="status"
				>{query.trim()
					? `${found.length} ${found.length === 1 ? 'page' : 'pages'} found`
					: ''}</span
			>
		</div>
	</div>
</dialog>

<style>
	dialog {
		width: 100%;
		max-width: none;
		height: 100%;
		max-height: none;
		padding: clamp(1rem, 12vh, 7rem) 1rem 1rem;
		border: 0;
		background: rgb(14 18 40 / 0.72);
		color: #181d39;
		font:
			400 1rem/1.4 'Inter',
			sans-serif;
	}
	dialog::backdrop {
		background: none;
	}
	.box {
		overflow: hidden;
		width: min(38rem, 100%);
		margin-inline: auto;
		border-radius: 0.9rem;
		background: #fff;
	}
	.field {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		padding: 0.5rem 0.75rem 0.5rem 1.25rem;
		border-bottom: 3px solid #fccb04;
	}
	svg {
		width: 1.35rem;
		height: 1.35rem;
		flex: none;
		fill: none;
		stroke: currentColor;
		stroke-linecap: round;
		stroke-width: 2;
	}
	input {
		min-width: 0;
		flex: 1;
		padding: 0.75rem 0;
		border: 0;
		background: none;
		font-size: 1.125rem;
		outline: 0;
		box-shadow: none;
	}
	input::placeholder {
		color: #59617f;
	}
	button {
		cursor: pointer;
	}
	.field button {
		display: grid;
		width: 2.75rem;
		height: 2.75rem;
		place-items: center;
		border-radius: 0.5rem;
		transition: background 0.2s;
	}
	.field button:hover {
		background: #eef2f8;
	}
	.under {
		max-height: 55vh;
		padding: 0.6rem;
		overflow-y: auto;
	}
	p {
		padding: 0.6rem 0.75rem;
		color: #4a5270;
	}
	li {
		animation: enter 0.3s ease-out backwards;
	}
	@keyframes enter {
		from {
			opacity: 0;
			transform: translateY(0.5rem);
		}
	}
	a {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 1rem;
		padding: 0.65rem 0.75rem;
		border-radius: 0.5rem;
		font-weight: 500;
	}
	a.on {
		background: #181d39;
		color: #fff;
	}
	small {
		flex: none;
		font-size: 0.8125rem;
		font-weight: 400;
		opacity: 0.75;
	}
	.examples {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		padding: 0 0.75rem 0.75rem;
	}
	.examples button {
		padding: 0.55rem 0.9rem;
		border-radius: 0.5rem;
		background: #e9eef6;
		font-weight: 500;
		transition:
			background 0.2s,
			color 0.2s;
		animation: enter 0.35s calc(var(--i) * 60ms + 120ms) ease-out backwards;
	}
	.examples button:hover {
		background: #181d39;
		color: #fff;
	}
	:is(a, button):focus-visible {
		outline: 2px solid #181d39;
		outline-offset: 2px;
	}
	@media (prefers-reduced-motion: reduce) {
		li,
		.examples button {
			animation: none;
		}
	}
</style>
