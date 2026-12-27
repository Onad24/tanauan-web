<script>
	import { onMount } from 'svelte';
	import { gsap } from 'gsap';
	import { ScrollTrigger } from 'gsap/ScrollTrigger';

	gsap.registerPlugin(ScrollTrigger);

	const ENDPOINT =
		'https://api.open-meteo.com/v1/forecast?latitude=11.1114&longitude=125.0175&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m&hourly=temperature_2m,weather_code,precipitation_probability&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset&timezone=Asia%2FManila&forecast_days=7';

	let weather = $state(null);
	let failed = $state(false);
	let unit = $state('C');
	let view = $state('hours');
	let clock = $state(manilaNow());

	/** Date and minutes past midnight in Tanauan, wherever the visitor is. */
	function manilaNow() {
		const parts = Object.fromEntries(
			new Intl.DateTimeFormat('en-CA', {
				timeZone: 'Asia/Manila',
				year: 'numeric',
				month: '2-digit',
				day: '2-digit',
				hour: '2-digit',
				minute: '2-digit',
				hourCycle: 'h23'
			})
				.formatToParts(new Date())
				.map(({ type, value }) => [type, value])
		);
		return {
			date: `${parts.year}-${parts.month}-${parts.day}`,
			hour: parts.hour,
			minutes: +parts.hour * 60 + +parts.minute
		};
	}

	const minutesOf = (stamp) => +stamp.slice(11, 13) * 60 + +stamp.slice(14, 16);
	const hourLabel = (hour) => `${hour % 12 || 12} ${hour < 12 ? 'AM' : 'PM'}`;
	const timeLabel = (minutes) =>
		`${Math.floor(minutes / 60) % 12 || 12}:${String(minutes % 60).padStart(2, '0')} ${minutes < 720 ? 'AM' : 'PM'}`;

	function describe(code, day = true) {
		if (code === 0) return day ? 'Clear sky' : 'Clear night';
		if (code <= 2) return 'Partly cloudy';
		if (code === 3) return 'Cloudy';
		if (code <= 48) return 'Fog';
		if (code <= 57) return 'Drizzle';
		if (code <= 67) return 'Rain';
		if (code <= 82) return 'Rain showers';
		return 'Thunderstorm';
	}

	const degrees = (celsius) => `${Math.round(unit === 'F' ? (celsius * 9) / 5 + 32 : celsius)}°`;

	let sunrise = $derived(weather ? minutesOf(weather.daily.sunrise[0]) : 350);
	let sunset = $derived(weather ? minutesOf(weather.daily.sunset[0]) : 1050);
	let isDay = $derived(clock.minutes >= sunrise && clock.minutes < sunset);

	// How far the sun (or, at night, the moon) is along its path: 0 rising, 1 setting
	let progress = $derived.by(() => {
		if (isDay) return (clock.minutes - sunrise) / (sunset - sunrise);
		return ((clock.minutes - sunset + 1440) % 1440) / (1440 - sunset + sunrise);
	});
	let phase = $derived.by(() => {
		if (Math.abs(clock.minutes - sunrise) < 50) return 'dawn';
		if (Math.abs(clock.minutes - sunset) < 50) return 'dusk';
		return isDay ? 'day' : 'night';
	});
	let code = $derived(weather?.current.weather_code ?? 0);
	let overcast = $derived(code >= 3);
	let raining = $derived(code >= 51 || (weather?.current.precipitation ?? 0) > 0);

	let hours = $derived.by(() => {
		if (!weather) return [];
		const { time, temperature_2m, precipitation_probability, weather_code } = weather.hourly;
		const start = Math.max(0, time.indexOf(`${clock.date}T${clock.hour}:00`));
		return time.slice(start, start + 24).flatMap((stamp, i) => {
			if (i % 3) return [];
			const hour = +stamp.slice(11, 13);
			return {
				label: i ? hourLabel(hour) : 'Now',
				temp: degrees(temperature_2m[start + i]),
				rain: precipitation_probability[start + i],
				sky: describe(weather_code[start + i], hour >= 6 && hour < 18)
			};
		});
	});
	let days = $derived.by(() => {
		if (!weather) return [];
		const d = weather.daily;
		return d.time.map((date, i) => ({
			label: i
				? new Date(`${date}T00:00:00Z`).toLocaleDateString('en-US', {
						weekday: 'long',
						timeZone: 'UTC'
					})
				: 'Today',
			temp: degrees(d.temperature_2m_max[i]),
			low: degrees(d.temperature_2m_min[i]),
			rain: d.precipitation_probability_max[i],
			sky: describe(d.weather_code[i])
		}));
	});
	let forecast = $derived(view === 'hours' ? hours : days);

	async function load() {
		clock = manilaNow();
		try {
			const response = await fetch(ENDPOINT);
			if (!response.ok) throw new Error(`Weather service answered ${response.status}`);
			weather = await response.json();
			failed = false;
		} catch (error) {
			console.error('Weather could not be loaded:', error);
			failed = true;
		}
	}

	onMount(() => {
		load();
		const refresh = setInterval(load, 5 * 60 * 1000);
		return () => clearInterval(refresh);
	});

	/** The far hills lag behind the near ones, and the sun climbs to where it really is. */
	function scenery(node) {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return {};
		const context = gsap.context(() => {
			const scrollTrigger = { trigger: node, start: 'top bottom', end: 'bottom top', scrub: true };
			gsap.fromTo('.hills-far', { yPercent: 45 }, { yPercent: -5, ease: 'none', scrollTrigger });
			gsap.fromTo('.hills-near', { yPercent: 75 }, { yPercent: 0, ease: 'none', scrollTrigger });
			gsap.from('.orb', {
				y: () => 200,
				duration: 2.4,
				ease: 'power2.out',
				scrollTrigger: { trigger: node, start: 'top 75%' }
			});
		}, node);
		return { destroy: () => context.revert() };
	}
