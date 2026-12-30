<script>
	import { flip } from 'svelte/animate';
	import { fade } from 'svelte/transition';
	import { prefersReducedMotion } from 'svelte/motion';
	import FrontPage from '$lib/news/FrontPage.svelte';
	import Facebook from '$lib/news/Facebook.svelte';
	import Reader from '$lib/news/Reader.svelte';
	import { readPost } from '$lib/news/posts.js';

	let { data } = $props();

	const STEP = 5;
	const tabs = [
		['', 'All updates'],
		['local news', 'Local news'],
		['abroad news', 'Abroad news'],
		['announcement', 'Announcements']
	];

	let reader = $state();
	let kind = $state('');
	let office = $state('');
	let month = $state('');
	let words = $state('');
	let limit = $state(STEP);

	const posts = $derived(data.posts.map(readPost).sort((a, b) => b.time - a.time));
	const offices = $derived([...new Set(posts.map((p) => p.office).filter(Boolean))].sort());
	const months = $derived([...new Set(posts.map((p) => p.month).filter(Boolean))]);
	const count = (id) => posts.filter((p) => !id || p.kind === id).length;

	const found = $derived.by(() => {
		const need = words.normalize('NFKC').trim().toLowerCase();
		return posts.filter(
			(p) =>
				(!kind || p.kind === kind) &&
				(!office || p.office === office) &&
				(!month || p.month === month) &&
				(!need || `${p.title} ${p.text} ${p.office}`.toLowerCase().includes(need))
		);
	});
	const narrowed = $derived(!!(office || month || words.trim()));
	const quick = $derived(prefersReducedMotion.current ? 0 : 320);

	function clear() {
		office = month = words = '';
		limit = STEP;
	}
</script>

<svelte:head>
	<title>Tanauan News & Updates | Tanauan, Leyte</title>
	<meta
		name="description"
		content="Local news, news from abroad and announcements from the Municipality of Tanauan, Leyte, with the latest posts from its official Facebook page."
	/>
</svelte:head>

