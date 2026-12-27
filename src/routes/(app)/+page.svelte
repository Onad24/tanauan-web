<script>
	import { onMount } from 'svelte';
	import { gsap } from 'gsap';
	import { ScrollTrigger } from 'gsap/ScrollTrigger';
	import Modal from '$lib/Modal.svelte';
	import HeroRippleCanvas from '$lib/Components/HeroRippleCanvas.svelte';
	import LiveSky from '$lib/home/LiveSky.svelte';
	import { drift, parallax } from '$lib/municipality/motion.js';

	gsap.registerPlugin(ScrollTrigger);

	let { data } = $props();

	/* ── Hero ── */
	const heroContent = [
		{
			image: '/Tourism/church/chruch-1.jpg',
			headline: 'Historic Our Lady Of Assumption Church',
			subtext: 'A testament to our rich cultural heritage and faith'
		},
		{
			image: '/Tourism/skimboarding/skimboarding archive/dagat-5.jpg',
			headline: 'Pristine Coastal Waters',
			subtext: "Experience the beauty of Tanauan's stunning coastline"
		},
		{
			image: '/Tourism/municipyo/municipyo-1.jpg',
			headline: 'Serving Our Community',
			subtext: 'Committed to transparent and efficient governance'
		},
		{
			image: '/Tourism/plaza/plaza-1.jpg',
			headline: 'Heart of Tanauan',
			subtext: 'Where history meets modern community life'
		}
	];
	const heroShortcuts = [
		{ label: 'Business permits', href: '/citizens-charter/business-permit' },
		{ label: 'Birth and marriage records', href: '/citizens-charter/civil-registrar' },
		{ label: 'All services', href: '/citizens-charter' },
		{ label: 'News', href: '/News/Local and Abroad' }
	];
	const SLIDE_TIME = 6000;

	let currentSlide = $state(0);
	let previousSlide = $state(-1);
	let isAutoPlaying = $state(true);
	let isTransitioning = false;
	let heroTimer;

	function startHeroTimer() {
		clearInterval(heroTimer);
		heroTimer = setInterval(() => {
			if (isAutoPlaying && document.visibilityState === 'visible') {
				goToSlide((currentSlide + 1) % heroContent.length);
			}
		}, SLIDE_TIME);
	}

	function goToSlide(index) {
		if (index === currentSlide || isTransitioning) return;
		isTransitioning = true;
		previousSlide = currentSlide;
		currentSlide = index;
		startHeroTimer(); // a full interval for every photo
		setTimeout(() => (isTransitioning = false), 1300);
	}

	function toggleAutoPlay() {
		isAutoPlaying = !isAutoPlaying;
		startHeroTimer(); // in step with the progress bar
	}

	/* ── One scroll moves between the hero and the page below it ── */
	let heroSection;
	let nextSection;
	let isJumping = false;

	function jumpTo(top) {
		isJumping = true;
		window.scrollTo({ top, behavior: 'smooth' });
		setTimeout(() => (isJumping = false), 850);
	}

	function handleWheel(e) {
		if (isJumping || document.body.style.overflow === 'hidden') return;
		const heroHeight = heroSection.offsetHeight;
		const y = window.scrollY;
		if (y < heroHeight * 0.35 && e.deltaY > 12) {
			e.preventDefault();
			jumpTo(nextSection.offsetTop);
		} else if (y >= heroHeight * 0.7 && y <= heroHeight + 50 && e.deltaY < -12) {
			e.preventDefault();
			jumpTo(0);
		}
	}

	let touchX = 0;
	let touchY = 0;
	function handleTouchStart(e) {
		touchX = e.touches[0].clientX;
		touchY = e.touches[0].clientY;
	}
	function handleTouchMove(e) {
		if (isJumping || document.body.style.overflow === 'hidden') return;
		const deltaX = e.touches[0].clientX - touchX;
		const deltaY = e.touches[0].clientY - touchY;
		if (Math.abs(deltaY) < Math.abs(deltaX) * 1.2) return;
		const heroHeight = heroSection.offsetHeight;
		const y = window.scrollY;
		if (y < 40 && deltaY < -28) {
			if (e.cancelable) e.preventDefault();
			jumpTo(nextSection.offsetTop);
		} else if (y <= heroHeight + 60 && y >= heroHeight * 0.6 && deltaY > 28) {
			if (e.cancelable) e.preventDefault();
			jumpTo(0);
		}
	}

	onMount(() => {
		const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (calm) {
			isAutoPlaying = false;
			isAnnouncementPaused = true;
		} else {
			window.addEventListener('wheel', handleWheel, { passive: false });
			window.addEventListener('touchstart', handleTouchStart, { passive: true });
			window.addEventListener('touchmove', handleTouchMove, { passive: false });
		}
		startHeroTimer();
		const announcementTimer = setInterval(() => {
			if (!isAnnouncementPaused) stepAnnouncement(1);
		}, 5500);

		return () => {
			clearInterval(heroTimer);
			clearInterval(announcementTimer);
			window.removeEventListener('wheel', handleWheel);
			window.removeEventListener('touchstart', handleTouchStart);
			window.removeEventListener('touchmove', handleTouchMove);
		};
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
				'Tanauan 24/7 Emergency Hotlines Active: Rescue 0912-936-6706 | PNP 0951-163-3878 | BFP 0916-197-4504',
			content:
				'The Tanauan Municipal Disaster Risk Reduction and Management Office (MDRRMO) reminds all residents that 24/7 Emergency Dispatch is on full operational standby.\n\n• Tanauan Rescue / Ambulance: 0912-936-6706 / 0916-197-7360\n• Philippine National Police (Tanauan MPS): 0951-163-3878 / 0917-120-5207\n• Bureau of Fire Protection (Tanauan Fire Station): 0916-197-4504 / 0922-344-8887\n• Municipal Hall Switchboard: +63 53 123 4567\n\nSave these emergency contacts on your mobile phones.'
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
		{ name: 'Police', number: '0951-163-3878' },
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
			text: 'Named after the Waray word meaning “to invite”, and held every August 1 to 15 in honor of Our Lady of the Assumption.',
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
			alt: 'The bell tower and front of Our Lady of the Assumption Church',
			href: '/Tourism/Cultural Heritage',
			link: 'See the heritage sites'
		}
	];

	/** Each photo slides over the one before it, which sinks back and darkens. */
	function stack(node) {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return {};
		const context = gsap.context(() => {
			const panels = gsap.utils.toArray('.place');
			panels.forEach((panel, i) => {
				const arriving = { trigger: panel, start: 'top bottom', end: 'top top', scrub: true };
				gsap.fromTo(
					panel.querySelector('img'),
					{ yPercent: -14, scale: 1.18 },
					{ yPercent: 0, scale: 1, ease: 'none', scrollTrigger: arriving }
				);
				gsap.from(panel.querySelectorAll('.rise'), {
					yPercent: 110,
					duration: 1,
					stagger: 0.08,
					ease: 'power3.out',
					scrollTrigger: { trigger: panel, start: 'top 45%' }
				});
				if (i) {
					gsap.to(panels[i - 1].querySelector('.place-inner'), {
						scale: 0.93,
						opacity: 0.35,
						ease: 'none',
						scrollTrigger: { ...arriving }
					});
				}
			});
		}, node);
		return { destroy: () => context.revert() };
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

<div class="font-inter relative bg-white text-ink">
	<!-- Hero -->
	<section
		bind:this={heroSection}
		class="relative h-screen min-h-[640px] overflow-hidden bg-deep text-white"
	>
		<div class="absolute inset-0" use:parallax={0.25}>
			{#each heroContent as content, index (content.image)}
				<div
					class="slide absolute inset-0 overflow-hidden"
					class:current={currentSlide === index}
					class:previous={previousSlide === index}
					class:first={previousSlide === -1}
					aria-hidden={currentSlide !== index}
				>
					<img
						src={content.image}
						alt={content.headline}
						loading={index === 0 ? 'eager' : 'lazy'}
						decoding={index === 0 ? 'sync' : 'async'}
						class="h-full w-full object-cover"
					/>
				</div>
			{/each}
		</div>
		<div class="hero-shade pointer-events-none absolute inset-0 z-[3]"></div>
		<div class="absolute inset-0 z-[4]"><HeroRippleCanvas /></div>

		<div
			class="pointer-events-none absolute inset-0 z-20 mx-auto flex max-w-[92rem] flex-col justify-end px-6 pb-8 md:px-12 md:pb-10"
		>
			<h1 class="font-serif font-bold">
				<span class="line text-[clamp(1.5rem,3.2vw,3rem)]"><span>Welcome to</span></span>
				<span class="line hero-name leading-[0.95]"
					><span style="animation-delay:0.12s">Tanauan, <br class="sm:hidden" />Leyte</span></span
				>
			</h1>

			<div
				class="hero-foot mt-7 flex flex-col gap-6 md:mt-9 lg:flex-row lg:items-end lg:justify-between lg:gap-16"
			>
				<div class="pointer-events-auto w-full max-w-2xl">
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
					<ul class="mt-3 flex flex-wrap gap-x-6 text-sm font-medium md:text-base">
						{#each heroShortcuts as { label, href } (href)}
							<li><a {href} class="plain-link inline-block py-2">{label}</a></li>
						{/each}
					</ul>
				</div>

				<div class="pointer-events-auto max-w-[17rem] lg:mr-20 lg:w-80 lg:max-w-none">
					{#key currentSlide}
						<div class="caption">
							<p class="leading-snug font-semibold">{heroContent[currentSlide].headline}</p>
							<p class="mt-1 hidden text-sm text-white/90 md:block">
								{heroContent[currentSlide].subtext}
							</p>
						</div>
					{/key}
					<div class="mt-1 flex items-center">
						<div class="flex flex-1 gap-2">
							{#each heroContent as content, index (content.image)}
								<button
									type="button"
									onclick={() => goToSlide(index)}
									class="group flex h-11 flex-1 cursor-pointer items-center"
									aria-label="Show photo {index + 1}: {content.headline}"
									aria-current={currentSlide === index}
								>
									<span
										class="relative block h-1 w-full overflow-hidden rounded-full bg-white/45 transition-colors group-hover:bg-white/75"
									>
										{#if currentSlide === index}
											{#key isAutoPlaying}
												<span
													class="absolute inset-0 rounded-full bg-gold"
													class:slide-progress={isAutoPlaying}
												></span>
											{/key}
										{/if}
									</span>
								</button>
							{/each}
						</div>
						<button
							type="button"
							onclick={toggleAutoPlay}
							class="ml-3 flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-white/20"
							aria-label={isAutoPlaying ? 'Pause slideshow' : 'Play slideshow'}
						>
							<svg class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
								{#if isAutoPlaying}
									<path d="M7 5h3.500v14H7zM13.500 5H17v14h-3.500z" />
								{:else}
									<path d="M8 5l11 7-11 7z" />
								{/if}
							</svg>
						</button>
					</div>
				</div>
			</div>
		</div>
	</section>

	<!-- Main column and sidebar -->
	<section bind:this={nextSection} class="bg-slate-50 pt-28 pb-20 md:pt-32 md:pb-28">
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
						<h2 id="services-title" class="font-serif text-3xl font-bold md:text-[2.6rem]">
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
					<div class="mt-4">
						<ul class="services grid sm:grid-cols-2 sm:gap-x-10">
							{#each services as { name, detail, href } (href)}
								<li>
									<a {href} class="service block py-6">
										<span class="font-serif text-2xl font-bold md:text-[1.7rem]">{name}</span>
										<span class="mt-1.5 block text-slate-700">{detail}</span>
									</a>
								</li>
							{/each}
						</ul>
					</div>
				</section>

				<section id="news" class="mt-16 scroll-mt-28 md:mt-20" aria-labelledby="news-title">
					<div class="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
						<h2 id="news-title" class="font-serif text-3xl font-bold md:text-[2.6rem]">
							Latest news
						</h2>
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
							>Read the mayor’s message</a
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
	<section class="bg-deep text-white" aria-labelledby="places-title" use:stack>
		<div
			class="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-x-12 gap-y-6 px-6 py-20 md:py-28"
		>
			<h2
				id="places-title"
				class="max-w-3xl font-serif text-4xl leading-[1.08] font-bold text-balance md:text-6xl"
			>
				Come and see Tanauan
			</h2>
			<a
				href="/Tourism/Tourist-Spots"
				class="rounded-full bg-gold px-6 py-3 font-semibold text-deep transition-colors hover:bg-white"
				>All tourist spots</a
			>
		</div>
		{#each places as { name, text, image, alt, href, link } (name)}
			<div class="place sticky top-0 h-svh min-h-[34rem] overflow-hidden bg-deep">
				<div class="place-inner absolute inset-0 overflow-hidden">
					<img
						src={image}
						{alt}
						loading="lazy"
						class="absolute inset-0 h-full w-full object-cover"
					/>
					<div class="place-shade absolute inset-0"></div>
					<div
						class="absolute inset-x-0 bottom-0 mx-auto max-w-[92rem] px-6 pb-14 md:px-12 md:pb-20"
					>
						<h3
							class="overflow-hidden pb-[0.08em] font-serif text-[clamp(2.4rem,8.5vw,8.5rem)] leading-none font-bold"
						>
							<span class="rise block">{name}</span>
						</h3>
						<div class="mt-4 overflow-hidden md:mt-6">
							<div class="rise max-w-xl pr-16 md:pr-0">
								<p class="text-lg leading-relaxed md:text-xl">{text}</p>
								<a {href} class="plain-link mt-3 inline-block py-2 font-semibold">{link}</a>
							</div>
						</div>
					</div>
				</div>
			</div>
		{/each}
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
	/* Hero photos: the new one wipes in over the one before it */
	.slide {
		visibility: hidden;
	}
	.slide.previous {
		visibility: visible;
		z-index: 1;
	}
	.slide.current {
		visibility: visible;
		z-index: 2;
		animation: wipe 1.25s cubic-bezier(0.76, 0, 0.24, 1);
	}
	.slide.first {
		animation: none;
	}
	.slide.current img {
		animation: settle 7s cubic-bezier(0.2, 0.6, 0.3, 1) both;
	}
	@keyframes wipe {
		from {
			clip-path: inset(0 0 0 100%);
		}
		to {
			clip-path: inset(0);
		}
	}
	@keyframes settle {
		from {
			transform: scale(1.12);
		}
	}
	.hero-shade {
		background:
			linear-gradient(to bottom, rgb(6 32 44 / 0.65), transparent 24%),
			linear-gradient(to top, rgb(6 32 44 / 0.92), rgb(6 32 44 / 0.55) 42%, transparent 80%);
	}
	@media (max-width: 639px) {
		.hero-shade {
			background:
				linear-gradient(to bottom, rgb(6 32 44 / 0.65), transparent 20%),
				linear-gradient(to top, rgb(6 32 44 / 0.94), rgb(6 32 44 / 0.62) 72%, transparent);
		}
	}
	.hero-name {
		font-size: clamp(3.4rem, 17vw, 7rem);
	}
	@media (min-width: 640px) {
		.hero-name {
			font-size: min(9.6vw, 9.5rem);
			white-space: nowrap;
		}
	}
	.line {
		display: block;
		overflow: hidden;
		padding-block: 0.06em;
	}
	.line > span {
		display: block;
		animation: rise 1.1s cubic-bezier(0.16, 1, 0.3, 1) both;
	}
	@keyframes rise {
		from {
			transform: translateY(110%);
		}
	}
	.hero-foot {
		animation: appear 0.9s 0.5s both;
	}
	.caption,
	.notice {
		animation: appear 0.6s both;
	}
	@keyframes appear {
		from {
			opacity: 0;
		}
	}
	.search {
		transition: box-shadow 0.25s;
	}
	.search:hover {
		box-shadow: 0 0 0 5px rgb(244 183 64 / 0.45);
	}
	.slide-progress {
		transform-origin: left;
		animation: fill 6s linear both;
	}
	@keyframes fill {
		from {
			transform: scaleX(0);
		}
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
	.place-shade {
		background: linear-gradient(
			to top,
			rgb(6 32 44 / 0.92),
			rgb(6 32 44 / 0.5) 38%,
			transparent 72%
		);
	}
	.place-inner {
		transform-origin: center bottom;
	}

	@media (prefers-reduced-motion: reduce) {
		.slide.current,
		.slide.current img,
		.line > span,
		.hero-foot,
		.caption,
		.notice,
		.slide-progress {
			animation: none;
		}
	}
</style>
