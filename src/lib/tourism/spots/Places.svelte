<script>
	/** The ten places. Opening one moves the view beside the list to it. */
	import { tick } from 'svelte';
	import { groups, photo, places } from './data.js';

	let current = $state('tanauan-shoreline');
	let opened = $state({});
	let missing = $state({});
	const views = places.filter((p) => p.view);
	const now = $derived(places.find((p) => p.id === current));

	export async function visit(id) {
		const item = document.getElementById(id);
		if (!item) return;
		item.open = true;
		await tick();
		const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
		item.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
		item.querySelector('summary').focus({ preventScroll: true });
	}
	function toggled(e, id) {
		if (!e.target.open) return;
		current = id;
		opened[id] = true;
	}
	// A photo that is not on the site yet leaves no gap; it appears once the file is added
	function watch(node, src) {
		const fail = () => (missing[src] = true);
		node.addEventListener('error', fail);
		if (node.complete && node.currentSrc && !node.naturalWidth) fail();
		return { destroy: () => node.removeEventListener('error', fail) };
	}
</script>

{#snippet scene(p)}
	{#if p.view}
		<img
			src={photo(p.view.photo)}
			alt={p.name}
			loading="lazy"
			style:object-position="{p.view.x * 100}% {p.view.y * 100}%"
		/>
	{:else}
		<div class="cloud"><p>Photo coming soon</p></div>
	{/if}
{/snippet}

<section class="places" id="places">
	<header>
		<h2>Ten places to land</h2>
		<p>
			Where gentle Pacific tides meet centuries of sacred stone faith, triumphant coastal memorials,
			tree-canopied civic plazas, and the thunderous joy of the Pasaka Festival.
		</p>
	</header>

	<div class="ground">
		<div class="window" aria-hidden="true">
			{#each views as p (p.id)}
				<img
					src={photo(p.view.photo)}
					alt=""
					loading="lazy"
					class:on={current === p.id}
					style:object-position="{p.view.x * 100}% {p.view.y * 100}%"
				/>
			{/each}
			<div class="cloud" class:on={!now.view}><p>Photo coming soon</p></div>
			<strong>{now.name}</strong>
		</div>

		<div class="list">
			{#each groups as g (g)}
				<h3>{g}</h3>
				{#each places.filter((p) => p.group === g) as p (p.id)}
					<details id={p.id} name="place" ontoggle={(e) => toggled(e, p.id)}>
						<summary>
							<span class="name">{p.name}</span>
							<span class="line">{p.line}</span>
						</summary>
						<div class="inside">
							<div class="scene">{@render scene(p)}</div>
							<p class="story">{p.story}</p>
							{#if p.link}<a class="button" href={p.link}>See the Pasaka Festival page</a>{/if}
							<dl>
								<div>
									<dt>Where</dt>
									<dd>{p.where}</dd>
									<dd>{p.there}</dd>
								</div>
								<div>
									<dt>Best time</dt>
									<dd>{p.when}</dd>
								</div>
								<div>
									<dt>Cost</dt>
									<dd>{p.cost}</dd>
								</div>
								<div>
									<dt>What to do</dt>
									<dd>{p.doing}</dd>
								</div>
							</dl>
							<ul>
								{#each p.love as l (l)}<li>{l}</li>{/each}
							</ul>
							<p class="tip"><strong>Local tip</strong> {p.tip}</p>
							{#if opened[p.id] && p.gallery.some((g) => !missing[g.src])}
								<div class="gallery">
									{#each p.gallery.filter((g) => !missing[g.src]) as g (g.src)}
										<figure>
											<img use:watch={g.src} src={g.src} alt={g.title} />
											<figcaption>
												{g.caption}{#if g.credit}. Photo by {g.credit}{/if}
											</figcaption>
										</figure>
									{/each}
								</div>
							{/if}
							<a class="button map" href={p.map} target="_blank" rel="noopener noreferrer"
								>Open in Google Maps<span class="sr-only">: {p.name}</span></a
							>
						</div>
					</details>
				{/each}
			{/each}
		</div>
	</div>
</section>

<style>
	.places {
		padding: clamp(5rem, 14vh, 9rem) clamp(1.25rem, 4vw, 5rem);
		background: #d5e6ee;
		color: #0b3346;
	}
	h2,
	.name,
	.window strong {
		font-family: var(--rooftop);
		font-weight: 800;
		line-height: 0.9;
		letter-spacing: -0.01em;
		text-wrap: balance;
	}
	h2 {
		font-size: clamp(4rem, 11vw, 12rem);
	}
	header p {
		max-width: 38rem;
		margin-top: 1.5rem;
		font-size: 1.2rem;
		line-height: 1.6;
	}
	.ground {
		margin-top: 3rem;
	}
	h3 {
		margin-top: 3rem;
		padding-bottom: 0.75rem;
		border-bottom: 3px solid #0b3346;
		font-size: 1.15rem;
		font-weight: 700;
	}
	details {
		border-bottom: 1px solid rgb(11 51 70 / 0.35);
		scroll-margin-top: 5.5rem;
	}
	summary {
		position: relative;
		display: block;
		padding: 1.4rem 3.5rem 1.4rem 0;
		cursor: pointer;
		list-style: none;
	}
	summary::-webkit-details-marker {
		display: none;
	}
	/* A landing cross that turns when the place opens */
	summary::before,
	summary::after {
		content: '';
		position: absolute;
		top: 2.5rem;
		right: 0.5rem;
		width: 1.6rem;
		height: 4px;
		background: #b8323a;
		transition: transform 0.35s;
	}
	summary::after {
		transform: rotate(90deg);
	}
	[open] summary::after {
		transform: rotate(0deg);
	}
	.name {
		display: block;
		font-size: clamp(2.3rem, 4.3vw, 4.4rem);
		transition: color 0.2s;
	}
	summary:hover .name,
	[open] .name {
		color: #b8323a;
	}
	summary:focus-visible {
		outline: 3px solid #b8323a;
		outline-offset: 4px;
	}
	.line {
		display: block;
		max-width: 38rem;
		margin-top: 0.6rem;
		line-height: 1.5;
	}
	.inside {
		padding: 0.5rem 0 3rem;
	}
	.story,
	.tip {
		max-width: 42rem;
		line-height: 1.65;
	}
	.story {
		font-size: 1.12rem;
	}
	.scene {
		height: 15rem;
		margin-bottom: 1.5rem;
		overflow: hidden;
	}
	.scene img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
	dl {
		display: grid;
		gap: 1.25rem 2rem;
		margin-top: 2rem;
	}
	dt {
		font-weight: 700;
	}
	dd {
		margin-top: 0.25rem;
		line-height: 1.55;
	}
	ul {
		max-width: 42rem;
		margin-top: 2rem;
		padding-left: 1.1rem;
		list-style: square;
	}
	li {
		margin-top: 0.5rem;
		line-height: 1.55;
	}
	li::marker {
		color: #b8323a;
	}
	.tip {
		margin-top: 2rem;
		padding: 1.25rem 1.5rem;
		background: #ffd23f;
	}
	.tip strong {
		display: block;
	}
	.button {
		display: inline-block;
		margin-top: 1.75rem;
		padding: 0.8rem 1.3rem;
		background: #0b3346;
		color: #fff;
		font-weight: 700;
		transition: background 0.2s;
	}
	.button:hover {
		background: #b8323a;
	}
	.button:focus-visible {
		outline: 3px solid #b8323a;
		outline-offset: 3px;
	}
	.gallery {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 14rem), 1fr));
		gap: 1rem;
		margin-top: 2rem;
	}
	.gallery img {
		width: 100%;
		aspect-ratio: 4 / 3;
		object-fit: cover;
		background: #b9d2de;
	}
	figcaption {
		margin-top: 0.4rem;
		font-size: 0.95rem;
		line-height: 1.4;
	}

	/* No photo yet: nothing but cloud from up here */
	.cloud {
		display: grid;
		place-items: center;
		height: 100%;
		background:
			radial-gradient(closest-side, #fff, transparent) 5% 20% / 70% 60%,
			radial-gradient(closest-side, #fff, transparent) 95% 40% / 80% 70%,
			radial-gradient(closest-side, #fff, transparent) 30% 105% / 90% 70%,
			radial-gradient(closest-side, #f4f9fb, transparent) 80% 0% / 60% 50%,
			#9fc3d4;
		background-repeat: no-repeat;
		font-weight: 700;
	}

	.window {
		display: none;
	}
	@media (min-width: 700px) {
		dl {
			grid-template-columns: 1fr 1fr;
		}
	}
	@media (min-width: 1000px) {
		.ground {
			display: grid;
			grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
			gap: clamp(2.5rem, 5vw, 6rem);
			align-items: start;
		}
		.list > h3:first-child {
			margin-top: 0;
		}
		.inside .scene {
			display: none;
		}
		.window {
			position: sticky;
			top: 6rem;
			display: block;
			height: calc(100svh - 8rem);
			overflow: hidden;
			background: #9fc3d4;
		}
		.window > :is(img, .cloud) {
			position: absolute;
			inset: 0;
			width: 100%;
			height: 100%;
			object-fit: cover;
			opacity: 0;
		}
		.window > .on {
			opacity: 1;
		}
		.window::after {
			content: '';
			position: absolute;
			inset: 50% 0 0;
			background: linear-gradient(transparent, rgb(4 28 41 / 0.85));
		}
		.window strong {
			position: absolute;
			z-index: 1;
			right: 1.75rem;
			bottom: 1.75rem;
			left: 1.75rem;
			color: #fff;
			font-size: clamp(2.2rem, 3.4vw, 3.8rem);
		}
	}
	@media (min-width: 1000px) and (prefers-reduced-motion: no-preference) {
		/* Drop down onto the place */
		.window > :is(img, .cloud) {
			transform: scale(1.35);
			transition:
				opacity 0.6s,
				transform 1.4s cubic-bezier(0.2, 0.8, 0.2, 1);
		}
		.window > .on {
			transform: none;
		}
	}
</style>
