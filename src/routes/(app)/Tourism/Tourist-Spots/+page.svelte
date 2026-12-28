<script>
	import { onMount } from 'svelte';
	import Flight from '$lib/tourism/spots/Flight.svelte';
	import Places from '$lib/tourism/spots/Places.svelte';
	import { photo } from '$lib/tourism/spots/data.js';

	let places;

	// Links such as /Tourism/Tourist-Spots#parish-church open that place
	onMount(() => {
		const id = location.hash.slice(1);
		if (id && id !== 'places') places.visit(id);
	});
</script>

<svelte:head>
	<title>Tourist Spots & Destinations | Municipality of Tanauan, Leyte</title>
	<meta
		name="description"
		content="Fly over Tanauan, Leyte, and find ten places to visit, from the Leyte Gulf shoreline and the 1704 parish church to the public plaza, the monuments, and the Pasaka Festival."
	/>
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link
		rel="stylesheet"
		href="https://fonts.googleapis.com/css2?family=Sofia+Sans+Extra+Condensed:wght@800&display=swap"
	/>
</svelte:head>

<main class="spots">
	<Flight onplace={(id) => places.visit(id)} />
	<Places bind:this={places} />

	<section class="bay">
		<h2>Wildlife in San Pedro Bay</h2>
		<dl>
			<div>
				<dt>Whale sharks</dt>
				<dd>They are often spotted near the port of the New Leyte Edible Oil Mill.</dd>
			</div>
			<div>
				<dt>Sea turtles</dt>
				<dd>They are also seen in the bay.</dd>
			</div>
			<div>
				<dt>Seafood</dt>
				<dd>The bay is rich in fish, shrimp, crabs, and oysters.</dd>
			</div>
		</dl>
		<p>Source: Tanauan Comprehensive Land Use Plan 2025–2034.</p>
	</section>

	<section class="office">
		<h2>How Tanauan looks after its tourism</h2>
		<p class="lead">
			A balanced, community-centered approach to sustainable tourism that celebrates natural
			coastlines, protects living history, and nurtures civic progress.
		</p>
		<div class="aims">
			<div>
				<h3>Coastal identity and maritime life</h3>
				<p>
					Tanauan’s seaside setting along the historic Leyte Gulf is a defining hallmark of local
					identity. Coastal initiatives prioritize clean beaches, livelihood protection for
					fisherfolk, and community-managed recreation.
				</p>
			</div>
			<div>
				<h3>Historical integrity and living faith</h3>
				<p>
					Centuries of religious heritage at Our Lady of the Assumption Parish and monuments to
					statesmen like Jaime C. de Veyra provide educational and spiritual depth for travelers
					seeking meaningful cultural journeys.
				</p>
			</div>
			<div>
				<h3>Resilience, memory, and community pride</h3>
				<p>
					The Surge of Hope and welcoming civic landmarks represent a town that rose united. Tourism
					in Tanauan is grounded in hospitality, genuine civic pride, and authentic Waray
					generosity.
				</p>
			</div>
		</div>
		<address>
			<strong>Municipal Tourism Office</strong>
			Ground Floor, Tanauan Municipal Hall, Real Street, Barangay Poblacion, Tanauan, Leyte, Philippines
			6502<br />
			Open Monday to Friday, 8:00 AM to 5:00 PM
		</address>
	</section>

	<a class="next" href="/Tourism/Cultural Heritage">
		<img src={photo('dusk')} alt="" loading="lazy" />
		<span>Next<strong>Cultural heritage</strong></span>
	</a>
</main>

<style>
	.spots {
		--rooftop: 'Sofia Sans Extra Condensed', 'Arial Narrow', Impact, sans-serif;
		overflow-x: clip;
		background: #fff;
		color: #0b3346;
	}
	h2,
	dt,
	.next strong {
		font-family: var(--rooftop);
		font-weight: 800;
		line-height: 0.9;
		letter-spacing: -0.01em;
		text-wrap: balance;
	}
	h2 {
		max-width: 11em;
		font-size: clamp(3.4rem, 8vw, 8.5rem);
	}
	.bay,
	.office {
		padding: clamp(5rem, 14vh, 9rem) clamp(1.25rem, 4vw, 5rem);
	}
	.bay {
		background: #0f6f86;
		color: #fff;
	}
	.bay dl,
	.aims {
		display: grid;
		gap: 2.5rem clamp(2rem, 5vw, 5rem);
		margin-top: 3rem;
	}
	dt {
		font-size: clamp(2.4rem, 3.6vw, 3.8rem);
	}
	dd,
	.aims p {
		max-width: 26rem;
		margin-top: 0.75rem;
		font-size: 1.08rem;
		line-height: 1.6;
	}
	.bay > p {
		margin-top: 3rem;
	}
	.lead {
		max-width: 40rem;
		margin-top: 1.5rem;
		font-size: 1.3rem;
		line-height: 1.55;
	}
	h3 {
		font-size: 1.25rem;
		font-weight: 700;
		line-height: 1.3;
	}
	address {
		max-width: 42rem;
		margin-top: 4rem;
		padding: 1.75rem;
		background: #ffd23f;
		font-style: normal;
		line-height: 1.65;
	}
	address strong {
		display: block;
		font-size: 1.2rem;
	}
	.next {
		position: relative;
		display: flex;
		align-items: flex-end;
		min-height: 80svh;
		padding: 3rem clamp(1.25rem, 4vw, 5rem);
		overflow: hidden;
		color: #fff;
		font-size: 1.2rem;
	}
	.next img {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform 1.6s cubic-bezier(0.2, 0.8, 0.2, 1);
	}
	.next:hover img {
		transform: scale(1.05);
	}
	.next::after {
		content: '';
		position: absolute;
		inset: 30% 0 0;
		background: linear-gradient(transparent, rgb(4 28 41 / 0.88));
	}
	.next span {
		position: relative;
		z-index: 1;
	}
	.next strong {
		display: block;
		font-size: clamp(4.4rem, 13vw, 14rem);
	}
	.next:focus-visible {
		outline: 4px solid #ffd23f;
		outline-offset: -8px;
	}
	@media (min-width: 900px) {
		.bay dl,
		.aims {
			grid-template-columns: repeat(3, 1fr);
		}
	}
</style>
