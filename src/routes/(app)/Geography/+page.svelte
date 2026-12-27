<script>
	import Hero from '$lib/municipality/Hero.svelte';
	import NextPage from '$lib/municipality/NextPage.svelte';
	import { drift, grow } from '$lib/municipality/motion.js';

	const terrain = [
		{ label: 'Terrain', value: 'Alluvial flatland and western rolling hills' },
		{ label: 'Seaward exposure', value: 'Direct maritime access to Leyte Gulf' },
		{ label: 'Elevation', value: 'Near sea-level coastline to inland slopes' }
	];

	// Nearest first
	const routes = [
		{ from: 'Palo', time: '10–15 min', mode: 'Tricycle or bus', km: 8 },
		{ from: 'Tolosa', time: '15–20 min', mode: 'Jeepney or van', km: 11 },
		{ from: 'Tacloban City', time: '25–30 min', mode: 'Jeepney or multicab', km: 18 },
		{ from: 'Tacloban Airport', time: '~30 min', mode: 'Van or taxi', km: 22 },
		{ from: 'Ormoc City', time: '2–3 hrs', mode: 'Van or bus', km: 95 }
	];

	const transportModes = [
		{ name: 'Jeepneys and multicabs', desc: 'Frequent inter-town routes via Maharlika Highway' },
		{ name: 'Tricycles', desc: 'Inner-barangay routes and local point-to-point transit' },
		{ name: 'Habal-habal', desc: 'Accessible transit to upland and interior barangays' },
		{ name: 'V-hire (vans)', desc: 'Express point-to-point connections across Leyte' },
		{ name: 'Provincial buses', desc: 'Regional transit linking southern and northern Leyte' }
	];
</script>

<svelte:head>
	<title>Geography | Municipality of Tanauan, Leyte</title>
	<meta
		name="description"
		content="Geographic profile, location, terrain, and transportation information of the Municipality of Tanauan, Leyte, Philippines."
	/>
</svelte:head>

<div class="bg-white text-ink">
	<Hero
		title="Geography"
		lead="Along the shores of Leyte Gulf, Tanauan combines fertile coastal plains, gentle rolling hills, and easy connections along the Maharlika Highway corridor."
		image="/AERIAL DRONE SHOTS/Tanauan Arial View.webp"
		into="mist"
	/>

	<section class="bg-mist pt-16 pb-24 md:pt-24 md:pb-36">
		<div class="mx-auto max-w-6xl px-6">
			<h2 class="font-serif text-4xl font-bold md:text-6xl">The lay of the land</h2>
			<dl class="mt-10 grid gap-8 md:grid-cols-3 md:gap-12">
				{#each terrain as item}
					<div>
						<dt class="text-ink/75">{item.label}</dt>
						<dd class="mt-1 text-xl leading-snug font-semibold">{item.value}</dd>
					</div>
				{/each}
			</dl>
			<a href="/Topographic-Map.webp" target="_blank" class="mt-14 block" title="Open the full map">
				<img
					src="/Topographic-Map.webp"
					alt="Topographic map of Tanauan, Leyte, showing elevation and municipal boundaries"
					width="2560"
					height="1810"
					loading="lazy"
					class="h-auto w-full rounded-lg bg-white shadow-xl"
				/>
				<span class="mt-4 inline-block font-medium text-lagoon underline underline-offset-4"
					>Open the full-size topographic map</span
				>
			</a>
		</div>
	</section>

	<section class="py-24 md:py-36">
		<div class="mx-auto max-w-6xl px-6">
			<h2 class="font-serif text-4xl font-bold md:text-6xl">How far is Tanauan?</h2>
			<p class="mt-5 max-w-xl text-lg leading-relaxed text-ink/80">
				Estimated road distance and travel time from the places most visitors arrive from.
			</p>

			<ul class="mt-14">
				{#each routes as route}
					<li
						class="grid grid-cols-[1fr_auto] items-baseline gap-x-6 border-t border-ink/20 py-6 md:grid-cols-[15rem_1fr_9rem] md:items-center md:py-8"
					>
						<div>
							<h3 class="text-xl font-semibold md:text-2xl">{route.from}</h3>
							<p class="mt-1 text-ink/75">{route.mode}</p>
						</div>
						<div
							class="order-last col-span-2 mt-4 flex items-center gap-3 md:order-none md:col-span-1 md:mt-0"
						>
							<div class="flex-1">
								<div
									use:grow
									class="h-2 rounded-r bg-chart"
									style="width: {(route.km / 95) * 100}%"
								></div>
							</div>
							<span class="w-16 text-right text-ink/80 tabular-nums">~{route.km} km</span>
						</div>
						<p class="text-right text-xl font-semibold text-lagoon md:text-2xl">{route.time}</p>
					</li>
				{/each}
			</ul>
		</div>
	</section>

	<section class="bg-lagoon text-white">
		<div class="relative h-[55vh] min-h-80 overflow-hidden md:h-[75vh]">
			<img
				src="/AERIAL DRONE SHOTS/Transpo-hub.webp"
				alt="The Tanauan Transportation Hub from the air"
				loading="lazy"
				class="photo-drift"
				use:drift
			/>
		</div>
		<div class="mx-auto max-w-6xl px-6 py-20 md:py-28">
			<h2 class="max-w-3xl font-serif text-4xl font-bold md:text-6xl">
				Getting around from the transportation hub
			</h2>
			<dl class="mt-14 grid gap-x-14 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
				{#each transportModes as mode}
					<div>
						<dt class="text-xl font-semibold text-gold">{mode.name}</dt>
						<dd class="mt-2 text-lg leading-relaxed">{mode.desc}</dd>
					</div>
				{/each}
			</dl>
		</div>
	</section>

	<section class="py-24 md:py-36">
		<div class="mx-auto max-w-6xl px-6">
			<h2 class="font-serif text-4xl font-bold md:text-6xl">Explore the map</h2>
			<iframe
				class="mt-12 h-[65vh] min-h-96 w-full rounded-lg border-0 bg-mist"
				src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62808.52511199441!2d124.9703192!3d11.0668825!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x33085a05d5e5666b%3A0xb28df02dfb012397!2sTanauan%2C%20Leyte!5e0!3m2!1sen!2sph!4v1626525845623!5m2!1sen!2sph"
				allowfullscreen=""
				loading="lazy"
				referrerpolicy="no-referrer-when-downgrade"
				title="Interactive map of Tanauan, Leyte"
			></iframe>
		</div>
	</section>

	<NextPage href="/Demographics" title="Demographics" />
</div>
