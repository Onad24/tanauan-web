<script>
	import { onMount, untrack } from 'svelte';
	import { scenesFor, sceneAt, manilaMinutes } from './day.js';
	import { createDaylight } from './daylight.js';
	import { themes, countdown } from './holidays.js';
	import Lanterns from './holiday/Lanterns.svelte';
	import Fireworks from './holiday/Fireworks.svelte';
	import Confetti from './holiday/Confetti.svelte';
	import Candles from './holiday/Candles.svelte';
	import Rays from './holiday/Rays.svelte';

	let { shortcuts = [], servicesId = 'services-title', holiday = null } = $props();

	// The holiday is settled when the page opens, like the time of day
	const theme = untrack(() => themes[holiday]);
	const effect = theme?.effect;
	const scenes = scenesFor(untrack(() => holiday));
	const STEPS = scenes.length - 1;
	const now = manilaMinutes();
	// The hero opens at the current time of day, or on a holiday when its lights look best.
	// Scrolling then passes through the other three times.
	const first = theme ? scenes.findIndex((scene) => scene.id === theme.opensAt) : sceneAt(now);
	const started = theme ? scenes[first].clock : now;
	const order = scenes.map((_, i) => scenes[(first + i) % scenes.length]);

	let wrapper;
	let canvas = $state();
	let step = $state(0);
	let minutes = $state(started);
	let liveMinutes = $state(started);
	let calm = $state(false);
	let playing = $state(true);
	let painted = $state(false);
	let count = $state(theme && countdown(untrack(() => holiday)));
	const opening = $derived(step === 0 && minutes === liveMinutes);

	// Each change happens in the middle of its scroll step, so every photo also gets time to rest
	const ease = (x) => {
		const t = Math.min(1, Math.max(0, (x - 0.15) / 0.7));
		return t * t * (3 - 2 * t);
	};

	function timeAt(position) {
		const i = Math.min(STEPS - 1, Math.floor(position));
		const start = i === 0 ? liveMinutes : order[i].clock;
		const wait = (order[i + 1].clock - start + 1440) % 1440;
		return Math.round(start + wait * ease(position - i)) % 1440;
	}

	const clock = $derived.by(() => {
		if (theme && opening) return { digits: count.digits, half: count.unit };
		const hour = Math.floor(minutes / 60);
		return {
			digits: `${hour % 12 || 12}:${String(minutes % 60).padStart(2, '0')}`,
			half: hour < 12 ? 'AM' : 'PM'
		};
	});

	function goTo(index) {
		if (calm) {
			step = index;
			minutes = index ? order[index].clock : liveMinutes;
			return;
		}
		const top = wrapper.getBoundingClientRect().top + window.scrollY;
		window.scrollTo({ top: top + index * stepHeight(), behavior: 'smooth' });
	}

	// The last screen of the wrapper is where the page slides over the hero
	const stepHeight = () => (wrapper.offsetHeight - 2 * window.innerHeight) / STEPS;

	function skip() {
		document
			.getElementById(servicesId)
			?.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'center' });
	}

	onMount(() => {
		calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const ticking = setInterval(() => {
			if (theme) {
				count = countdown(holiday);
				return;
			}
			liveMinutes = manilaMinutes();
			if (step === 0 && (calm || window.scrollY < 40)) minutes = liveMinutes;
		}, 5000);
		if (calm) return () => clearInterval(ticking);

		const daylight = createDaylight(canvas);
		const usePhone = window.matchMedia('(max-aspect-ratio: 4/5)').matches;
		const pointer = { x: 0, y: 0 };
		const aim = { x: 0, y: 0 };
		let position = null;
		let time = 0;
		let last = 0;
		let frame;
		let gone = false;

		async function load(index) {
			const image = new Image();
			image.src = usePhone ? order[index].phone : order[index].photo;
			await image.decode();
			if (!gone) daylight.add(index, image);
		}
		if (daylight) {
			daylight.resize();
			// The photo on screen first, then the others in the order they will be needed
			(async () => {
				for (let i = 0; i < order.length; i++) await load(i).catch(() => {});
			})();
		}

		function draw(now) {
			frame = requestAnimationFrame(draw);
			const box = wrapper.getBoundingClientRect();
			if (box.bottom < window.innerHeight * 0.02) return; // the page covers the hero
			const target = Math.min(STEPS, Math.max(0, -box.top / stepHeight()));
			position ??= target;
			position += (target - position) * 0.12;
			if (Math.abs(target - position) < 0.0005) position = target;

			const nextStep = Math.round(position);
			if (nextStep !== step) step = nextStep;
			const shown = timeAt(position);
			if (shown !== minutes) minutes = shown;

			if (playing) time += Math.min(0.05, (now - last) / 1000);
			last = now;
			if (!daylight) return;
			pointer.x += (aim.x - pointer.x) * 0.05;
			pointer.y += (aim.y - pointer.y) * 0.05;
			const i = Math.min(STEPS - 1, Math.floor(position));
			const change = ease(position - i);
			const from = change === 1 ? i + 1 : i;
			if (!daylight.has(from)) {
				if (painted) painted = false; // the plain photo below stands in
				return;
			}
			daylight.draw(from, i + 1, change === 1 ? 0 : change, pointer, time, order);
			if (!painted) painted = true;
		}
		frame = requestAnimationFrame(draw);

		const resize = () => daylight?.resize();
		const move = (e) => {
			if (e.pointerType !== 'mouse' || !playing) return;
			aim.x = e.clientX / window.innerWidth - 0.5;
			aim.y = 0.5 - e.clientY / window.innerHeight;
		};
		window.addEventListener('resize', resize);
		window.addEventListener('pointermove', move, { passive: true });
		return () => {
			gone = true;
			clearInterval(ticking);
			cancelAnimationFrame(frame);
			window.removeEventListener('resize', resize);
			window.removeEventListener('pointermove', move);
			daylight?.destroy();
		};
	});
