<script>
	import Hero from '$lib/municipality/Hero.svelte';
	import NextPage from '$lib/municipality/NextPage.svelte';
	import { drift, grow } from '$lib/municipality/motion.js';

	const terrain = [
		{ label: 'Terrain', value: 'Alluvial flatland and western rolling hills' },
		{ label: 'Seaward exposure', value: 'Direct maritime access to Leyte Gulf' },
		{ label: 'Elevation', value: 'Near sea-level coastline to inland slopes' }
	];

	// Hills, rivers, soils, mangroves, and districts: Tanauan Comprehensive Land Use Plan 2025–2034
	const hills = [
		{ name: 'Arabao', barangay: 'Santo Niño', height: 112 },
		{ name: 'Cancadabay', barangay: 'Cabuynan', height: 103 },
		{ name: 'Olot', barangay: 'Guindag-an', height: 80.53 },
		{ name: 'Adil', barangay: 'Pago', height: 63 },
		{ name: 'Maraguldol', barangay: 'Cabuynan', height: 61.16 },
		{ name: 'Kawayan', barangay: 'Balud', height: 58 },
		{ name: 'Samoyao', barangay: 'Santo Niño', height: 40 },
		{ name: 'Banog', barangay: 'Camire', height: 40 },
		{ name: 'Bukidbukid', barangay: 'Picas', height: 18 },
		{ name: 'Sowalon', barangay: 'Tugop', height: 14.06 }
	];

	const rivers = [
		{ name: 'Binahaan River', desc: 'Runs in the north and meets the sea at San Joaquin, Palo.' },
		{
			name: 'Bukid River',
			desc: 'Crosses the poblacion, passes under Cambatista Bridge, and meets the sea at the southern end of Santo Niño.'
		},
		{ name: 'Solano River', desc: 'Opens to the northern shoreline of Solano.' },
		{ name: 'Calogcog River', desc: 'Has its mouth at Calogcog.' },
		{ name: 'Guinarona River', desc: 'Flows from Dagami and meets the sea at Cabuynan.' }
	];

	const mangroves = [
		{ barangay: 'Cabuynan', species: 8, density: 778 },
		{ barangay: 'Santa Cruz', species: 3, density: 478 }
	];

	const soils = [
		{ name: 'Tacloban clay', pct: 54.4, desc: 'Holds water well but may need drainage' },
		{ name: 'San Manuel fine sandy loam', pct: 21.84, desc: 'Suits many kinds of crops' },
		{ name: 'Obando fine sand', pct: 14.11, desc: 'Drains well, found along the coast' },
		{ name: 'San Manuel silt loam', pct: 5.3, desc: 'Good for crops that like moisture' },
		{ name: 'Pawing fine sandy loam', pct: 3.55, desc: 'Holds a balanced amount of water' },
		{ name: 'Hydrosol', pct: 0.74, desc: 'Water-rich, found in flood-prone areas' }
	];

	// Land area in hectares
	const districts = [
		{
			name: 'District 1',
			barangays: [
				{ name: 'Buntay', area: 18.04 },
				{ name: 'Canramos', area: 51.01 },
				{ name: 'Licod', area: 10.99 },
				{ name: 'San Miguel', area: 33.24 },
				{ name: 'San Roque', area: 42.32 },
				{ name: 'Santo Niño', area: 180.64 }
			]
		},
		{
			name: 'District 2',
			barangays: [
				{ name: 'Atipolo', area: 153.37 },
				{ name: 'Calogcog', area: 78.46 },
				{ name: 'Magay', area: 38.56 },
				{ name: 'Mohon', area: 157.72 },
				{ name: 'Solano', area: 33.97 },
				{ name: 'Santa Cruz', area: 98.91 }
			]
		},
		{
			name: 'District 3',
			barangays: [
				{ name: 'Balud', area: 134.91 },
				{ name: 'Baras', area: 75.96 },
				{ name: 'Cabalagnan', area: 99.02 },
				{ name: 'Camire', area: 132.24 },
				{ name: 'Maribi', area: 109.05 },
				{ name: 'Pago', area: 173.85 }
			]
		},
		{
			name: 'District 4',
			barangays: [
				{ name: 'Cabarasan Guti', area: 143.35 },
				{ name: 'Guindag-an', area: 257.55 },
				{ name: 'Malaguicay', area: 141.64 },
				{ name: 'Pasil', area: 148.04 },
				{ name: 'San Isidro', area: 321.65 },
				{ name: 'Santa Elena', area: 144.82 }
			]
		},
		{
			name: 'District 5',
			barangays: [
				{ name: 'Binongto-an', area: 221.42 },
				{ name: 'Cahumayhumayan', area: 73.68 },
				{ name: 'Catigbian', area: 66.32 },
				{ name: 'Guingauan', area: 123.26 },
				{ name: 'Kiling', area: 94.96 },
				{ name: 'Salvador', area: 72.81 }
			]
		},
		{
			name: 'District 6',
			barangays: [
				{ name: 'Bangon', area: 70.94 },
				{ name: 'Bantagan', area: 109.92 },
				{ name: 'Binolo', area: 117.29 },
				{ name: 'Hilagpad', area: 69.78 },
				{ name: 'Maghulod', area: 85.97 },
				{ name: 'Talolora', area: 160.56 }
			]
		},
		{
			name: 'District 7',
			barangays: [
				{ name: 'Amanluran', area: 152.97 },
				{ name: 'Arado', area: 145.13 },
				{ name: 'Cogon', area: 237.86 },
				{ name: 'Lapay', area: 172.5 },
				{ name: 'Linao', area: 87.38 },
				{ name: 'Tugop', area: 318.67 }
			]
		},
		{
			name: 'District 8',
			barangays: [
				{ name: 'Ada', area: 54.84 },
				{ name: 'Cabonga-an', area: 79.38 },
				{ name: 'Calsadahay', area: 173.25 },
				{ name: 'Canbalisara', area: 77.84 },
				{ name: 'Picas', area: 63.56 },
				{ name: 'San Victor', area: 183.33 }
			]
		},
		{
			name: 'District 9',
			barangays: [
				{ name: 'Bislig', area: 81.93 },
				{ name: 'Cabuynan', area: 268.15 },
				{ name: 'Catmon', area: 325.7 },
				{ name: 'Limbuhan Daku', area: 79.08 },
				{ name: 'Limbuhan Guti', area: 67.92 },
				{ name: 'Sacme', area: 145.3 }
			]
		}
	];
	const districtArea = (district) => district.barangays.reduce((sum, b) => sum + b.area, 0);
	const hectares = (n) =>
		n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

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
			<p class="mt-5 max-w-2xl text-lg leading-relaxed text-ink/80">
				Tanauan is on the eastern coast of Leyte, about 18 kilometers south of Tacloban City. Palo
				is to the north, Tolosa to the south, Dagami and Tabontabon to the west, and San Pedro Bay
				to the east.
			</p>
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
			<h2 class="font-serif text-4xl font-bold md:text-6xl">Ten hills above the plain</h2>
			<p class="mt-5 max-w-xl text-lg leading-relaxed text-ink/80">
				Nearly 98% of Tanauan is level or gently rolling. These hills are the exceptions, tallest
				first.
			</p>
			<ul class="mt-12">
				{#each hills as item}
					<li
						class="grid grid-cols-[1fr_auto] items-baseline gap-x-6 border-t border-ink/20 py-5 md:grid-cols-[20rem_1fr_7rem] md:items-center"
					>
						<div>
							<h3 class="text-xl font-semibold">{item.name}</h3>
							<p class="mt-1 text-ink/75">Barangay {item.barangay}</p>
						</div>
						<div class="order-last col-span-2 mt-3 md:order-none md:col-span-1 md:mt-0">
							<div
								use:grow
								class="h-2 rounded-r bg-chart"
								style="width: {(item.height / 112) * 100}%"
							></div>
						</div>
						<p class="text-right text-xl font-semibold text-lagoon tabular-nums">
							{Math.round(item.height)} m
						</p>
					</li>
				{/each}
			</ul>
		</div>
	</section>

	<section class="bg-deep py-24 text-white md:py-36">
		<div class="mx-auto grid max-w-6xl gap-20 px-6 md:grid-cols-[3fr_2fr]">
			<div>
				<h2 class="font-serif text-4xl font-bold md:text-6xl">Five rivers</h2>
				<dl class="mt-10 space-y-8">
					{#each rivers as river}
						<div>
							<dt class="text-xl font-semibold text-gold">{river.name}</dt>
							<dd class="mt-1 max-w-md text-lg leading-relaxed">{river.desc}</dd>
						</div>
					{/each}
				</dl>
			</div>
			<div>
				<h2 class="font-serif text-4xl font-bold md:text-6xl">Mangroves</h2>
				<p class="mt-10 text-lg leading-relaxed">
					Mangroves soften big waves and storm surge. Only two barangays still have them.
				</p>
				<dl class="mt-8 space-y-8">
					{#each mangroves as stand}
						<div>
							<dt class="text-xl font-semibold text-gold">{stand.barangay}</dt>
							<dd class="mt-1 text-lg leading-relaxed">
								{stand.species} species, about {stand.density} trees per hectare
							</dd>
						</div>
					{/each}
				</dl>
			</div>
		</div>
	</section>

	<section class="py-24 md:py-36">
		<div class="mx-auto max-w-6xl px-6">
			<h2 class="font-serif text-4xl font-bold md:text-6xl">What the soil is like</h2>
			<p class="mt-5 max-w-xl text-lg leading-relaxed text-ink/80">
				More than half of the land is clay. Each bar shows a soil's share of the total area.
			</p>
			<ul class="mt-12">
				{#each soils as item}
					<li
						class="grid grid-cols-[1fr_auto] items-baseline gap-x-6 border-t border-ink/20 py-5 md:grid-cols-[20rem_1fr_7rem] md:items-center"
					>
						<div>
							<h3 class="text-xl font-semibold">{item.name}</h3>
							<p class="mt-1 text-ink/75">{item.desc}</p>
						</div>
						<div class="order-last col-span-2 mt-3 md:order-none md:col-span-1 md:mt-0">
							<div use:grow class="h-2 rounded-r bg-chart" style="width: {item.pct}%"></div>
						</div>
						<p class="text-right text-xl font-semibold text-lagoon tabular-nums">{item.pct}%</p>
					</li>
				{/each}
			</ul>
		</div>
	</section>

	<section class="bg-mist py-24 md:py-36">
		<div class="mx-auto max-w-6xl px-6">
			<h2 class="font-serif text-4xl font-bold md:text-6xl">Nine districts, 54 barangays</h2>
			<p class="mt-5 max-w-xl text-lg leading-relaxed text-ink/80">
				Each district groups six barangays. District 1 is the poblacion, the town center. Areas are
				in hectares.
			</p>
			<div class="mt-14 grid gap-x-14 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
				{#each districts as district}
					<table class="w-full self-start text-left">
						<thead>
							<tr class="align-baseline">
								<th scope="col" class="pb-3 text-2xl font-semibold text-lagoon">{district.name}</th>
								<th scope="col" class="pb-3 text-right font-semibold tabular-nums"
									>{hectares(districtArea(district))} ha</th
								>
							</tr>
						</thead>
						<tbody>
							{#each district.barangays as barangay}
								<tr class="border-t border-ink/20">
									<th scope="row" class="py-2.5 font-normal">{barangay.name}</th>
									<td class="py-2.5 text-right text-ink/80 tabular-nums"
										>{hectares(barangay.area)}</td
									>
								</tr>
							{/each}
						</tbody>
					</table>
				{/each}
			</div>
			<p class="mt-14 max-w-3xl leading-relaxed text-ink/80">
				The barangay areas add up to about 6,761 hectares. That is less than Tanauan's official land
				area because the barangay boundaries still need to be verified. Hill, river, soil, mangrove,
				and district data are from the Tanauan Comprehensive Land Use Plan 2025–2034.
			</p>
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
