<script>
	import { slide } from 'svelte/transition';
	import { page } from '$app/state';
	import { time } from './motion.js';
	import { guide, officeLinks } from './nav.js';

	const all = [...guide, ...officeLinks];
	const path = $derived(decodeURIComponent(page.url.pathname).replace(/\/$/, ''));
	const here = $derived(all.findIndex((item) => item.href === path));
	const current = $derived(all[here] ?? all[0]);

	let open = $state(false);
	let links = $state([]);
	let bar = $state({ top: 0, height: 0 });
	let glow = $state(null);

	const spot = (link) => ({ top: link.offsetTop, height: link.offsetHeight });
	// The dark bar glides to the page that is open
	$effect(() => {
		const link = links[here];
		if (!link) return;
		bar = spot(link);
		const box = link.closest('nav');
		if (box.scrollHeight > box.clientHeight)
			box.scrollTo({ top: link.offsetTop - box.clientHeight / 2, behavior: 'smooth' });
	});
	$effect(() => {
		if (path) open = false;
	});
</script>

{#snippet icon(d)}
	<svg viewBox="0 0 24 24" aria-hidden="true"><path {d} /></svg>
{/snippet}

<div class="phone">
	<button aria-expanded={open} aria-controls="charter-menu" onclick={() => (open = !open)}>
		{@render icon(current.icon)}
		<span>{current.name}</span>
		<i class:up={open} aria-hidden="true"></i>
	</button>
	{#if open}
		<nav
			id="charter-menu"
			aria-label="Citizen's Charter"
			transition:slide={{ duration: time(260) }}
		>
			{#each all as item, i (item.href)}
				<a
					href={item.href}
					style:--i={i}
					aria-current={i === here ? 'page' : undefined}
					onclick={() => (open = false)}>{@render icon(item.icon)}<span>{item.name}</span></a
				>
			{/each}
		</nav>
	{/if}
</div>

<nav class="rail" aria-label="Citizen's Charter" onpointerleave={() => (glow = null)}>
	{#if glow}
		<b class="glow" style:transform="translateY({glow.top}px)" style:height="{glow.height}px"></b>
	{/if}
	{#if here >= 0}
		<b class="bar" style:transform="translateY({bar.top}px)" style:height="{bar.height}px"></b>
	{/if}
	{#each all as item, i (item.href)}
		{#if i === guide.length}<p>Offices</p>{/if}
		<a
			bind:this={links[i]}
			href={item.href}
			aria-current={i === here ? 'page' : undefined}
			onpointerenter={() => (glow = spot(links[i]))}
		>
			{@render icon(item.icon)}
			<span>{item.name}</span>
			{#if item.count}<small aria-label="{item.count} services">{item.count}</small>{/if}
		</a>
	{/each}
</nav>

<style>
	svg {
		width: 1.05rem;
		flex: none;
		fill: none;
		stroke: currentColor;
		stroke-linecap: round;
		stroke-linejoin: round;
		stroke-width: 1.8;
		transition: transform 0.3s cubic-bezier(0.3, 1.8, 0.5, 1);
	}
	.rail {
		position: sticky;
		top: 5.25rem;
		max-height: calc(100vh - 6rem);
		overflow-y: auto;
		font-size: 0.844rem;
	}
	.rail::-webkit-scrollbar {
		width: 4px;
	}
	.rail::-webkit-scrollbar-thumb {
		border-radius: 2px;
		background: #b4bed6;
	}
	.rail a > span {
		white-space: nowrap;
	}
	.rail a {
		position: relative;
		display: flex;
		height: 1.9rem;
		align-items: center;
		gap: 0.6rem;
		padding: 0 0.65rem;
		color: #333c61;
		font-weight: 500;
		transition: color 0.25s;
	}
	.rail a:hover svg {
		transform: scale(1.18) rotate(-6deg);
	}
	.rail a[aria-current] {
		color: #fff;
		font-weight: 600;
	}
	.rail a[aria-current] svg {
		color: #fccb04;
	}
	small {
		margin-left: auto;
		color: #56607f;
		font-size: 0.75rem;
	}
	[aria-current] small {
		color: #c5cdea;
	}
	.rail p {
		margin: 0.6rem 0.65rem 0.3rem;
		padding-top: 0.6rem;
		border-top: 1px solid #c5cde0;
		font:
			600 0.875rem 'Saira',
			sans-serif;
	}
	.bar,
	.glow {
		position: absolute;
		top: 0;
		right: 0;
		left: 0;
		border-radius: 0.35rem;
	}
	.bar {
		background: #181d39;
		transition:
			transform 0.5s cubic-bezier(0.3, 1.25, 0.4, 1),
			height 0.3s;
	}
	.glow {
		background: #d5dcea;
		transition: transform 0.2s ease-out;
	}
	a:focus-visible,
	button:focus-visible {
		outline: 3px solid #0674a8;
		outline-offset: -3px;
	}

	.phone {
		position: sticky;
		z-index: 20;
		top: 5.1rem;
		display: none;
		font-size: 0.906rem;
	}
	.phone button {
		display: flex;
		width: 100%;
		height: 2.9rem;
		align-items: center;
		gap: 0.7rem;
		padding: 0 1rem;
		border-radius: 0.4rem;
		background: #fff;
		box-shadow: 0 2px 10px rgb(24 29 57 / 0.14);
		font-weight: 600;
	}
	.phone button svg {
		color: #0674a8;
	}
	i {
		width: 0.5rem;
		height: 0.5rem;
		margin: 0 0.2rem 0.2rem auto;
		border: solid;
		border-width: 0 2px 2px 0;
		transform: rotate(45deg);
		transition: transform 0.3s;
	}
	.up {
		transform: translateY(0.25rem) rotate(225deg);
	}
	.phone nav {
		position: absolute;
		right: 0;
		left: 0;
		display: grid;
		max-height: calc(100vh - 10rem);
		grid-template-columns: repeat(auto-fill, minmax(9.5rem, 1fr));
		gap: 0.3rem;
		padding: 0.6rem;
		margin-top: 0.35rem;
		overflow-y: auto;
		border-radius: 0.4rem;
		background: #fff;
		box-shadow: 0 14px 34px rgb(24 29 57 / 0.25);
	}
	.phone a {
		display: flex;
		min-height: 2.75rem;
		align-items: center;
		gap: 0.55rem;
		padding: 0.3rem 0.6rem;
		border-radius: 0.35rem;
		background: #eef1f7;
		font-size: 0.844rem;
		font-weight: 500;
		line-height: 1.2;
		animation: rise 0.35s calc(var(--i) * 16ms) both cubic-bezier(0.2, 0.8, 0.3, 1);
	}
	.phone a[aria-current] {
		background: #181d39;
		color: #fff;
	}
	@keyframes rise {
		from {
			opacity: 0;
			transform: translateY(0.8rem);
		}
	}
	@media (max-width: 1099px) {
		.rail {
			display: none;
		}
		.phone {
			display: block;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.phone a {
			animation: none;
		}
		.bar,
		.glow,
		svg,
		i {
			transition: none;
		}
	}
</style>
