<script>
	import Picks from '../Picks.svelte';
	/** One photo for each tourism page. Picking one brings it to the front of the pile. */
	const files = {
		...import.meta.glob('../../tourism/spots/photos/{coast,church}.webp', {
			eager: true,
			query: '?url',
			import: 'default'
		}),
		...import.meta.glob('../../tourism/heritage/photos/{pasaka,plaza}.webp', {
			eager: true,
			query: '?url',
			import: 'default'
		}),
		...import.meta.glob('../../tourism/products/photos/banig.webp', {
			eager: true,
			query: '?url',
			import: 'default'
		})
	};
	const places = [
		['spots', 'Tourist spots', 'spots/photos/coast', '/Tourism/Tourist-Spots'],
		['heritage', 'Heritage', 'heritage/photos/plaza', '/Tourism/Cultural Heritage'],
		['pasaka', 'Pasaka Festival', 'heritage/photos/pasaka', '/Tourism/Pasaka Festival'],
		['products', 'Local products', 'products/photos/banig', '/Tourism/Our Products']
	];
	let chosen = $state('spots');
	const at = $derived(places.findIndex((p) => p[0] === chosen));
</script>

<div class="pile">
	{#each places as [id, , file], i (id)}
		{@const turn = (i - at + places.length) % places.length}
		<img
			src={files[`../../tourism/${file}.webp`]}
			alt=""
			class:top={!turn}
			style:--t={turn}
			style:z-index={9 - turn}
		/>
	{/each}
</div>
<Picks
	options={places.map((p) => [p[0], p[1]])}
	{chosen}
	pick={(id) => (chosen = id)}
	label="What do you want to see?"
/>
<a href={places[at][3]}
	>See {places[at][1] === 'Pasaka Festival'
		? 'the Pasaka Festival'
		: places[at][1].toLowerCase()}</a
>

<style>
	.pile {
		position: relative;
		aspect-ratio: 16 / 10;
		margin: 0 9% 12% 0;
	}
	img {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		border: 6px solid #fff;
		object-fit: cover;
		transform: translate(calc(var(--t) * 2.6%), calc(var(--t) * 2.4%))
			rotate(calc(var(--t) * 1.6deg));
		filter: brightness(calc(1 - var(--t) * 0.2));
		transition:
			transform 0.7s cubic-bezier(0.3, 1.2, 0.4, 1),
			filter 0.5s;
	}
	a {
		display: inline-block;
		margin-top: 1rem;
		font-weight: 600;
		text-decoration: underline;
		text-underline-offset: 0.25em;
	}
	a:focus-visible {
		outline: 3px solid #fff;
		outline-offset: 3px;
	}
	@media (prefers-reduced-motion: reduce) {
		img {
			transition: none;
		}
	}
</style>
