<script>
	import { onMount } from 'svelte';
	import { page } from '$app/stores';
	import { derived, get } from 'svelte/store';
	import GeminiChatbox from '$lib/GeminiChatbox.svelte';

	// The chat assistant is hidden while it cannot answer. Set to true to bring it back.
	const showChat = false;
	import { defaultNavDepartments } from '$lib/config';
	import { holidayAt, themes } from '$lib/home/holidays.js';
	import Trim from '$lib/home/holiday/Trim.svelte';
	import { backdropFor } from '$lib/home/day.js';
	import SiteNav from '$lib/nav/SiteNav.svelte';
	import SiteSearch from '$lib/nav/SiteSearch.svelte';
	import '../../app.css';

	export let data;

	const defaultVmOffices = [
		{
			name: 'Mission / Vision',
			href: '/Departments/Vice-Mayors-Office#mission-vision',
			visible: true
		},
		{ name: 'Staffing Pattern', href: '/Departments/Vice-Mayors-Office#staffing', visible: true },
		{ name: 'Services', href: '/Departments/Vice-Mayors-Office#services', visible: true },
		{
			name: 'Announcements / Other Info',
			href: '/Departments/Vice-Mayors-Office#announcements',
			visible: true
		}
	];

	const defaultSbOffices = [
		{
			name: 'Mission / Vision',
			href: '/Departments/Sangguniang-Bayan#mission-vision',
			visible: true
		},
		{
			name: 'Organizational Structure',
			href: '/Departments/Sangguniang-Bayan#org-chart',
			visible: true
		},
		{ name: "Citizen's Charter", href: '/citizens-charter', visible: true },
		{
			name: 'Approved Resolutions',
			href: '/Departments/Sangguniang-Bayan#resolutions',
			visible: true
		},
		{ name: 'Ordinances', href: '/Departments/Sangguniang-Bayan#ordinances', visible: true },
		{ name: 'Services Offered', href: '/Departments/Sangguniang-Bayan#services', visible: true },
		{
			name: 'Announcements / Other Info',
			href: '/Departments/Sangguniang-Bayan#announcements',
			visible: true
		}
	];

	$: navGroups = (data?.navGroups ?? defaultNavDepartments).flatMap((g) => {
		let group = { ...g };
		if (group.group === 'Special Bodies') {
			group.group = 'Tanauan Association of Municipal Employees (TAME)';
		}
		if (group.group === 'Other LGU Departments') {
			group.group = 'Other LGU Offices';
		}
		if (group.group === 'MLGOO' || group.group?.includes('MLGOO')) {
			group.category = 'national';
		}
		if (group.group === 'Office of the Vice Mayor' || group.group?.includes('Vice Mayor')) {
			group.offices = defaultVmOffices;
		}
		if (group.group === 'Office of the Sangguniang Bayan' || group.group === 'Sangguniang Bayan') {
			group.offices = defaultSbOffices;
		}
		return [group];
	});

	let phoneOpen = false;
	let searchOpen = false;
	let showLoader = true;

	// Loading screen: one photo, dismissed once the homepage hero is ready
	const LOADER_MIN_MS = 600; // long enough not to flash
	const LOADER_MAX_MS = 2500; // never hold visitors longer than this
	let loaderDone = false;

	const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

	function homeReady() {
		const hero = document.querySelector('.hero-slide img');
		const heroReady =
			!hero || hero.complete
				? Promise.resolve()
				: new Promise((resolve) => {
						hero.addEventListener('load', resolve, { once: true });
						hero.addEventListener('error', resolve, { once: true });
					});
		return Promise.all([heroReady, document.fonts?.ready]);
	}

	const isHome = derived(page, ($page) => $page.url.pathname === '/');
	// The homepage dresses up on holidays, from its loading screen to the footer
	$: holiday = $isHome ? holidayAt($page.url) : null;
	$: theme = themes[holiday];
	$: backdrop = backdropFor(holiday);
	// Pages that open with a full-width photo header the menu bar sits on top of
	const photoHeaderPages = [
		'/Mission and Vision',
		'/Geography',
		'/Demographics',
		'/Climate',
		'/Religion',
		'/Language',
		'/Officials',
		'/Mayors Corner',
		'/Barangays',
		'/Community Hazard & Preparedness Interactive Map',
		'/Facts and Figures',
		'/Awards and Citations',
		'/Tax and Fees',
		'/Tourism/Skimboarding',
		'/Tourism/Our Products',
		'/Tourism/Cultural Heritage',
		'/Tourism/Tourist-Spots',
		'/Departments/Planning',
		'/Departments/MSWDO',
		'/Departments/OSCA',
		'/Departments/PWD',
		'/Departments/Solo-Parent',
		'/Departments/LYDO',
		'/Departments/Day Care',
		'/Departments/Health Office',
		'/Departments/Sanitation',
		'/Departments/Dental',
		'/Departments/Civil Registrar',
		'/Departments/MDRRMO',
		'/Departments/PESO',
		'/Departments/MENRO',
		'/Departments/Engineering',
		'/Departments/Assessors',
		'/Departments/Licensing',
		'/Departments/Treasurer',
		'/Departments/Market',
		'/Departments/Slaugtherhouse'
	];
	const hasPhotoHeader = derived(page, ($page) =>
		photoHeaderPages.includes(decodeURIComponent($page.url.pathname)) ||
		$page.url.pathname.startsWith('/citizens-charter')
	);

	// The homepage hero's search bar opens this same search
	onMount(() => {
		const openSearch = () => (searchOpen = true);
		window.addEventListener('open-site-search', openSearch);
		return () => window.removeEventListener('open-site-search', openSearch);
	});

	onMount(async () => {
		const gsap = (await import('gsap')).default;
		const ScrollTrigger = (await import('gsap/ScrollTrigger')).default;
		gsap.registerPlugin(ScrollTrigger);

		if (document.querySelector('.wave-path')) {
			const wave = gsap.timeline({ repeat: -1, yoyo: true });
			wave.to('.wave-path', {
				duration: 2,
				attr: {
					d: `M0 160L80 133.3C160 107 320 53 480 69.3C640 85 800 171 960 186.7C1120 203 1280 149 1360 122.7L1440 96V320H1360C1280 320 1120 320 960 320C800 320 640 320 480 320C320 320 160 320 80 320H0Z`
				},
				ease: 'sine.inOut'
			});
		}

		// Loading screen only appears when the visit starts on the home page
		if (showLoader && get(isHome)) {
			Promise.all([
				wait(LOADER_MIN_MS),
				Promise.race([homeReady(), wait(LOADER_MAX_MS)])
			]).then(async () => {
				loaderDone = true; // progress bar runs to 100%
				await wait(250);

				if (document.querySelector('.loader')) {
					const finish = () => (showLoader = false);
					if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
						gsap.to('.loader', { opacity: 0, duration: 0.3, onComplete: finish });
					} else {
						// The screen parts along the horizon line and opens onto the page
						gsap
							.timeline({ defaults: { duration: 0.9, ease: 'power3.inOut' }, onComplete: finish })
							.to('.loader-line', { opacity: 0, duration: 0.3 }, 0)
							.to('.loader-top', { yPercent: -101 }, 0)
							.to('.loader-bottom', { yPercent: 101 }, 0);
					}
				} else {
					showLoader = false;
				}
			});
		} else {
			showLoader = false;
		}
	});