</script>

<section
	class="sky relative overflow-hidden rounded-[1.25rem] text-white shadow-[0_14px_34px_-18px_rgb(11_42_60/0.6)] {phase}"
	class:overcast
	aria-labelledby="weather-title"
	use:scenery
>
	<div class="scene absolute inset-x-0 top-0" aria-hidden="true">
		{#if phase === 'night' && !overcast}
			<div class="stars absolute inset-0"></div>
		{/if}
		<div
			class="path absolute"
			style:--progress={progress}
			style:--rise={Math.sin(progress * Math.PI)}
		>
			<div class="orb" class:moon={!isDay}></div>
		</div>
		{#if raining}<div class="rain absolute inset-0"></div>{/if}
		<svg class="hills hills-far" viewBox="0 0 2400 200" preserveAspectRatio="none">
			<path
				d="M0 200V128l90-26 70 14 120-62 96 48 84-22 130 44 110-70 92 30 88-52 146 74 92-24 118 40 128-82 84 40 74-20 150 58 96-34 122 28 110-66 98 44 92-18 110 30v98z"
			/>
		</svg>
		<svg class="hills hills-near" viewBox="0 0 2400 160" preserveAspectRatio="none">
			<path
				d="M0 160v-44c120-40 210-46 330-14s190 34 300 4 200-62 330-30 220 58 350 28 210-52 330-20 200 40 310 10 230-34 450-4v70z"
			/>
		</svg>
	</div>

	<div class="now relative px-6 pt-6">
		<h2 id="weather-title" class="font-serif text-xl font-bold">Tanauan right now</h2>
		{#if weather}
			<p class="mt-3 font-serif text-[5.25rem] leading-[0.85] font-bold">
				{degrees(weather.current.temperature_2m)}
			</p>
			<p class="mt-3 text-lg font-semibold">
				{describe(code, isDay)}, feels like {degrees(weather.current.apparent_temperature)}
			</p>
			<p class="mt-1 text-sm leading-relaxed">
				Humidity {weather.current.relative_humidity_2m}%, wind {unit === 'F'
					? `${Math.round(weather.current.wind_speed_10m * 0.621371)} mph`
					: `${Math.round(weather.current.wind_speed_10m)} km/h`}. Sunrise {timeLabel(sunrise)},
				sunset
				{timeLabel(sunset).replace(' ', '\u00a0')}.
			</p>
		{:else if failed}
			<p class="mt-4 leading-relaxed">
				The weather could not be loaded. Check the PAGASA website for the current forecast.
			</p>
		{:else}
			<p class="mt-4">Loading the weather</p>
		{/if}
	</div>

	<div class="water relative">
		<div class="px-6 pt-3 pb-5">
			{#if weather}
				<div class="flex flex-wrap items-center justify-between gap-4">
					<div class="flex gap-6" role="group" aria-label="Forecast range">
						{#each [['hours', '24 hours'], ['days', '7 days']] as [key, label] (key)}
							<button
								type="button"
								class="switch"
								aria-pressed={view === key}
								onclick={() => (view = key)}>{label}</button
							>
						{/each}
					</div>
					<div class="flex gap-4" role="group" aria-label="Temperature unit">
						{#each ['C', 'F'] as scale (scale)}
							<button
								type="button"
								class="switch"
								aria-pressed={unit === scale}
								aria-label={scale === 'C' ? 'Celsius' : 'Fahrenheit'}
								onclick={() => (unit = scale)}>°{scale}</button
							>
						{/each}
					</div>
				</div>
				<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
				<div
					class="forecast mt-3 overflow-x-auto pb-3"
					tabindex="0"
					role="region"
					aria-label="Forecast"
				>
					<ol class="flex min-w-max gap-5">
						{#each forecast as slot (slot.label)}
							<li class="w-[5.75rem]">
								<p class="text-sm text-white/80">{slot.label}</p>
								<p class="mt-0.5 text-xl font-semibold">
									{slot.temp}{#if slot.low}<span class="ml-1.5 text-sm font-normal text-white/75"
											>{slot.low}</span
										>{/if}
								</p>
								<p class="mt-1 text-sm">{slot.sky}</p>
								<p class="text-sm text-white/80">{slot.rain ?? 0}% rain</p>
							</li>
						{/each}
					</ol>
				</div>
			{/if}
			<p class="mt-3 flex flex-col text-sm font-semibold">
				<a class="sea-link" href="https://bagong.pagasa.dost.gov.ph/" target="_blank" rel="noopener"
					>Typhoon warnings from PAGASA</a
				>
				<a class="sea-link" href="/Community Hazard & Preparedness Interactive Map"
					>Hazard and evacuation map</a
				>
				<a class="sea-link" href="/Climate">Climate of Tanauan</a>
			</p>
			<p class="mt-2 text-xs text-white/75">
				{failed && weather
					? 'The latest update did not arrive, so these figures may be out of date.'
					: 'Weather data by Open-Meteo, refreshed every 5 minutes.'}
			</p>
		</div>
	</div>
</section>

<style>
	.sky {
		--top: #0b4a68;
		--middle: #1f7490;
		--low: #a9d5d3;
		--far: #2f7383;
		--near: #13505f;
	}
	.sky.night {
		--top: #03131c;
		--middle: #0a2f42;
		--low: #1c5669;
		--far: #123f50;
		--near: #0a2b39;
	}
	.sky.dawn {
		--top: #0d3a55;
		--middle: #3b6679;
		--low: #f6c876;
		--far: #35596a;
		--near: #163f4f;
	}
	.sky.dusk {
		--top: #12304c;
		--middle: #5d5468;
		--low: #f0a35c;
		--far: #45485c;
		--near: #1c3547;
	}
	.sky.overcast.day {
		--top: #2b4a58;
		--middle: #4a6b77;
		--low: #a3b9bd;
		--far: #456873;
		--near: #234a56;
	}
	.scene {
		height: var(--horizon);
		background: linear-gradient(var(--top), var(--middle) 62%, var(--low));
		overflow: hidden;
	}
	.sky {
		--horizon: 20rem;
	}
	.now {
		min-height: var(--horizon);
	}
	.stars {
		background-image:
			radial-gradient(1.5px 1.5px at 30px 40px, #fff, transparent),
			radial-gradient(1px 1px at 130px 90px, #fff, transparent),
			radial-gradient(1.5px 1.5px at 210px 20px, #ffe9bd, transparent),
			radial-gradient(1px 1px at 270px 150px, #fff, transparent),
			radial-gradient(1px 1px at 80px 190px, #fff, transparent);
		background-size: 310px 230px;
		opacity: 0.6;
		mask-image: linear-gradient(#000, transparent 70%);
	}
	.path {
		left: calc(66% + 20% * var(--progress));
		top: calc(90% - 62% * var(--rise));
	}
	.orb {
		width: 3.75rem;
		aspect-ratio: 1;
		margin: calc(3.75rem / -2);
		border-radius: 50%;
		background: #ffe6a8;
		box-shadow:
			0 0 36px 12px rgb(255 214 120 / 0.55),
			0 0 90px 36px rgb(255 200 100 / 0.3);
	}
	.dawn .orb,
	.dusk .orb {
		background: #ffc861;
	}
	.moon.orb {
		background:
			radial-gradient(circle at 36% 40%, #d9d6c4 0 9%, transparent 10%),
			radial-gradient(circle at 62% 64%, #dedbc9 0 13%, transparent 14%), #f4f0dd;
		box-shadow: 0 0 44px 12px rgb(214 232 236 / 0.22);
	}
	.overcast .orb {
		opacity: 0.45;
		filter: blur(6px);
	}
	.rain {
		background-image: linear-gradient(
			100deg,
			transparent 48%,
			rgb(255 255 255 / 0.28) 50%,
			transparent 52%
		);
		background-size: 46px 90px;
		mask-image: linear-gradient(#000, transparent);
		animation: fall 0.7s linear infinite;
	}
	@keyframes fall {
		to {
			background-position: -16px 90px;
		}
	}
	.hills {
		position: absolute;
		left: 0;
		bottom: -1px;
		width: 260%;
	}
	.hills-far {
		height: 24%;
		fill: var(--far);
	}
	.hills-near {
		height: 12%;
		fill: var(--near);
	}
	.water {
		background: linear-gradient(#0b2a3c, var(--color-deep));
		border-top: 1px solid rgb(244 183 64 / 0.35);
	}
	.forecast {
		scrollbar-width: thin;
		scrollbar-color: rgb(255 255 255 / 0.35) transparent;
	}
	.switch {
		min-height: 2.75rem;
		border-bottom: 2px solid transparent;
		color: rgb(255 255 255 / 0.75);
		font-weight: 600;
		cursor: pointer;
		transition: color 0.2s;
	}
	.switch:hover {
		color: #fff;
	}
	.switch[aria-pressed='true'] {
		border-color: var(--color-gold);
		color: #fff;
	}
	.sea-link {
		padding-block: 0.375rem;
		text-decoration: underline;
		text-decoration-color: var(--color-gold);
		text-underline-offset: 0.35em;
	}
	.sea-link:hover {
		color: var(--color-gold);
	}
	@media (prefers-reduced-motion: reduce) {
		.rain {
			animation: none;
		}
	}
</style>
