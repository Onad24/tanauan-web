<script>
	import { onMount } from 'svelte';

	/** Facebook's own box with the newest posts. It loads only when someone scrolls near it. */
	let { page = 'https://www.facebook.com/betterandbrightertanauan' } = $props();

	const HEIGHT = 680;
	let box;
	let width = $state(0);
	let step = $state('waiting'); // waiting, loading, ready or blocked

	const src = $derived(
		width
			? `https://www.facebook.com/plugins/page.php?${new URLSearchParams({
					href: page,
					tabs: 'timeline',
					width: width.toString(),
					height: HEIGHT.toString(),
					small_header: 'true',
					hide_cover: 'true',
					adapt_container_width: 'true'
				})}`
			: ''
	);

	onMount(() => {
		// Facebook draws the box between 180 and 500 pixels wide
		const fit = () => Math.round(Math.max(180, Math.min(500, box.clientWidth)));
		let wait;

		const near = new IntersectionObserver(
			async ([seen]) => {
				if (!seen.isIntersecting) return;
				near.disconnect();
				width = fit();
				step = 'loading';
				try {
					// A browser that blocks Facebook refuses this too, and then the button shows instead
					await fetch(src, { mode: 'no-cors', credentials: 'omit' });
				} catch {
					step = 'blocked';
				}
			},
			{ rootMargin: '300px' }
		);
		near.observe(box);

		const size = new ResizeObserver(() => {
			clearTimeout(wait);
			wait = setTimeout(() => {
				if (width && Math.abs(fit() - width) > 24) width = fit();
			}, 400);
		});
		size.observe(box);

		return () => {
			near.disconnect();
			size.disconnect();
			clearTimeout(wait);
		};
	});
</script>

<aside id="facebook" aria-labelledby="facebook-title">
	<h2 id="facebook-title">Latest from Facebook</h2>
	<p>Posts from Better & Brighter Tanauan, the official page of the municipal government.</p>

	<div class="box" class:short={step === 'blocked'} bind:this={box}>
		{#if step === 'blocked'}
			<p class="blocked">
				Your browser is blocking Facebook, so the posts cannot show here. You can still read them on
				the page itself.
			</p>
		{:else}
			{#if step !== 'ready'}
				<div class="blank" aria-hidden="true">
					<span></span><span></span><span></span><i></i><span></span><span></span>
				</div>
			{/if}
			{#if src}
				<iframe
					class:ready={step === 'ready'}
					{src}
					{width}
					height={HEIGHT}
					title="Latest posts from the Better & Brighter Tanauan Facebook page"
					allow="encrypted-media; picture-in-picture; web-share"
					onload={() => {
						if (step === 'loading') step = 'ready';
					}}
				></iframe>
			{/if}
		{/if}
	</div>
	<a href={page} target="_blank" rel="noopener noreferrer">Open the Facebook page</a>
</aside>

<style>
	aside {
		scroll-margin-top: 6rem;
	}
	h2 {
		font-family: 'Saira', 'Inter', sans-serif;
		font-size: 1.5rem;
		font-weight: 600;
		line-height: 1.15;
		letter-spacing: -0.015em;
	}
	aside > p {
		margin-top: 0.4rem;
		font-size: 0.9375rem;
		line-height: 1.5;
	}
	.box {
		position: relative;
		overflow: hidden;
		max-width: 500px;
		height: 680px;
		margin-top: 1rem;
		border-top: 4px solid #0674a8;
		background: #fff;
	}
	.box.short {
		height: auto;
	}
	.blocked {
		padding: 1.5rem;
		line-height: 1.6;
	}
	iframe {
		position: relative;
		display: block;
		max-width: 100%;
		border: 0;
		opacity: 0;
		transition: opacity 0.5s;
	}
	iframe.ready {
		opacity: 1;
	}
	.blank {
		position: absolute;
		inset: 0;
		display: grid;
		align-content: start;
		gap: 0.8rem;
		padding: 1.5rem;
		animation: wait 1.4s ease-in-out infinite alternate;
	}
	.blank span {
		height: 0.9rem;
		background: #e3e8f2;
	}
	.blank span:nth-of-type(3n) {
		width: 60%;
	}
	.blank i {
		height: 15rem;
		background: #e3e8f2;
	}
	@keyframes wait {
		to {
			opacity: 0.45;
		}
	}
	a {
		display: block;
		max-width: 500px;
		margin-top: 0.75rem;
		padding: 0.8rem 1rem;
		border-radius: 0.4rem;
		background: #181d39;
		color: #fff;
		font-weight: 600;
		text-align: center;
		transition: background 0.25s;
	}
	a:hover {
		background: #0674a8;
	}
	@media (prefers-reduced-motion: reduce) {
		.blank {
			animation: none;
		}
		iframe,
		a {
			transition: none;
		}
	}
</style>