</script>

<svelte:head>
	<title>Tanauan, Leyte Bungto han Kamag-araman</title>
	{#if $isHome}
		<link
			rel="preload"
			as="image"
			href={backdrop ?? '/AERIAL DRONE SHOTS/Tanauan Arial View.webp'}
		/>
	{/if}
</svelte:head>

{#if showLoader && $isHome}
	<div
		class="loader fixed inset-0 z-50 overflow-hidden text-white"
		class:festive={theme?.trim === 'lights'}
		data-holiday={holiday}
		role="status"
	>
		<span class="sr-only">Loading the Municipality of Tanauan website</span>

		<!-- Upper half: seal and name stand on the horizon -->
		<div class="loader-half loader-top" aria-hidden="true">
			<img
				src={backdrop ?? '/AERIAL DRONE SHOTS/Tanauan Arial View.webp'}
				alt=""
				class="loader-photo"
			/>
			<div class="absolute inset-x-0 bottom-0 flex flex-col items-center pb-5 md:pb-7">
				<img
					src="/images/tanauan-logo.jpg"
					alt=""
					class="loader-seal mb-6 h-24 w-24 rounded-full md:h-28 md:w-28"
				/>
				<p
					class="flex overflow-hidden font-heading text-[clamp(2.75rem,12vw,8rem)] leading-none font-bold tracking-[0.06em]"
				>
					{#each 'TANAUAN' as letter, i}
						<span class="loader-letter" style="--i: {i}; animation-delay: {i * 45}ms">{letter}</span>
					{/each}
				</p>
			</div>
		</div>

		<!-- Lower half -->
		<div class="loader-half loader-bottom" aria-hidden="true">
			<img
				src={backdrop ?? '/AERIAL DRONE SHOTS/Tanauan Arial View.webp'}
				alt=""
				class="loader-photo"
			/>
			<p class="loader-tagline font-fancy absolute inset-x-0 top-5 text-center text-xl md:top-7 md:text-2xl">
				Bungto han Kamag-araman
			</p>
		</div>

		<!-- Horizon line doubles as the progress bar -->
		<div class="loader-line" class:done={loaderDone} aria-hidden="true"></div>
	</div>
{/if}

	<!-- Top Philippine Flag colored ribbon -->
	<div
		class="fixed top-0 right-0 left-0 z-50 h-[4px] w-full bg-gradient-to-r from-[#0038a8] via-[#fcd116] to-[#ce1126] shadow-sm"
	></div>

	<SiteNav
		groups={navGroups}
		over={$isHome || $hasPhotoHeader}
		waiting={$isHome && showLoader && !loaderDone}
		onsearch={() => (searchOpen = true)}
		bind:phoneOpen
	/>
	{#if searchOpen}
		<SiteSearch onclose={() => (searchOpen = false)} />
	{/if}

	<div class={$isHome || $hasPhotoHeader ? 'pt-0' : 'pt-[76px] md:pt-[84px]'} inert={phoneOpen}>
		<slot />
		{#if showChat}
			<GeminiChatbox />
		{/if}
	</div>

	<footer
		class="animate-footer relative py-8 text-white"
		class:pt-24={theme?.trim === 'pennants' || theme?.trim === 'palm'}
	>
		<!-- Background image with darker overlay for high contrast -->
		<div class="absolute inset-0">
			<img
				src={backdrop ?? '/Tourism/beach/home_footer.jpg'}
				alt="Footer Background"
				class="h-full w-full object-cover {holiday ? 'object-top' : ''}"
			/>
			<div
				class="absolute inset-0 bg-gradient-to-t {holiday
					? 'from-slate-950/85 via-slate-950/65 to-slate-950/25'
					: 'from-slate-950/95 via-slate-950/85 to-black/70'}"
			></div>
		</div>
		{#if theme && theme.trim !== 'candles'}<Trim kind={theme.trim} colors={theme.colors} sides={false} dark />{/if}

		<div class="relative container mx-auto max-w-7xl px-4 text-center">
			<!-- Official Seals Row with enhanced Tanauan Seal -->
			<div class="mb-6 flex flex-wrap items-center justify-center gap-6">
				<div class="relative">
					<img
						src="/images/tanauan-logo.jpg"
						alt="Tanauan Municipal Seal"
						class="h-14 w-14 rounded-full object-cover shadow-lg ring-2 ring-yellow-400 transition hover:scale-105"
					/>
				</div>
				<img
					src="/images/egov-2.png"
					alt="iGovPhil"
					class="h-12 rounded-full object-cover transition hover:scale-105"
				/>
				<img
					src="/images/vagongfelepens.png"
					alt="Bagong Pilipinas"
					class="h-12 object-contain transition hover:scale-105"
				/>
				<img
					src="/images/Ph transpaency.webp"
					alt="Transparency Seal"
					class="h-12 rounded-full object-cover transition hover:scale-105"
				/>
				<img
					src="/images/better-brighter-2.png"
					alt="Better & Brighter Tanauan"
					class="h-12 object-contain transition hover:scale-105"
				/>
			</div>

			<!-- Footer Navigation Links -->
			<div
				class="mb-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-semibold text-slate-200"
			>
				<a href="/" class="transition hover:text-yellow-300">Home</a>
				<span class="text-white/30">•</span>
				<a href="/Officials" class="transition hover:text-yellow-300">Officials</a>
				<span class="text-white/30">•</span>
				<a href="/FAQ" class="transition hover:text-yellow-300">FAQ</a>
				<span class="text-white/30">•</span>
				<a href="/Survey" class="transition hover:text-yellow-300">Citizen Survey</a>
				<span class="text-white/30">•</span>
				<a href="/full-disclosure-portal" class="transition hover:text-yellow-300"
					>Transparency Portal</a
				>
				<span class="text-white/30">•</span>
				<a href="/Contact" class="transition hover:text-yellow-300">Emergency Hotlines & Contact</a>
			</div>

			<div class="space-y-1 text-xs text-slate-300">
				<p class="font-medium text-white">
					© 2025 Municipality of Tanauan, Leyte • Bungto han Kamag-araman
				</p>
				<p class="font-semibold text-yellow-300/90">Better & Brighter Tanauan • Powered by LSDS</p>
			</div>
		</div>
	</footer>

<style>
	.loader-half {
		position: absolute;
		left: 0;
		right: 0;
		height: calc(50% + 0.5px);
		overflow: hidden;
		background: #06202c;
		will-change: transform;
	}
	.loader-top {
		top: 0;
	}
	.loader-bottom {
		bottom: 0;
	}
	/* Each half holds the full-screen photo, so together they show one picture */
	.loader-photo {
		position: absolute;
		left: 0;
		width: 100%;
		max-width: none;
		height: 100vh;
		object-fit: cover;
		opacity: 0.34;
	}
	.loader-top .loader-photo {
		top: 0;
	}
	.loader-bottom .loader-photo {
		bottom: 0;
	}
	.loader-seal,
	.loader-tagline {
		animation: loaderAppear 0.6s ease-out both;
	}
	.loader-letter {
		animation: loaderRise 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) both;
	}

	/* On holidays the letters switch on one after another, like a string of lights */
	.festive .loader-letter {
		animation: loaderLight 0.5s calc(var(--i) * 0.11s) both;
		text-shadow: 0 0 0.35em rgb(255 196 92 / 0.75);
	}
	.festive .loader-half {
		background: #08261d;
	}
	.loader[data-holiday='pasaka'] .loader-half {
		background: #3d0832;
	}
	.loader[data-holiday='independence'] .loader-half {
		background: #0b1f56;
	}
	.loader[data-holiday='holyweek'] .loader-half {
		background: #26183a;
	}
	.loader:is([data-holiday='undas'], [data-holiday='yolanda']) .loader-half {
		background: #0c1a2c;
	}
	@keyframes loaderLight {
		0%,
		35% {
			color: rgb(255 255 255 / 0.18);
			text-shadow: none;
		}
		45% {
			color: #ffe9b8;
		}
		60% {
			color: rgb(255 255 255 / 0.35);
		}
	}

	/* Creeps towards 90% while loading, then .done completes it */
	.loader-line {
		position: absolute;
		top: calc(50% - 1px);
		left: 0;
		width: 100%;
		height: 2px;
		background: #f4b740;
		transform: scaleX(0.9);
		transition: transform 0.25s ease-out;
		animation: loaderProgress 2.5s ease-out;
	}
	.loader-line.done {
		transform: scaleX(1);
		animation: none;
	}
	@keyframes loaderProgress {
		from {
			transform: scaleX(0);
		}
	}
	@keyframes loaderRise {
		from {
			transform: translateY(105%);
		}
	}
	@keyframes loaderAppear {
		from {
			opacity: 0;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.loader-seal,
		.loader-tagline,
		.loader-letter {
			animation: none;
		}
	}

	:global(main) {
		padding-top: var(--navbar-height);
	}
</style>