<main>
	<FrontPage posts={posts.slice(0, 4)} read={(post) => reader.open(post)} />

	<div class="body">
		<section aria-labelledby="all-title">
			<h2 id="all-title">All posts</h2>

			<div class="tabs" role="group" aria-label="Kind of news">
				{#each tabs as [id, name] (id)}
					<button
						type="button"
						aria-pressed={kind === id}
						onclick={() => {
							kind = id;
							limit = STEP;
						}}>{name} <span>{count(id)}</span></button
					>
				{/each}
			</div>

			<div class="find">
				<label>
					<span>Search</span>
					<input type="search" bind:value={words} placeholder="Try: blood donation" />
				</label>
				<label>
					<span>Office</span>
					<select bind:value={office}>
						<option value="">All offices</option>
						{#each offices as name (name)}<option value={name}>{name}</option>{/each}
					</select>
				</label>
				<label>
					<span>Month</span>
					<select bind:value={month}>
						<option value="">All months</option>
						{#each months as name (name)}<option value={name}>{name}</option>{/each}
					</select>
				</label>
			</div>

			<p class="sr-only" aria-live="polite">{found.length} posts found</p>

			<ul>
				{#each found.slice(0, limit) as post (post.id)}
					<li animate:flip={{ duration: quick }} in:fade={{ duration: quick }}>
						<button type="button" onclick={() => reader.open(post)}>
							<span class="thumb">
								{#if post.photo}<img src={post.photo} alt="" loading="lazy" />{:else}<img
										class="seal"
										src="/loader.webp"
										alt=""
									/>{/if}
							</span>
							<span class="text">
								<span class="meta">{post.label}, {post.date}</span>
								<strong>{post.title}</strong>
								<span class="start">{post.text}</span>
							</span>
						</button>
					</li>
				{:else}
					<li class="empty">
						{#if narrowed}
							<p>No posts match your search.</p>
							<button type="button" onclick={clear}>Clear the search</button>
						{:else if kind === 'abroad news'}
							<p>No abroad news has been posted yet.</p>
							<button type="button" onclick={() => (kind = '')}>See all updates</button>
						{:else}
							<p>No posts here yet. The latest updates are on the Facebook page.</p>
						{/if}
					</li>
				{/each}
			</ul>

			{#if found.length > limit}
				<button type="button" class="more" onclick={() => (limit += STEP)}
					>Show {Math.min(STEP, found.length - limit)} more</button
				>
			{/if}
		</section>

		<div class="side"><Facebook /></div>
	</div>

	<Reader bind:this={reader} />
</main>

<style>
	main {
		color: #181d39;
	}
	.body {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 27rem);
		align-items: start;
		gap: 3rem clamp(2rem, 5vw, 5rem);
		padding: clamp(2.75rem, 5vw, 4.5rem) clamp(1.25rem, 4.5vw, 5rem);
		background: #f3f5f9;
	}
	h2 {
		font-family: 'Saira', 'Inter', sans-serif;
		font-size: clamp(1.7rem, 2.8vw, 2.5rem);
		font-weight: 600;
		line-height: 1.05;
		letter-spacing: -0.025em;
	}
	.tabs {
		display: flex;
		flex-wrap: wrap;
		gap: 0 1.6rem;
		margin-top: 1rem;
		border-bottom: 1px solid #b9c1d6;
	}
	.tabs button {
		position: relative;
		padding: 0.7rem 0;
		font-weight: 600;
	}
	.tabs button::after {
		content: '';
		position: absolute;
		inset: auto 0 -1px;
		height: 3px;
		background: #0674a8;
		transform: scaleX(0);
		transform-origin: left;
		transition: transform 0.35s cubic-bezier(0.2, 0.8, 0.25, 1);
	}
	.tabs button:is(:hover, [aria-pressed='true'])::after {
		transform: none;
	}
	.tabs button[aria-pressed='true'] {
		color: #0674a8;
	}
	.tabs span {
		margin-left: 0.2rem;
		font-weight: 400;
	}
	.find {
		display: grid;
		grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr) minmax(0, 1fr);
		gap: 0.75rem;
		margin-top: 1.1rem;
	}
	.find label span {
		display: block;
		margin-bottom: 0.25rem;
		font-size: 0.875rem;
	}
	.find :is(input, select) {
		width: 100%;
		height: 2.75rem;
		padding: 0 0.8rem;
		border: 1px solid #98a2be;
		border-radius: 0.4rem;
		background-color: #fff;
		color: #181d39;
		font-size: 1rem;
	}
	.find :is(input, select):focus-visible {
		border-color: #0674a8;
		outline: 2px solid #0674a8;
		outline-offset: 0;
	}
	ul {
		margin-top: 1.1rem;
	}
	li {
		border-bottom: 1px solid #cdd4e4;
	}
	li > button {
		display: grid;
		grid-template-columns: 10.5rem minmax(0, 1fr);
		align-items: center;
		gap: 1.35rem;
		width: 100%;
		padding: 1rem 0;
		text-align: left;
	}
	.thumb {
		display: grid;
		overflow: hidden;
		place-items: center;
		aspect-ratio: 3 / 2;
		background: #dfe5f1;
	}
	.thumb img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: 50% 20%;
		transition: transform 0.6s cubic-bezier(0.2, 0.8, 0.25, 1);
	}
	.thumb .seal {
		width: 3.5rem;
		height: auto;
		opacity: 0.55;
	}
	li > button:hover .thumb img {
		transform: scale(1.06);
	}
	.text {
		display: grid;
		gap: 0.25rem;
	}
	.meta {
		font-size: 0.875rem;
	}
	strong {
		font-family: 'Saira', 'Inter', sans-serif;
		font-size: 1.125rem;
		font-weight: 600;
		line-height: 1.25;
		overflow-wrap: anywhere;
		transition: color 0.25s;
	}
	li > button:hover strong {
		color: #0674a8;
	}
	.start {
		display: -webkit-box;
		overflow: hidden;
		-webkit-box-orient: vertical;
		-webkit-line-clamp: 2;
		line-clamp: 2;
		color: #434a6b;
		font-size: 0.9375rem;
		line-height: 1.5;
	}
	.empty {
		padding: 2rem 0;
	}
	.empty button,
	.more {
		display: inline-block;
		width: auto;
		margin-top: 1rem;
		padding: 0.75rem 1.2rem;
		border-radius: 0.4rem;
		background: #181d39;
		color: #fff;
		font-weight: 600;
		transition: background 0.25s;
	}
	:is(.empty button, .more):hover {
		background: #0674a8;
	}
	main :global(:is(button, a):focus-visible) {
		outline: 3px solid #0674a8;
		outline-offset: 2px;
	}
	@media (max-width: 1099px) {
		.body {
			grid-template-columns: minmax(0, 1fr);
		}
	}
	@media (max-width: 599px) {
		.tabs {
			gap: 0 1.1rem;
		}
		.find {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
		.find label:first-child {
			grid-column: 1 / -1;
		}
		li > button {
			grid-template-columns: 6.5rem minmax(0, 1fr);
			align-items: start;
			gap: 1rem;
		}
		.thumb {
			aspect-ratio: 1;
		}
		strong {
			font-size: 1.0625rem;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.tabs button::after,
		.thumb img,
		strong,
		.empty button,
		.more {
			transition: none;
		}
	}
</style>
