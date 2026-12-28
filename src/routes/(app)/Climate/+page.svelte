<script>
	import Hero from '$lib/municipality/Hero.svelte';
	import NextPage from '$lib/municipality/NextPage.svelte';
	import { grow } from '$lib/municipality/motion.js';

	let { data } = $props();
	let now = $derived(data?.climateData);

	function updatedAt(timeStr) {
		const [hours, minutes] = (timeStr?.split(' ')[1] ?? '').split(':');
		const h = parseInt(hours, 10);
		if (Number.isNaN(h)) return '';
		return `${h % 12 || 12}:${minutes} ${h >= 12 ? 'PM' : 'AM'}`;
	}

	function uvLevel(uv) {
		if (uv <= 2) return 'Low';
		if (uv <= 5) return 'Moderate, use sun protection';
		if (uv <= 7) return 'High, use sun protection';
		return 'Very high, use sun protection';
	}

	const windLevel = (kph) =>
		kph < 10 ? 'Gentle coastal breeze' : kph < 25 ? 'Moderate wind' : 'Strong wind';

	// Climate projections (CLUP 2025–2034, tables 15 and 16)
	const seasons = [
		{ name: 'December to February', temp: [26.4, 27.3, 28.2], rain: [689.5, 710.2, 754.3] },
		{ name: 'March to May', temp: [27.8, 29.0, 30.1], rain: [342.0, 311.6, 277.4] },
		{ name: 'June to August', temp: [28.0, 29.1, 30.2], rain: [568.7, 622.7, 679.6] },
		{ name: 'September to November', temp: [27.7, 28.7, 29.6], rain: [725.5, 779.2, 867.0] }
	];
	const extremes = [
		{ name: 'Days hotter than 35°C', days: ['52', '1,398', '2,495'] },
		{ name: 'Days with more than 150 mm of rain', days: ['1', '10', '15'] },
		{ name: 'Dry days, with less than 2.5 mm of rain', days: ['6,874', '5,199', '5,475'] }
	];

	const months = [
		{ name: 'January', temp: 26.5, rain: 234, humidity: 83 },
		{ name: 'February', temp: 26.8, rain: 178, humidity: 81 },
		{ name: 'March', temp: 27.2, rain: 120, humidity: 80 },
		{ name: 'April', temp: 28.1, rain: 98, humidity: 80 },
		{ name: 'May', temp: 28.6, rain: 112, humidity: 78 },
		{ name: 'June', temp: 28.3, rain: 152, humidity: 78 },
		{ name: 'July', temp: 27.9, rain: 198, humidity: 78 },
		{ name: 'August', temp: 28.0, rain: 190, humidity: 76 },
		{ name: 'September', temp: 27.6, rain: 220, humidity: 77 },
		{ name: 'October', temp: 27.2, rain: 245, humidity: 79 },
		{ name: 'November', temp: 26.9, rain: 280, humidity: 81 },
		{ name: 'December', temp: 26.6, rain: 310, humidity: 83 }
	];
</script>

<svelte:head>
	<title>Climate & Weather | Municipality of Tanauan, Leyte</title>
	<meta
		name="description"
		content="Climate profile, live weather data, temperature averages, rainfall patterns, and humidity statistics for the Municipality of Tanauan, Leyte, Philippines."
	/>
</svelte:head>

