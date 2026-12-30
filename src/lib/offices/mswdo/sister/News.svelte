<script>
	import { onMount } from 'svelte';
	import { words } from '$lib/offices/planning/reveal.js';

	/** Posts the office publishes in the admin, with every photo of a post one click away */
	let { department } = $props();

	let posts = $state([]);
	onMount(async () => {
		// The page still works without posts, so a failed request only leaves them out
		const response = await fetch(`/api/posts?department=${encodeURIComponent(department)}`).catch(
			() => null
		);
		const saved = response?.ok ? ((await response.json()).posts ?? []) : [];
		posts = saved.sort((a, b) => new Date(b.date_added ?? 0) - new Date(a.date_added ?? 0));
	});

	const trial = /^(re|test\s*\w*|lorem ipsum)$/i;
	// Some posts are typed with decorative letters that phones and screen readers cannot read
	const plain = (text) => (text ?? '').normalize('NFKC').trim();
	const shown = $derived(
		posts
			.map((post) => ({
				id: post.id,
				title: plain(post.header) || plain(post.sectionLabel),
				text: plain(post.content),
				date: post.date_added,
				link: /^https?:/.test(post.link ?? '') ? post.link : '',
				photos: (post.media ?? []).filter((url) => /\.(webp|jpe?g|png|avif)$/i.test(url)),
				files: (post.media ?? []).filter((url) => /\.pdf$/i.test(url))
			}))
			.filter((post) => (post.title || post.text) && !trial.test(post.title))
			// A text that only repeats the title says nothing new
			.map((post) => (post.text.startsWith(post.title) ? { ...post, text: '' } : post))
			// Posts with photos lead
			.sort((a, b) => !a.photos.length - !b.photos.length)
	);
	let opened = $state({});
	const day = (date) =>
		new Date(date).toLocaleDateString('en-PH', { year: 'numeric', month: 'long', day: 'numeric' });
</script>

{#if shown.length}
	<section class="news">
		<h2 use:words>From the office</h2>
		<div class="list">
			{#each shown as post (post.id)}
				<article class:open={opened[post.id]}>
					{#if post.photos.length}
						<div class="photos">
							{#each opened[post.id] ? post.photos : post.photos.slice(0, 1) as url, i (url)}
								<img src={url} alt="{post.title}, photo {i + 1}" loading="lazy" decoding="async" />
							{/each}
						</div>
					{/if}
					<h3>{post.title}</h3>
					{#if post.date}<p class="date">Posted {day(post.date)}</p>{/if}
					{#if post.text}<p class="text">{post.text}</p>{/if}
					{#if post.link}<a href={post.link} target="_blank" rel="noopener">Read more</a>{/if}
					{#each post.files as url (url)}
						<a href={url} target="_blank" rel="noopener">Open the document</a>
					{/each}
					{#if post.photos.length > 1}
						<button
							aria-expanded={!!opened[post.id]}
							onclick={() => (opened[post.id] = !opened[post.id])}
						>
							{opened[post.id] ? 'Show less' : `See all ${post.photos.length} photos`}
						</button>
					{/if}
				</article>
			{/each}
		</div>
	</section>
{/if}

<style>
	.news {
		padding: clamp(3.5rem, 7vw, 6rem) clamp(1.25rem, 4.5vw, 5rem);
		background: var(--pale);
	}
	h2 {
		font-size: clamp(1.8rem, 3.2vw, 3.1rem);
		font-weight: 600;
		line-height: 1.05;
		letter-spacing: -0.025em;
	}
	.list {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr));
		align-items: start;
		gap: 2.5rem 1.75rem;
		margin-top: 2rem;
	}
	.open {
		grid-column: 1 / -1;
	}
	.photos {
		display: grid;
		gap: 0.5rem;
	}
	.open .photos {
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 15rem), 1fr));
	}
	img {
		width: 100%;
		aspect-ratio: 4 / 3;
		background: var(--rail);
		object-fit: cover;
	}
	h3 {
		margin-top: 0.9rem;
		font-size: 1.1875rem;
		font-weight: 600;
		line-height: 1.3;
	}
	.date {
		color: var(--grey);
		font-size: var(--small);
	}
	.text {
		display: -webkit-box;
		overflow: hidden;
		max-width: 44rem;
		margin-top: 0.5rem;
		-webkit-box-orient: vertical;
		-webkit-line-clamp: 8;
		line-clamp: 8;
		line-height: 1.55;
		white-space: pre-line;
	}
	a,
	button {
		margin-top: 0.4rem;
		padding: 0.35rem 0;
		color: var(--blue);
		font-weight: 600;
		text-decoration: underline;
		text-underline-offset: 0.25em;
		cursor: pointer;
	}
	a:hover,
	button:hover {
		color: var(--ink);
	}
</style>
