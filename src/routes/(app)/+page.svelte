<script>
	import { onMount } from 'svelte';
	import Modal from '$lib/Modal.svelte';
	import DayHero from '$lib/home/DayHero.svelte';
	import LiveSky from '$lib/home/LiveSky.svelte';
	import Places from '$lib/home/Places.svelte';
	import { scenes, sceneAt, manilaMinutes } from '$lib/home/day.js';
	import { holidayAt, themes } from '$lib/home/holidays.js';
	import Trim from '$lib/home/holiday/Trim.svelte';
	import Parol from '$lib/home/holiday/Parol.svelte';
	import plazaNight from '$lib/home/photos/plaza-night.webp';
	import flagPhoto from '$lib/home/photos/flag.webp';
	import hopePhoto from '$lib/home/photos/hope.webp';
	import { page } from '$app/stores';
	import { drift } from '$lib/municipality/motion.js';

	let { data } = $props();

	/* ── Hero ── */
	const heroShortcuts = [
		{ label: 'Business permits', href: '/citizens-charter/business-permit' },
		{ label: 'Birth and marriage records', href: '/citizens-charter/civil-registrar' },
		{ label: 'All services', href: '/citizens-charter' },
		{ label: 'News', href: '/News/Local and Abroad' }
	];
	// The page takes a light tint from the time of day in Tanauan
	const holiday = holidayAt($page.url);
	const theme = themes[holiday];
	const canPreview = $page.url.hostname === 'localhost' || $page.url.searchParams.has('theme');
	const timeOfDay = scenes[sceneAt(manilaMinutes())].id;

	onMount(() => {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) isAnnouncementPaused = true;
		const announcementTimer = setInterval(() => {
			if (!isAnnouncementPaused) stepAnnouncement(1);
		}, 5500);
		return () => clearInterval(announcementTimer);
	});

	/* ── Announcements ── */
	// Shown until the first announcement is posted. Undated, because they are standing notices.
	const defaultAnnouncements = [
		{
			id: 'pagasa-weather',
			department: 'DOST-PAGASA',
			header:
				'Check PAGASA for typhoon signals and weather warnings before you travel or go to sea',
			content:
				'DOST-PAGASA issues the official typhoon signals and weather warnings for Tanauan, Leyte and Eastern Visayas.\n\nResidents along coastal barangays (San Roque, Sto. Niño, Bislig, Mohon) and low-lying agricultural areas are advised to stay updated via official MDRRMO broadcasts.',
			link: 'https://bagong.pagasa.dost.gov.ph/'
		},
		{
			id: 'hotline-bulletin',
			department: 'MDRRMO',
			header:
				'Tanauan 24/7 Emergency Hotlines Active: Rescue 0912-936-6706 | PNP 0951-633-3878 | BFP 0916-197-4504',
			content:
				'The Tanauan Municipal Disaster Risk Reduction and Management Office (MDRRMO) reminds all residents that 24/7 Emergency Dispatch is on full operational standby.\n\n• Tanauan Rescue / Ambulance: 0912-936-6706 / 0916-197-7360\n• Philippine National Police (Tanauan MPS): 0951-633-3878 / 0917-120-5207\n• Bureau of Fire Protection (Tanauan Fire Station): 0916-197-4504 / 0922-344-8887\n• Municipal Hall Switchboard: +63 53 123 4567\n\nSave these emergency contacts on your mobile phones.'
		},
		{
			id: 'bplo-permits',
			department: 'BPLO',
			header: 'Business Permits & Real Property Tax 20% Prompt-Payment Discount Notice',
			content:
				'The Office of the Municipal Mayor and the Municipal Treasurer’s Office (MTO) inform commercial establishment owners and landholders in Tanauan, Leyte:\n\n• Business Permit Renewal and Business One-Stop Shop (BOSS) is accessible at the Ground Floor, Municipal Hall.\n• Real Property Tax (Amilyar) payments settled before March 31 qualify for prompt-payment discounts of up to 20%.\n\nPayments can be transacted at MTO Counter 1 to 4, Monday through Friday, 8:00 AM – 5:00 PM without noon break.'
		},
		{
			id: 'mswdo-payout',
			department: 'MSWDO',
			header: 'Social Welfare Assistance (AICS) & Senior Citizens OSCA ID Validation Ongoing',
			content:
				'The Municipal Social Welfare and Development Office (MSWDO) conducts regular validation for the Social Pension Program, Assistance to Individuals in Crisis Situations (AICS), Solo Parent registrations, and Persons with Disability (PDAO) assistance.\n\nRequirements may be submitted at the MSWDO Help Desk, Tanauan Municipal Compound.'
		}
	];
	let announcements = $derived(
		data.announcements?.length ? data.announcements : defaultAnnouncements
	);
	let announcementIndex = $state(0);
	let isAnnouncementPaused = $state(false);
	let announcement = $derived(announcements[announcementIndex] ?? announcements[0]);

	function stepAnnouncement(step) {
		announcementIndex = (announcementIndex + step + announcements.length) % announcements.length;
	}

	/* ── Services ── */
	const services = [
		{
			name: 'Business permits',
			detail: 'Open a new business or renew',
			href: '/citizens-charter/business-permit'
		},
		{
			name: 'Civil records',
			detail: 'Birth, marriage and death certificates',
			href: '/citizens-charter/civil-registrar'
		},
		{
			name: 'Taxes and cedula',
			detail: 'Pay property tax or get a cedula',
			href: '/citizens-charter/treasurer'
		},
		{
			name: 'Property assessment',
			detail: 'Tax declarations for land and buildings',
			href: '/citizens-charter/assessor'
		},
		{
			name: 'Building permits',
			detail: 'Construction and occupancy',
			href: '/citizens-charter/engineering'
		},
		{
			name: 'Health services',
			detail: 'Checkups and health certificates',
			href: '/citizens-charter/health'
		},
		{
			name: 'Social welfare',
			detail: 'Financial, medical and burial assistance',
			href: '/citizens-charter/social-welfare'
		},
		{ name: 'Jobs', detail: 'Help finding work through PESO', href: '/citizens-charter/peso' }
	];

	// The shorter column waits in view while the longer one keeps scrolling
	let mainHeight = $state(0);
	let sideHeight = $state(0);
	let facebookWidth = $state(0);

	/* ── Emergency numbers ── */
	const hotlines = [
		{ name: 'Rescue and ambulance', number: '0912-936-6706' },
		{ name: 'Police', number: '0951-633-3878' },
		{ name: 'Fire station', number: '0916-197-4504' },
		{ name: 'Municipal hall', number: '+63 53 123 4567' }
	];
	const dial = (number) => number.replace(/[^+\d]/g, '');
	let copied = $state('');
	async function copyNumber(number) {
		try {
			await navigator.clipboard.writeText(dial(number));
			copied = number;
			setTimeout(() => {
				if (copied === number) copied = '';
			}, 2000);
		} catch {
			// Clipboard blocked by the browser: the number stays readable on the page
		}
	}

	/* ── Places ── */
	const christmasPlace = {
		name: 'Christmas at the plaza',
		text: 'The giant tree, the tunnel of lights and the church shine together in the town center.',
		image: plazaNight,
		alt: 'The lit Christmas tree, church and tunnel of lights in the Tanauan plaza at night',
		href: '/Tourism/Tourist-Spots',
		link: 'See the tourist spots',
		focus: 72
	};
	const places = [
		{
			name: 'Skimboarding',
			text: 'Riders meet at Santo Niño Beach every Saturday at 6 AM, and all skill levels are welcome.',
			image: '/Tourism/history/history_skimboarding.jpg',
			alt: 'A skimboarder riding a wave on the clear water of Tanauan',
			href: '/Tourism/Skimboarding',
			link: 'See the skimboarding page'
		},
		{
			name: 'Pasaka Festival',
			text: 'Named after the Waray word for “assumption”, and held every August 15 in honor of Our Lady of the Assumption.',
			image: '/Tourism/pasaka/665342580_3134866316904724_7322023335565184051_n.jpg',
			alt: 'Pasaka Festival dancers in green and gold costumes',
			href: '/Tourism/Pasaka Festival',
			link: 'See the festival'
		},
		{
			name: 'Daba pottery',
			text: 'Daba is the Waray word for clay pot. The potters of Tanauan still shape each one by hand.',
			image: '/Tourism/history/pottery-1.jpg',
			alt: 'Clay pots and jars made in Tanauan',
			href: '/Tourism/Our Products',
			link: 'See local products'
		},
		{
			name: 'The old church',
			text: 'Our Lady of the Assumption Church has stood at the center of town life for generations.',
			image: '/Tourism/church/church-2.jpg',
			focus: 30, // where the bell tower stands, in percent from the left
			alt: 'The bell tower and front of Our Lady of the Assumption Church',
			href: '/Tourism/Cultural Heritage',
			link: 'See the heritage sites'
		}
	];
	const flagPlace = {
		name: 'The town plaza',
		text: 'The flag flies over the wide open plaza, in front of the monument at the center of town.',
		image: flagPhoto,
		alt: 'The Philippine flag above the monument in the Tanauan plaza',
		href: '/Tourism/Tourist-Spots',
		link: 'See the tourist spots',
		focus: 65
	};
	const hopePlace = {
		name: 'Surge of Hope',
		text: 'The memorial to the lives lost in Super Typhoon Yolanda.',
		image: hopePhoto,
		alt: 'The Surge of Hope memorial, figures reaching upward between blue waves',
		href: '/Tourism/Tourist-Spots',
		link: 'See the tourist spots',
		focus: 67
	};
	// On a holiday, the place that belongs to it opens first
	const first = (name) => [...places].sort((a, b) => (b.name === name) - (a.name === name));
	const shownPlaces =
		{
			christmas: [christmasPlace, ...places],
			newyear: [christmasPlace, ...places],
			holyweek: first('The old church'),
			independence: [flagPlace, ...places],
			pasaka: first('Pasaka Festival'),
			undas: first('The old church'),
			yolanda: [hopePlace, ...places]
		}[holiday] ?? places;

	/** A soft light follows the mouse across the services. */
	function followLight(e) {
		const box = e.currentTarget.getBoundingClientRect();
		e.currentTarget.style.setProperty('--x', `${e.clientX - box.left}px`);
		e.currentTarget.style.setProperty('--y', `${e.clientY - box.top}px`);
	}

	/* ── News ── */
	let posts = $derived((data.posts ?? []).slice(0, 6));
	const firstPhoto = (post) => (post.media?.length ? post.media.toString().split(',')[0] : '');
	const postDate = (post) =>
		post.date_added
			? new Date(post.date_added).toLocaleDateString('en-US', {
					month: 'long',
					day: 'numeric',
					year: 'numeric'
				})
			: '';

	let selectedPost = $state(null);
	let isModalOpen = $state(false);
	function openPost(post) {
		selectedPost = post;
		isModalOpen = true;
	}

	const quote =
		'Focusing on municipal infrastructure development, public safety, social welfare programs, and clean governance.';
	const transparency = [
		{ name: 'Full disclosure portal', href: '/full-disclosure-portal' },
		{ name: 'Citizen’s charter', href: '/citizens-charter' },
		{ name: 'Bids and awards', href: '/bids-and-awards' }
	];