</script>

<section
	bind:this={wrapper}
	class="day relative"
	class:calm
	class:festive={theme}
	data-effect={effect}
	aria-label="Welcome"
>
	<div class="stage sticky top-0 h-svh min-h-[36rem] overflow-hidden bg-deep text-white">
		{#key step}
			<picture class="hero-slide" class:fade={step > 0}>
				<source media="(max-aspect-ratio: 4/5)" srcset={order[step].phone} />
				<img
					src={order[step].photo}
					alt={order[step].alt}
					fetchpriority="high"
					class="absolute inset-0 h-full w-full object-cover"
				/>
			</picture>
		{/key}
		<canvas
			bind:this={canvas}
			class="absolute inset-0 h-full w-full"
			class:opacity-0={!painted}
			aria-hidden="true"
		></canvas>
		{#if effect === 'fireworks'}
			<Fireworks on={playing && step === 0} />
		{:else if effect === 'rays'}
			<Rays on={step === 0} {playing} />
		{/if}
		<div class="shade pointer-events-none absolute inset-0"></div>
		{#if effect === 'lanterns' || effect === 'fireworks'}
			<Lanterns {playing} />
		{:else if effect === 'confetti'}
			<Confetti on={playing && step === 0} />
		{:else if effect === 'candles' || effect === 'procession'}
			<Candles on={step === 0} {playing} walking={effect === 'procession'} />
		{/if}

		<div
			class="pointer-events-none absolute inset-0 mx-auto flex max-w-[110rem] flex-col justify-between px-6 pt-24 pb-6 md:px-12 md:pt-28 md:pb-9"
		>
			<div class="titles grid">
				<h1 class="title w-fit font-serif font-bold" class:gone={step > 0}>
					<span class="line text-[clamp(1.25rem,2.2vw,2.25rem)] font-semibold"
						><span>{theme?.greeting ?? 'Welcome to'}</span></span
					>
					<span class="line town"><span>Tanauan,</span></span>
					<span class="line text-right text-[clamp(1.6rem,3.6vw,3.75rem)]"><span>Leyte</span></span>
				</h1>
				{#each order.slice(1) as scene, i (scene.id)}
					<div
						class="title"
						class:waiting={step < i + 1}
						class:gone={step > i + 1}
						aria-hidden={step !== i + 1}
					>
						<p class="headline font-serif font-bold text-balance">
							<span class="line"><span>{scene.headline}</span></span>
						</p>
						<p class="line mt-2 text-lg md:mt-3 md:text-xl"><span>{scene.subtext}</span></p>
					</div>
				{/each}
			</div>

			<div class="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
				<div class="pointer-events-auto order-2 w-full max-w-2xl lg:order-1">
					<button
						type="button"
						onclick={() => window.dispatchEvent(new CustomEvent('open-site-search'))}
						class="search flex w-full cursor-pointer items-center gap-3 rounded-full bg-white py-2 pr-2 pl-6 text-left text-base text-slate-600 md:text-lg"
					>
						<span class="flex-1">What do you need help with?</span>
						<span
							class="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold text-deep"
						>
							<svg
								class="h-5 w-5"
								fill="none"
								stroke="currentColor"
								stroke-width="2.4"
								viewBox="0 0 24 24"
								aria-hidden="true"
							>
								<path stroke-linecap="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
							</svg>
						</span>
					</button>
					<ul class="mt-2 flex flex-wrap gap-x-6 text-sm font-medium md:mt-3 md:text-base">
						{#each shortcuts as { label, href } (href)}
							<li><a {href} class="shortcut inline-block py-2">{label}</a></li>
						{/each}
					</ul>
				</div>

				<div class="pointer-events-auto order-1 lg:order-2 lg:text-right">
					<p class="flex items-baseline gap-3 font-serif font-bold lg:justify-end">
						<span class="sr-only">{clock.digits} {clock.half}</span>
						<span class="clock" aria-hidden="true"
							>{#each clock.digits.split('') as digit, i (clock.digits.length - i)}<span
									class:colon={digit === ':'}>{digit}</span
								>{/each}</span
						>
						<span class="min-w-[2.2em] text-left text-xl md:text-2xl" aria-hidden="true"
							>{clock.half}</span
						>
					</p>
					<p class="mt-1 min-h-6 text-sm md:text-base">
						{opening ? (count?.label ?? 'Right now in Tanauan') : `${order[step].label} in Tanauan`}
					</p>
					<div class="mt-2 flex items-center gap-1 lg:justify-end">
						<div class="flex gap-1" role="group" aria-label="Time of day">
							{#each order as scene, i (scene.id)}
								<button
									type="button"
									class="time h-11 cursor-pointer px-2.5 text-sm font-semibold md:text-base"
									aria-pressed={step === i}
									onclick={() => goTo(i)}>{scene.label}</button
								>
							{/each}
						</div>
						{#if !calm}
							<button
								type="button"
								onclick={() => (playing = !playing)}
								class="round"
								aria-label={playing ? 'Pause the moving photo' : 'Play the moving photo'}
							>
								<svg class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
									<path
										d={playing ? 'M7 5h3.500v14H7zM13.500 5H17v14h-3.500z' : 'M8 5l11 7-11 7z'}
									/>
								</svg>
							</button>
						{/if}
						<button
							type="button"
							class="round"
							onclick={skip}
							aria-label="Skip to municipal services"
						>
							<svg
								class="h-5 w-5"
								fill="none"
								stroke="currentColor"
								stroke-width="2.4"
								stroke-linecap="round"
								stroke-linejoin="round"
								viewBox="0 0 24 24"
								aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6" /></svg
							>
						</button>
					</div>
				</div>
			</div>
		</div>
	</div>
</section>

<style>
	/* Three scroll steps, then one screen in which the page slides over the hero */
	.day {
		height: calc(200vh + 3 * 72vh);
		margin-bottom: -100vh;
	}
	.day.calm {
		height: 100svh;
		min-height: 36rem;
		margin-bottom: 0;
	}
	.fade {
		display: block;
		animation: appear 0.6s both;
	}
	.shade {
		background:
			linear-gradient(to bottom, rgb(6 32 44 / 0.55), rgb(6 32 44 / 0.2) 30%, transparent 46%),
			linear-gradient(to top, rgb(6 32 44 / 0.88), rgb(6 32 44 / 0.42) 26%, transparent 46%);
	}

	.titles > * {
		grid-area: 1 / 1;
		text-shadow: 0 2px 24px rgb(6 32 44 / 0.45);
	}
	.town {
		font-size: clamp(3.6rem, 17.4vw, 20rem);
		line-height: 0.86;
		letter-spacing: -0.01em;
		margin-left: -0.03em;
	}
	/* The dancers are bright from edge to edge, so the words need more shade */
	[data-effect='confetti'] .shade {
		background:
			linear-gradient(to right, rgb(58 4 48 / 0.82), rgb(58 4 48 / 0.5) 38%, transparent 66%),
			linear-gradient(to top, rgb(40 3 34 / 0.9), rgb(40 3 34 / 0.45) 28%, transparent 48%),
			linear-gradient(to bottom, rgb(40 3 34 / 0.6), transparent 22%);
	}
	@media (max-aspect-ratio: 4/5) {
		[data-effect='confetti'] .shade {
			background:
				linear-gradient(to bottom, rgb(58 4 48 / 0.88), rgb(58 4 48 / 0.62) 27%, transparent 42%),
				linear-gradient(to top, rgb(40 3 34 / 0.94), rgb(40 3 34 / 0.6) 34%, transparent 54%);
		}
	}
	/* Leaves room for the tree, the church or the flag on the right */
	@media (min-aspect-ratio: 5/4) {
		.festive .town {
			font-size: clamp(3.6rem, 12.4vw, 15rem);
		}
	}
	.headline {
		max-width: 19ch;
		font-size: clamp(2.3rem, 5.8vw, 6.75rem);
		line-height: 1;
	}
	.line {
		display: block;
		overflow: hidden;
		padding-block: 0.07em;
	}
	.line > span {
		display: block;
		transition: transform 0.9s cubic-bezier(0.16, 1, 0.3, 1);
	}
	.title {
		visibility: visible;
		transition: visibility 0s;
	}
	h1 .line > span {
		animation: rise 1.1s cubic-bezier(0.16, 1, 0.3, 1) both;
	}
	h1 .town > span {
		animation-delay: 0.1s;
	}
	.gone,
	.waiting {
		visibility: hidden;
		transition: visibility 0s 0.5s;
	}
	.gone .line > span,
	.waiting .line > span {
		transition: transform 0.5s cubic-bezier(0.7, 0, 0.84, 0);
	}
	.gone .line > span {
		transform: translateY(-115%);
	}
	h1.gone .line > span {
		animation: none;
	}
	.waiting .line > span {
		transform: translateY(115%);
	}
	@keyframes rise {
		from {
			transform: translateY(115%);
		}
	}
	@keyframes appear {
		from {
			opacity: 0;
		}
	}

	.clock {
		display: inline-flex;
		font-size: clamp(2.6rem, 6vw, 6rem);
		line-height: 1;
	}
	/* Even widths, so the numbers do not jump while the time runs */
	.clock > span {
		width: 0.7em;
		text-align: center;
	}
	.clock > .colon {
		width: 0.32em;
	}
	.time {
		background: linear-gradient(var(--color-gold), var(--color-gold)) 50% 82% / 0 3px no-repeat;
		transition: background-size 0.35s cubic-bezier(0.16, 1, 0.3, 1);
	}
	.time:first-child {
		margin-left: -0.625rem;
	}
	.time:hover,
	.time[aria-pressed='true'] {
		background-size: calc(100% - 1.25rem) 3px;
	}
	.round {
		display: flex;
		height: 2.75rem;
		width: 2.75rem;
		flex-shrink: 0;
		cursor: pointer;
		align-items: center;
		justify-content: center;
		border-radius: 999px;
		transition: background-color 0.25s;
	}
	.round:hover {
		background: rgb(255 255 255 / 0.2);
	}
	.stage :is(button, a):focus-visible {
		outline: 3px solid var(--color-gold);
		outline-offset: 2px;
	}
	.search {
		transition: box-shadow 0.25s;
	}
	.search:hover {
		box-shadow: 0 0 0 5px rgb(244 183 64 / 0.45);
	}
	.shortcut {
		text-decoration: underline;
		text-decoration-color: var(--color-gold);
		text-underline-offset: 0.35em;
		text-decoration-thickness: 1.5px;
	}
	.shortcut:hover {
		text-decoration-thickness: 3px;
	}

	@media (prefers-reduced-motion: reduce) {
		.day {
			height: 100svh;
			min-height: 36rem;
			margin-bottom: 0;
		}
		.fade,
		h1 .line > span {
			animation: none;
		}
		.line > span,
		.title,
		.time {
			transition: none !important;
		}
	}
</style>
