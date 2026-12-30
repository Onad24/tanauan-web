<script>
	/** The newest posts: choose a headline and its picture slides over the last one. */
	let { posts, read } = $props();

	let at = $state(0);
	let before = $state(-1);
	const post = $derived(posts[at] ?? posts[0]);

	function choose(i) {
		if (i === at) return;
		before = at;
		at = i;
	}
</script>

<section class="front">
	<div class="words">
		<h1>Tanauan News & Updates</h1>
		<p>
			Stay informed with the latest official press releases, municipal briefings, and announcements
			from the Local Government Unit of Tanauan, Leyte.
		</p>
		{#if posts.length}
			<ul>
				{#each posts as p, i (p.id)}
					<li>
						<button type="button" aria-pressed={i === at} onclick={() => choose(i)}>
							<span class="when">{p.date}</span>
							<span class="head">{p.title}</span>
						</button>
					</li>
				{/each}
			</ul>
		{/if}
		<a class="jump" href="#facebook">See the latest from Facebook</a>
	</div>

	{#if post}
		<div class="paper">
			<div class="photos">
				{#each posts as p, i (p.id)}
					{#if p.photo}
						<img
							class:on={i === at}
							class:under={i === before}
							src={p.photo}
							alt={i === at ? p.title : ''}
							aria-hidden={i !== at}
							loading={i === 0 ? 'eager' : 'lazy'}
						/>
					{:else}
						<div class="none" class:on={i === at} class:under={i === before}>
							<img src="/loader.webp" alt="" />
						</div>
					{/if}
				{/each}
			</div>
			<div class="below">
				<div>
					<h2>{post.label}</h2>
					<p>
						{post.office
							? `From the ${post.office.replace(/^the /i, '')}`
							: 'From the municipal government'}
					</p>
				</div>
				<button type="button" class="open" onclick={() => read(post)}>Read this</button>
			</div>
		</div>
	{/if}
</section>

<style>
	.front {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
		align-items: center;
		gap: 2.5rem clamp(2rem, 5vw, 5.5rem);
		padding: 7rem clamp(1.25rem, 4.5vw, 5rem) clamp(2.5rem, 5vw, 4rem);
		background: #181d39;
		color: #fff;
	}
	h1,
	h2 {
		font-family: 'Saira', 'Inter', sans-serif;
	}
	h1 {
		font-size: clamp(2.1rem, 3.6vw, 3.5rem);
		font-weight: 600;
		line-height: 1.02;
		letter-spacing: -0.025em;
		text-wrap: balance;
	}
	.words > p {
		max-width: 34rem;
		margin-top: 0.9rem;
		color: #d3daf0;
		line-height: 1.55;
	}
	ul {
		margin-top: 1.5rem;
	}
	li {
		border-top: 1px solid #3b4372;
	}
	li button {
		position: relative;
		display: grid;
		gap: 0.15rem;
		width: 100%;
		padding: 0.75rem 0 0.8rem;
		text-align: left;
		transition: padding 0.35s cubic-bezier(0.2, 0.8, 0.25, 1);
	}
	li button::before {
		content: '';
		position: absolute;
		inset: 0.75rem auto 0.8rem 0;
		width: 4px;
		background: #fccb04;
		transform: scaleY(0);
		transform-origin: top;
		transition: transform 0.35s cubic-bezier(0.2, 0.8, 0.25, 1);
	}
	li button:hover,
	li button[aria-pressed='true'] {
		padding-left: 1.1rem;
	}
	li button[aria-pressed='true']::before {
		transform: none;
	}
	.when {
		color: #b4bfe2;
		font-size: 0.875rem;
	}
	.head {
		display: -webkit-box;
		overflow: hidden;
		-webkit-box-orient: vertical;
		-webkit-line-clamp: 2;
		line-clamp: 2;
		color: #d3daf0;
		font-weight: 600;
		line-height: 1.35;
		transition: color 0.25s;
	}
	li button:is(:hover, [aria-pressed='true']) .head {
		color: #fff;
	}
	.jump {
		display: inline-block;
		margin-top: 1rem;
		font-weight: 600;
		text-decoration: underline;
		text-decoration-color: #8f9ac9;
		text-underline-offset: 0.3em;
	}
	.jump:hover {
		text-decoration-color: #fccb04;
	}
	.paper {
		background: #fff;
		color: #181d39;
	}
	.photos {
		position: relative;
		overflow: hidden;
		aspect-ratio: 16 / 10.5;
		background: #dfe5f1;
	}
	.photos > * {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		clip-path: inset(0 0 0 100%);
	}
	.photos > img {
		object-fit: cover;
		object-position: 50% 20%;
	}
	.photos > .under {
		clip-path: none;
	}
	.photos > .on {
		z-index: 1;
		clip-path: inset(0);
		animation: turn 0.7s cubic-bezier(0.7, 0, 0.2, 1);
	}
	@keyframes turn {
		from {
			clip-path: inset(0 0 0 100%);
		}
	}
	.none {
		display: grid;
		place-items: center;
		background: #dfe5f1;
	}
	.none img {
		width: 7rem;
		opacity: 0.55;
	}
	.below {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		padding: 1rem 1.25rem;
	}
	h2 {
		font-size: 1.1875rem;
		font-weight: 600;
	}
	.below p {
		font-size: 0.9375rem;
	}
	.open {
		flex: none;
		padding: 0.75rem 1.2rem;
		border-radius: 0.4rem;
		background: linear-gradient(#181d39 0 0) no-repeat 0 0 / 0 100% #fccb04;
		font-weight: 600;
		transition:
			background-size 0.35s cubic-bezier(0.2, 0.8, 0.25, 1),
			color 0.25s;
	}
	.open:hover {
		background-size: 100% 100%;
		color: #fff;
	}
	.words,
	.paper {
		animation: up 0.75s cubic-bezier(0.2, 0.8, 0.25, 1) backwards;
	}
	.paper {
		animation-delay: 0.15s;
	}
	@keyframes up {
		from {
			opacity: 0;
			transform: translateY(1.6rem);
		}
	}
	@media (max-width: 899px) {
		.front {
			grid-template-columns: minmax(0, 1fr);
			gap: 0;
			padding-top: 6.5rem;
		}
		/* The picture sits above the headlines, so a tap shows its change */
		.words {
			display: contents;
		}
		.paper {
			order: 1;
			margin-top: 1.5rem;
		}
		ul {
			order: 2;
		}
		.jump {
			order: 3;
			justify-self: start;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.words,
		.paper,
		.photos > .on {
			animation: none;
		}
		li button,
		li button::before,
		.head,
		.open {
			transition: none;
		}
	}
</style>
