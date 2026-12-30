<script>
	/** The office at work, in its own photos. [file, width, height, caption] */
	const files = import.meta.glob('./photos/*', { eager: true, query: '?url', import: 'default' });
	const photos = [
		['cogon-elementary-agri-fair-2026', 681, 680, 'Cogon Elementary School at the 2026 agri fair'],
		[
			'sta-elena-womens-association-produce',
			1024,
			576,
			"Harvest of the Sta. Elena women's association"
		],
		['rabies-vaccination-canine-shot', 907, 680, 'Anti-rabies shots for dogs'],
		[
			'tugop-elementary-gulayan-sa-paaralan',
			907,
			680,
			'School garden harvest of Tugop Elementary School'
		],
		['school-gulayan-recognition-certificate', 510, 680, 'An award for a school garden'],
		['puppy-cat-rabies-table-vaccination', 907, 680, 'Puppies and cats get their shots too'],
		['mao-technical-evaluation-harvest', 804, 602, 'Checking the harvest at the fair'],
		['da-rfo8-hybrid-rice-seeds', 512, 680, 'Hybrid rice seeds from the Department of Agriculture'],
		[
			'san-roque-elementary-gulayan-sa-paaralan',
			899,
			674,
			'San Roque Elementary School at the fair'
		],
		['outstanding-agri-achiever-individual-award', 510, 680, 'An award for an outstanding farmer'],
		['pet-owner-dog-triage', 510, 680, 'Waiting for the vaccine'],
		['grand-assembly-awardees-photo', 907, 680, 'The 2026 awardees and officials'],
		['shih-tzu-rabies-injection', 907, 680, 'A small dog gets its shot'],
		[
			'barangay-delegation-certificate-award',
			510,
			680,
			'A barangay group receives its certificate'
		],
		['keynote-inspirational-address-awarding', 383, 680, 'A message at the awarding']
	];
	let strip;
	const move = (way) =>
		strip.scrollBy({
			left: way * strip.clientWidth * 0.8,
			behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
		});
</script>

<section aria-labelledby="field">
	<header>
		<h2 id="field">The office at work</h2>
		<div>
			<button onclick={() => move(-1)}>Back</button>
			<button onclick={() => move(1)}>More photos</button>
		</div>
	</header>
	<!-- Focusable so the arrow keys can scroll it -->
	<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
	<ul bind:this={strip} tabindex="0" aria-label="Photos of the office at work">
		{#each photos as [name, width, height, caption] (name)}
			<li style:--r={width / height}>
				<figure>
					<picture>
						<source type="image/avif" srcset={files[`./photos/${name}.avif`]} />
						<img src={files[`./photos/${name}.webp`]} alt="" {width} {height} loading="lazy" />
					</picture>
					<figcaption>{caption}</figcaption>
				</figure>
			</li>
		{/each}
	</ul>
</section>

<style>
	section {
		padding-block: 4rem;
		background: var(--pale);
		color: #181d39;
	}
	header,
	ul {
		padding-inline: max(1.25rem, (100vw - 82rem) / 2);
	}
	header {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		margin-bottom: 1.5rem;
	}
	h2 {
		font:
			600 clamp(1.75rem, 3vw, 2.5rem) / 1.1 'Saira',
			sans-serif;
	}
	header div {
		display: flex;
		gap: 0.5rem;
	}
	button {
		padding: 0.55rem 1rem;
		border: 1px solid #181d39;
		border-radius: 0.3rem;
		font-weight: 600;
		cursor: pointer;
		transition:
			background 0.2s,
			color 0.2s;
	}
	button:hover {
		background: #181d39;
		color: #fff;
	}
	button:focus-visible,
	ul:focus-visible {
		outline: 3px solid var(--blue);
		outline-offset: 2px;
	}
	ul {
		--h: clamp(14rem, 36vh, 21rem);
		display: flex;
		gap: 0.9rem;
		overflow-x: auto;
		scrollbar-width: thin;
	}
	li {
		flex: none;
		width: calc(var(--h) * var(--r));
		max-width: 84vw;
	}
	picture {
		display: block;
		height: var(--h);
		overflow: hidden;
	}
	img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform 0.6s cubic-bezier(0.2, 0.8, 0.25, 1);
	}
	li:hover img {
		transform: scale(1.04);
	}
	figcaption {
		padding: 0.6rem 0 0.9rem;
		font-size: 0.9375rem;
	}
	@media (prefers-reduced-motion: reduce) {
		img {
			transition: none;
		}
	}
</style>