<div class="bg-white text-ink">
	<Hero
		title="Climate and weather"
		lead="Warm all year, with no dry season. The sea sets the rhythm for farming, fishing, and life on the coast."
		image="/Tourism/beach/home_footer.jpg"
		position="center 60%"
	>
		{#snippet aside()}
			{#if now}
				<div>
					<p class="text-lg">In Tanauan right now</p>
					<p class="mt-1 flex items-center gap-4">
						<span class="font-serif text-8xl leading-none font-bold md:text-9xl"
							>{Math.round(now.temp_c)}°</span
						>
						<img src={now.condition.icon} alt="" class="h-20 w-20" />
					</p>
					<p class="mt-3 text-xl font-semibold">{now.condition.text}</p>
					{#if now.feelslike_c !== undefined}
						<p class="text-lg">Feels like {Math.round(now.feelslike_c)}°C</p>
					{/if}
				</div>
			{/if}
		{/snippet}
	</Hero>

	<section class="pt-12 pb-24 md:pt-16 md:pb-32">
		<div class="mx-auto max-w-6xl px-6">
			{#if now}
				<dl class="grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-4">
					<div>
						<dt class="text-lg text-ink/75">Humidity</dt>
						<dd class="mt-1 text-4xl font-semibold">{now.humidity}%</dd>
					</div>
					<div>
						<dt class="text-lg text-ink/75">Wind</dt>
						<dd class="mt-1 text-4xl font-semibold">{now.wind_kph} <small>km/h</small></dd>
						<dd class="mt-1 text-ink/75">{windLevel(now.wind_kph)}, from {now.wind_dir}</dd>
					</div>
					<div>
						<dt class="text-lg text-ink/75">UV index</dt>
						<dd class="mt-1 text-4xl font-semibold">{now.uv ?? 0}</dd>
						<dd class="mt-1 text-ink/75">{uvLevel(now.uv ?? 0)}</dd>
					</div>
					<div>
						<dt class="text-lg text-ink/75">Air pressure</dt>
						<dd class="mt-1 text-4xl font-semibold">{now.pressure_mb} <small>hPa</small></dd>
						<dd class="mt-1 text-ink/75">Visibility {now.vis_km ?? 10} km</dd>
					</div>
				</dl>
				<p class="mt-10 text-ink/75">
					{updatedAt(now.last_updated) ? `Updated ${updatedAt(now.last_updated)}. ` : ''}Live
					weather from WeatherAPI.
				</p>
			{:else}
				<p class="max-w-2xl text-lg leading-relaxed">
					Live weather isn't available right now. Reload the page in a few minutes to try again. The
					climate records below don't depend on it.
				</p>
			{/if}
		</div>
	</section>

	<section class="bg-mist py-24 md:py-36">
		<div class="mx-auto max-w-6xl px-6">
			<h2 class="font-serif text-4xl font-bold md:text-6xl">Type II: rain in every season</h2>
			<div class="mt-10 grid gap-8 text-lg leading-relaxed text-ink/80 md:grid-cols-2 md:gap-16">
				<p>
					Under the Coronas Philippine Climate Classification System, Tanauan has a
					<strong class="text-ink">tropical climate (Type II)</strong>: no dry season, and a very
					pronounced maximum rainfall period typically from
					<strong class="text-ink">November to January</strong>. On Leyte's eastern seaboard facing
					the gulf, the town gets regular northeast monsoon winds and maritime breezes.
				</p>
				<p>
					Temperatures range between <strong class="text-ink">24°C and 32°C</strong> year-round with
					high relative humidity. This supports year-round crops, coconut plantations, and coastal aquaculture,
					and calls for proactive disaster preparedness during the typhoon season.
				</p>
			</div>
			<dl class="mt-16 grid gap-10 sm:grid-cols-3">
				{#each [['27.5°C', 'average temperature'], ['2,337 mm', 'rain in a year'], ['79%', 'mean humidity']] as [value, label]}
					<div class="flex flex-col-reverse justify-end">
						<dt class="mt-2 text-lg">{label}</dt>
						<dd class="font-serif text-5xl font-bold text-lagoon">{value}</dd>
					</div>
				{/each}
			</dl>
		</div>
	</section>

	<section class="py-24 md:py-36">
		<div class="mx-auto max-w-6xl px-6">
			<h2 class="font-serif text-4xl font-bold md:text-6xl">The year, month by month</h2>
			<p class="mt-5 text-lg text-ink/80">April is the driest month. December is the wettest.</p>
			<table class="mt-14 w-full text-left text-lg tabular-nums">
				<thead class="text-base text-ink/75">
					<tr>
						<th class="pr-3 pb-3 font-medium">Month</th>
						<th class="pb-3 font-medium">Rainfall (mm)</th>
						<th class="pb-3 text-right font-medium">Temp.</th>
						<th class="pb-3 pl-4 text-right font-medium">Humidity</th>
					</tr>
				</thead>
				<tbody>
					{#each months as month}
						<tr class="border-t border-ink/15">
							<th class="py-3.5 pr-4 font-semibold md:w-44" scope="row">
								<span class="sm:hidden">{month.name.slice(0, 3)}</span>
								<span class="hidden sm:inline">{month.name}</span>
							</th>
							<td class="w-1/2 py-3.5 md:w-[60%]">
								<span class="flex items-center gap-3">
									<span class="flex-1">
										<span
											use:grow
											class="block h-4 rounded-r bg-chart"
											style="width: {(month.rain / 310) * 100}%"
										></span>
									</span>
									<span class="w-10">{month.rain}</span>
								</span>
							</td>
							<td class="py-3.5 text-right">{month.temp.toFixed(1)}°C</td>
							<td class="py-3.5 pl-4 text-right">{month.humidity}%</td>
						</tr>
					{/each}
				</tbody>
			</table>
			<p class="mt-8 text-ink/75">
				Source: PAGASA Agrometeorological and Climatological Records for Region VIII (Eastern
				Visayas). Humidity is from the Tanauan Comprehensive Land Use Plan 2025–2034.
			</p>
		</div>
	</section>

	<section class="bg-deep py-24 text-white md:py-36">
		<div class="mx-auto max-w-6xl px-6">
			<h2 class="font-serif text-4xl font-bold md:text-6xl">A hotter, wetter future</h2>
			<p class="mt-6 max-w-2xl text-lg leading-relaxed">
				Every season is expected to get warmer. Rain is expected to increase except from March to
				May, which should become drier.
			</p>

			{#snippet outlook(caption, first, rows)}
				<div class="mt-14">
					<table class="w-full text-left tabular-nums md:text-lg">
						<caption class="pb-5 text-left text-2xl font-semibold text-gold">{caption}</caption>
						<thead class="text-sm text-white/80 md:text-base">
							<tr>
								<th scope="col" class="pb-3 font-medium">{first}</th>
								<th scope="col" class="pb-3 pl-3 text-right align-bottom font-medium">1971–2000</th>
								<th scope="col" class="pb-3 pl-3 text-right align-bottom font-medium">2020s</th>
								<th scope="col" class="pb-3 pl-3 text-right align-bottom font-medium">2050s</th>
							</tr>
						</thead>
						<tbody>
							{#each rows as row}
								<tr class="border-t border-white/25">
									<th scope="row" class="py-3.5 font-semibold">{row.name}</th>
									{#each row.values as value}
										<td class="py-3.5 pl-3 text-right">{value}</td>
									{/each}
								</tr>
							{/each}
						</tbody>
					</table>
				</div>
			{/snippet}

			{@render outlook(
				'Average temperature',
				'Season',
				seasons.map((s) => ({ name: s.name, values: s.temp.map((t) => `${t.toFixed(1)}°C`) }))
			)}
			{@render outlook(
				'Total rainfall in millimeters',
				'Season',
				seasons.map((s) => ({ name: s.name, values: s.rain.map((r) => r.toFixed(1)) }))
			)}
			{@render outlook(
				'Extreme days in each 30-year period',
				'Kind of day',
				extremes.map((e) => ({ name: e.name, values: e.days }))
			)}

			<dl class="mt-20 grid gap-12 md:grid-cols-2 md:gap-20">
				<div>
					<dt class="text-2xl font-semibold text-gold">Sea level</dt>
					<dd class="mt-3 text-lg leading-relaxed">
						The sea east of Leyte and Samar rose 4.5 to 5 mm a year from 1993 to 2015. If emissions
						stay high, it could be about 20 cm higher by the end of the century.
					</dd>
				</div>
				<div>
					<dt class="text-2xl font-semibold text-gold">Typhoons</dt>
					<dd class="mt-3 text-lg leading-relaxed">
						About as many typhoons are expected to make landfall as before, but slightly more of
						them will be very strong, with winds above 170 km/h.
					</dd>
				</div>
			</dl>
			<p class="mt-16 max-w-3xl leading-relaxed text-white/80">
				Source: climate projections in the Tanauan Comprehensive Land Use Plan 2025–2034. The
				extreme days assume medium emissions; in that table, the 2020s cover 2006–2035 and the 2050s
				cover 2036–2065.
			</p>
		</div>
	</section>

	<NextPage href="/Religion" title="Religion" />
</div>