</script>

<svelte:head>
	<title>Municipality of Tanauan, Leyte | Official Website</title>
</svelte:head>

<div class="font-inter relative bg-white text-ink" data-holiday={holiday}>
	<DayHero shortcuts={heroShortcuts} {holiday} />

	{#if canPreview}
		<details class="preview">
			<summary>Theme</summary>
			<nav aria-label="Preview a theme">
				{#each [['everyday', 'Everyday'], ...Object.entries(themes).map( ([id, { label }]) => [id, label] )] as [id, label] (id)}
					<a
						href="/?theme={id}"
						data-sveltekit-reload
						aria-current={(holiday ?? 'everyday') === id ? 'true' : undefined}>{label}</a
					>
				{/each}
			</nav>
		</details>
	{/if}

	<!-- Main column and sidebar -->
	<section
		class="paper relative z-10 rounded-t-[1.75rem] pt-24 pb-20 md:rounded-t-[2.5rem] md:pt-28 md:pb-28"
		data-time={timeOfDay}
	>
		{#if theme}<Trim kind={theme.trim} colors={theme.colors} />{/if}
		<div
			class="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)] gap-x-12 gap-y-16 px-6 lg:grid-cols-[minmax(0,1fr)_23rem] xl:gap-x-16"
		>
			<div class="column" style:--height="{mainHeight}px" bind:clientHeight={mainHeight}>
				<div
					class="grid items-center gap-x-10 gap-y-5 rounded-2xl bg-mist px-6 py-7 md:grid-cols-[1fr_auto] md:px-10"
					role="region"
					aria-label="Announcements"
					onmouseenter={() => (isAnnouncementPaused = true)}
					onmouseleave={() => (isAnnouncementPaused = false)}
					onfocusin={() => (isAnnouncementPaused = true)}
				>
					{#key announcement}
						<button
							type="button"
							class="notice min-h-[7.5rem] cursor-pointer text-left md:min-h-[5.5rem]"
							onclick={() => openPost(announcement)}
						>
							<span class="block font-semibold text-lagoon"
								>{announcement.department || 'Municipal government'}</span
							>
							<span class="notice-title mt-1 block text-lg leading-snug font-semibold md:text-xl"
								>{announcement.header.replace(/[🚫🔴⚠️📢]/gu, '').trim()}</span
							>
						</button>
					{/key}
					<div class="flex items-center gap-2">
						{#if announcements.length > 1}
							{#each [[-1, 'Previous announcement', 'M15 5l-7 7 7 7'], [1, 'Next announcement', 'M9 5l7 7-7 7']] as [step, label, d] (label)}
								<button
									type="button"
									class="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white text-lagoon transition-colors hover:bg-lagoon hover:text-white"
									aria-label={label}
									onclick={() => stepAnnouncement(step)}
								>
									<svg
										class="h-5 w-5"
										fill="none"
										stroke="currentColor"
										stroke-width="2.2"
										stroke-linecap="round"
										stroke-linejoin="round"
										viewBox="0 0 24 24"
										aria-hidden="true"><path {d} /></svg
									>
								</button>
							{/each}
						{/if}
						<a href="/News/Local and Abroad" class="plain-link ml-3 py-2 font-semibold text-lagoon"
							>All news</a
						>
					</div>
				</div>

				<section class="mt-14 md:mt-16" aria-labelledby="services-title">
					<div class="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
						<h2 id="services-title" class="font-serif text-3xl font-bold md:text-5xl">
							Municipal services
						</h2>
						<p class="flex gap-6 font-semibold text-lagoon">
							<a href="/citizens-charter" class="plain-link py-2">All services</a>
							<a href="/citizens-charter/forms" class="plain-link py-2">Download forms</a>
						</p>
					</div>
					<p class="mt-3 max-w-xl text-lg leading-relaxed text-slate-700">
						See the requirements, fees and steps before you go to the municipal hall.
					</p>
					<ul
						class="services relative mt-8 grid overflow-hidden rounded-2xl bg-white sm:grid-cols-2"
						onpointermove={followLight}
					>
						{#each services as { name, detail, href } (href)}
							<li class="relative">
								<a
									{href}
									class="cell flex h-full flex-col justify-end px-6 py-6 sm:min-h-44 md:px-8 md:py-7"
								>
									<span
										class="cell-name font-serif text-2xl leading-tight font-bold md:text-[1.7rem]"
										>{name}</span
									>
									<span class="mt-2 block text-slate-700">{detail}</span>
									{#if theme?.trim === 'lights'}
										<span class="ornament"><Parol tails={false} /></span>
									{/if}
								</a>
							</li>
						{/each}
					</ul>
				</section>

				<section id="news" class="mt-16 scroll-mt-28 md:mt-20" aria-labelledby="news-title">
					<div class="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
						<h2 id="news-title" class="font-serif text-3xl font-bold md:text-5xl">Latest news</h2>
						<a href="/News/Local and Abroad" class="plain-link py-2 font-semibold text-lagoon"
							>All local and abroad news</a
						>
					</div>
					<div class="mt-8">
						{#if posts.length}
							<div>
								{#each posts as post, index (post.id)}
									{@const photo = firstPhoto(post)}
									<article class={index ? 'border-t border-slate-200 py-7' : 'pb-9'}>
										<button
											type="button"
											class="story w-full cursor-pointer text-left {index
												? 'grid items-start gap-6 sm:grid-cols-[1fr_11rem]'
												: 'block'}"
											onclick={() => openPost(post)}
										>
											{#if photo && !index}
												<span
													class="relative mb-6 block aspect-[16/9] overflow-hidden rounded-2xl bg-mist"
												>
													<img src={photo} alt="" class="photo-drift" use:drift />
												</span>
											{/if}
											<span class="block min-w-0">
												<span class="block text-sm text-slate-600">{postDate(post)}</span>
												<span
													class="story-title mt-1.5 block leading-snug font-bold {index
														? 'text-xl'
														: 'text-2xl md:text-3xl'}">{post.header}</span
												>
												<span
													class="mt-2 leading-relaxed text-slate-700 {index
														? 'line-clamp-2'
														: 'line-clamp-3 text-lg'}">{post.content}</span
												>
											</span>
											{#if photo && index}
												<img
													src={photo}
													alt=""
													loading="lazy"
													class="hidden aspect-[4/3] w-full rounded-lg object-cover sm:block"
												/>
											{/if}
										</button>
									</article>
								{/each}
							</div>
						{:else}
							<div class="flex flex-col items-start justify-center rounded-2xl bg-mist p-8 md:p-14">
								<p class="font-serif text-2xl font-bold text-balance md:text-3xl">
									No news has been posted here yet
								</p>
								<p class="mt-4 max-w-md text-lg leading-relaxed text-slate-700">
									The municipality also shares updates on its official Facebook page.
								</p>
								<a
									href="https://www.facebook.com/BetterAndBrighterTanauan"
									target="_blank"
									rel="noopener"
									class="mt-7 rounded-full bg-lagoon px-6 py-3 font-semibold text-white transition-colors hover:bg-deep"
									>Open the Facebook page</a
								>
							</div>
						{/if}
					</div>
				</section>
			</div>

			<aside
				class="column -mb-6 gap-6 md:columns-2 lg:columns-1"
				style:--height="{sideHeight}px"
				bind:clientHeight={sideHeight}
				aria-label="Weather, emergency numbers and municipal links"
			>
				<div class="mb-6 break-inside-avoid"><LiveSky /></div>

				<section class="card bg-white" aria-labelledby="emergency-title">
					<div class="bg-[#b3261e] px-6 py-4 text-white">
						<h2 id="emergency-title" class="font-serif text-xl font-bold">Emergency numbers</h2>
						<p class="mt-0.5 text-sm">Rescue, police and fire answer 24 hours a day</p>
					</div>
					<ul class="px-6 py-2">
						{#each hotlines as { name, number } (number)}
							<li class="flex items-center gap-2 border-b border-slate-200 py-3 last:border-0">
								<div class="min-w-0 flex-1">
									<p class="text-sm text-slate-600">{name}</p>
									<p class="text-[1.05rem] font-bold whitespace-nowrap">{number}</p>
								</div>
								<button
									type="button"
									class="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-slate-600 transition-colors hover:bg-mist hover:text-lagoon"
									aria-label="Copy the {name} number"
									onclick={() => copyNumber(number)}
								>
									<svg
										class="h-5 w-5"
										fill="none"
										stroke="currentColor"
										stroke-width="2"
										stroke-linecap="round"
										stroke-linejoin="round"
										viewBox="0 0 24 24"
										aria-hidden="true"
									>
										<path d={copied === number ? 'M5 13l4 4L19 7' : 'M9 9h10v11H9zM5 15V4h10'} />
									</svg>
								</button>
								<a
									href="tel:{dial(number)}"
									class="shrink-0 rounded-full bg-[#b3261e] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#8c1c16]"
									aria-label="Call {name}, {number}">Call</a
								>
							</li>
						{/each}
					</ul>
					<p class="sr-only" aria-live="polite">{copied ? 'Number copied' : ''}</p>
					<a
						href="/Contact"
						class="block bg-mist px-6 py-3.5 text-center font-semibold text-lagoon transition-colors hover:bg-lagoon hover:text-white"
						>Full contact directory</a
					>
				</section>

				<section class="card bg-white" aria-labelledby="mayor-title">
					<div class="relative aspect-[16/9] overflow-hidden">
						<img
							src="/Tourism/municipyo/municipyo-2.jpg"
							alt="The municipal hall of Tanauan"
							loading="lazy"
							class="photo-drift"
							use:drift
						/>
						<div class="mayor-shade absolute inset-0"></div>
						<div class="absolute inset-x-6 bottom-4 text-white">
							<h2 id="mayor-title" class="font-serif text-2xl font-bold">Hon. Gina Merilo</h2>
							<p class="text-sm">Municipal Mayor</p>
						</div>
					</div>
					<div class="p-6">
						<blockquote class="leading-relaxed text-pretty">“{quote}”</blockquote>
						<a
							href="/Mayors Corner"
							class="mt-4 inline-block rounded-full bg-lagoon px-5 py-2.5 font-semibold text-white transition-colors hover:bg-deep"
							>Meet the mayor</a
						>
					</div>
				</section>

				<section class="card bg-white p-6" aria-labelledby="transparency-title">
					<div class="flex items-center gap-4">
						<img
							src="/images/Ph transpaency.webp"
							alt="Transparency Seal"
							loading="lazy"
							class="h-14 w-14 object-contain"
						/>
						<h2 id="transparency-title" class="font-serif text-xl font-bold">Transparency</h2>
					</div>
					<ul class="mt-3">
						{#each transparency as { name, href } (href)}
							<li>
								<a {href} class="service block py-3 font-semibold text-lagoon">{name}</a>
							</li>
						{/each}
					</ul>
				</section>

				<section class="card bg-white p-6" aria-labelledby="facebook-title">
					<h2 id="facebook-title" class="font-serif text-xl font-bold">On Facebook</h2>
					<div
						class="mt-4 h-[360px] overflow-hidden rounded-lg bg-mist"
						bind:clientWidth={facebookWidth}
					>
						{#if facebookWidth}
							<iframe
								src="https://www.facebook.com/plugins/page.php?href=https://www.facebook.com/BetterAndBrighterTanauan&tabs=timeline&width={facebookWidth}&height=360&small_header=true&adapt_container_width=true&hide_cover=false&show_facepile=false&appId"
								title="Tanauan Facebook page"
								width={facebookWidth}
								height="360"
								loading="lazy"
								allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
								allowfullscreen
							></iframe>
						{/if}
					</div>
				</section>
			</aside>
		</div>
	</section>

	<!-- Places -->
	<section class="relative z-10 bg-deep text-white" aria-labelledby="places-title">
		{#if theme}<Trim kind={theme.trim} colors={theme.colors} sides={false} dark />{/if}
		<div
			class="mx-auto flex max-w-[110rem] flex-wrap items-end justify-between gap-x-12 gap-y-6 px-6 pt-20 pb-10 md:px-12 md:pt-28 md:pb-14"
		>
			<h2
				id="places-title"
				class="font-serif text-[clamp(2.6rem,7.4vw,8rem)] leading-[0.98] font-bold text-balance"
			>
				Come and see Tanauan
			</h2>
			<a
				href="/Tourism/Tourist-Spots"
				class="rounded-full bg-gold px-6 py-3 font-semibold text-deep transition-colors hover:bg-white"
				>All tourist spots</a
			>
		</div>
		<Places places={shownPlaces} />
	</section>
</div>

<Modal bind:open={isModalOpen} title={selectedPost?.header || ''} size="max-w-2xl">
	{#if selectedPost}
		{@const photo = firstPhoto(selectedPost)}
		<div class="font-inter space-y-5 text-ink">
			{#if photo}
				<img src={photo} alt="" class="max-h-96 w-full rounded-lg object-cover" />
			{/if}
			{#if postDate(selectedPost)}
				<p class="text-sm text-slate-600">{postDate(selectedPost)}</p>
			{/if}
			<p class="leading-relaxed whitespace-pre-line">{selectedPost.content}</p>
			<div class="flex flex-wrap gap-3 pt-2">
				{#if selectedPost.link}
					<a
						href={selectedPost.link}
						target="_blank"
						rel="noopener noreferrer"
						class="rounded-full bg-lagoon px-6 py-3 font-semibold text-white hover:bg-deep"
						>Open the attached link</a
					>
				{/if}
				<button
					type="button"
					onclick={() => (isModalOpen = false)}
					class="cursor-pointer rounded-full border border-lagoon px-6 py-3 font-semibold text-lagoon hover:bg-mist"
					>Close</button
				>
			</div>
		</div>
	{/if}
</Modal>

<style>
	/* Paper and light of the time of day */
	.paper {
		--paper: #f6f9fa;
		--light: 255 214 120;
		background: var(--paper);
	}
	.paper[data-time='dawn'] {
		--paper: #fbf6f0;
		--light: 255 190 105;
	}
	.paper[data-time='dusk'] {
		--paper: #f7f4f8;
		--light: 255 176 140;
	}
	.paper[data-time='night'] {
		--paper: #eff4f7;
		--light: 255 204 96;
	}
	/* Christmas and New Year: pine green, lantern red and gold through the whole page */
	:is([data-holiday='christmas'], [data-holiday='newyear']) {
		--color-deep: #08261d;
		--color-ink: #12291f;
		--color-lagoon: #17573d;
		--color-mist: #e7f0e8;
	}
	:is([data-holiday='christmas'], [data-holiday='newyear']) .paper {
		--paper: #f7faf5;
		--light: 255 206 110;
	}
	/* Holy Week: the violet of the season */
	[data-holiday='holyweek'] {
		--color-deep: #26183a;
		--color-ink: #2a1f3a;
		--color-lagoon: #5a3d85;
		--color-mist: #ede8f4;
	}
	[data-holiday='holyweek'] .paper {
		--paper: #f8f6fb;
		--light: 226 205 255;
	}
	/* Independence Day: the blue and yellow of the flag */
	[data-holiday='independence'] {
		--color-deep: #0b1f56;
		--color-ink: #111d42;
		--color-lagoon: #1b45a8;
		--color-mist: #e6ecfa;
	}
	[data-holiday='independence'] .paper {
		--paper: #f6f8fd;
		--light: 255 218 92;
	}
	/* Pasaka: the magenta and gold of the festival */
	[data-holiday='pasaka'] {
		--color-deep: #3d0832;
		--color-ink: #331029;
		--color-lagoon: #a80f5b;
		--color-mist: #fce8f1;
	}
	[data-holiday='pasaka'] .paper {
		--paper: #fef8fb;
		--light: 255 208 74;
	}
	/* Undas and the Yolanda remembrance: quiet night blue and candlelight */
	:is([data-holiday='undas'], [data-holiday='yolanda']) {
		--color-deep: #0c1a2c;
		--color-ink: #17253a;
		--color-lagoon: #2c4f74;
		--color-mist: #e8eef4;
	}
	:is([data-holiday='undas'], [data-holiday='yolanda']) .paper {
		--paper: #f5f7f9;
		--light: 255 214 140;
	}
	.ornament {
		display: none;
		position: absolute;
		top: 1.25rem;
		right: 1.25rem;
		width: 2.25rem;
		filter: saturate(0.55) opacity(0.55);
		transition:
			filter 0.35s,
			transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
	}
	.cell:hover .ornament,
	.cell:focus-visible .ornament {
		filter: drop-shadow(0 0 10px rgb(244 183 64 / 0.9));
		transform: rotate(72deg) scale(1.15);
	}
	@media (min-width: 640px) {
		.ornament {
			display: block;
		}
	}
	@media (hover: none) {
		.ornament {
			filter: none;
		}
	}

	/* Only while building, or when the address asks for a theme */
	.preview {
		position: fixed;
		top: 58%;
		right: 0;
		z-index: 38;
		max-height: calc(100svh - 6rem);
		overflow-y: auto;
		border-radius: 0.75rem 0 0 0.75rem;
		background: #fff;
		font-size: 0.875rem;
		font-weight: 600;
		box-shadow: 0 6px 24px rgb(0 0 0 / 0.3);
	}
	/* The open list is taller than the space under the tab, so it hangs from below the menu */
	.preview[open] {
		top: 5rem;
	}
	.preview summary {
		cursor: pointer;
		list-style: none;
		padding: 0.6rem 0.75rem;
	}
	.preview a {
		display: block;
		padding: 0.6rem 1.25rem 0.6rem 0.75rem;
	}
	.preview a[aria-current] {
		background: var(--color-lagoon);
		color: #fff;
	}

	.notice {
		animation: appear 0.6s both;
	}
	@keyframes appear {
		from {
			opacity: 0;
		}
	}

	/* One sheet of services, lit by the mouse */
	.services::before {
		content: '';
		position: absolute;
		inset: 0;
		background: radial-gradient(
			20rem circle at var(--x, 50%) var(--y, 50%),
			rgb(var(--light) / 0.75),
			transparent
		);
		opacity: 0;
		transition: opacity 0.4s;
	}
	@media (hover: hover) {
		.services:hover::before {
			opacity: 1;
		}
	}
	.services li {
		box-shadow:
			1px 0 0 #dbe5e8,
			0 1px 0 #dbe5e8;
	}
	.cell-name {
		align-self: flex-start;
		background: linear-gradient(var(--color-gold), var(--color-gold)) 0 100% / 0 3px no-repeat;
		padding-bottom: 0.12em;
		transition: background-size 0.45s cubic-bezier(0.16, 1, 0.3, 1);
	}
	.cell:hover .cell-name,
	.cell:focus-visible .cell-name {
		background-size: 100% 3px;
	}
	.cell:focus-visible {
		outline: 3px solid var(--color-lagoon);
		outline-offset: -3px;
	}

	.plain-link {
		text-decoration: underline;
		text-decoration-color: var(--color-gold);
		text-underline-offset: 0.35em;
		text-decoration-thickness: 1.5px;
	}
	.plain-link:hover {
		text-decoration-thickness: 3px;
	}
	.service {
		background:
			linear-gradient(var(--color-gold), var(--color-gold)) 0 100% / 0 3px no-repeat,
			linear-gradient(#cbd9dc, #cbd9dc) 0 100% / 100% 1px no-repeat;
		transition: background-size 0.45s cubic-bezier(0.16, 1, 0.3, 1);
	}
	.service:hover,
	.service:focus-visible {
		background-size:
			100% 3px,
			100% 1px;
	}
	.notice:hover .notice-title,
	.story:hover .story-title {
		text-decoration: underline;
		text-decoration-color: var(--color-gold);
		text-underline-offset: 0.2em;
	}
	.card {
		margin-bottom: 1.5rem;
		break-inside: avoid;
		overflow: hidden;
		border-radius: 1.25rem;
		box-shadow:
			0 1px 2px rgb(11 42 60 / 0.08),
			0 14px 34px -18px rgb(11 42 60 / 0.3);
	}
	.mayor-shade {
		background: linear-gradient(to top, rgb(6 32 44 / 0.9), transparent 75%);
	}
	@media (min-width: 1024px) {
		.column {
			position: sticky;
			top: min(7rem, calc(100vh - var(--height) - 2rem));
			align-self: start;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.notice {
			animation: none;
		}
	}
</style>
