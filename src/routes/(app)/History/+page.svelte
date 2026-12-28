<!-- HistorySection.svelte -->
<script>
	import { onMount, onDestroy } from 'svelte';
	import { gsap } from 'gsap';
	import { ScrollTrigger } from 'gsap/ScrollTrigger';

	// Register ScrollTrigger plugin
	gsap.registerPlugin(ScrollTrigger);

	let container;
	let ctx;
	let activeEvent = 0;

	const yearsOfHistory = new Date().getFullYear() - 1701;

	const culturalHeritage = [
		{
			title: 'Pottery & Crafts',
			image: '/Tourism/history/pottery-1.jpg',
			content:
				'Barangay Canramos is renowned for its talented potters and as a source of quality clay, keeping traditional craftsmanship alive.'
		},
		{
			title: 'Pasaka Festival',
			image: '/Tourism/history/history_pasaka.jpg',
			content:
				'Derived from the Waray word for "assumption," this festival celebrates Nuestra Señora de la Asuncion every August 15th.'
		},
		{
			title: 'Skimboarding',
			image: '/Tourism/history/history_skimboarding.jpg',
			content:
				'Popular in the summer months when the waves are ideal, skimboarding combines elements of surfing and skateboarding. The town has produced skilled riders who compete in local and regional events.'
		},
		{
			title: 'Balinsasayaw Singers',
			image: '/images/singers.png',
			content:
				'With Danny Basas as musical director and composer of the Tanauan Hymn, they continue to entertain local and international visitors.'
		}
	];

	const timelineEvents = [
		{
			year: '1661',
			title: 'The Arrival',
			content:
				'Juanillo Siengco and his companions reached the eastern coast of Leyte and settled beside the families already living there.'
		},
		{
			year: '1687',
			title: 'Faith Takes Root',
			content:
				'Jesuit missionaries visited the settlement, planting the seeds of Christianity that would grow into the deep spiritual heritage Tanauan holds today.'
		},
		{
			year: '1701',
			title: 'Birth of a Municipality',
			content:
				'Tanauan was formally established with its first town officials appointed under Spanish colonial rule, marking the beginning of organized governance.'
		},
		{
			year: '1704',
			title: 'Church of Our Lady',
			content:
				'The Church of Our Lady of the Assumption was completed, becoming one of the oldest and most historically significant religious structures in Leyte.',
			image: '/Tourism/church/church-2.jpg',
			alt: 'Bell tower and facade of the Church of Our Lady of the Assumption'
		},
		{
			year: '1852',
			title: "Tolosa's Independence",
			content:
				'The adjacent town of Tolosa, once part of Tanauan, gained its autonomy through a petition to the Spanish government.'
		},
		{
			year: '1850s',
			title: 'A Fortified Church',
			content:
				'In the 1850s and 1860s, Fr. Francisco de Paula Marquez enlarged the church and fortified it with watchtowers. It sheltered townspeople during typhoons and pirate attacks.'
		},
		{
			year: '1906',
			title: 'Rise of Intellectuals',
			content:
				"Don Jaime C. de Veyra became the first Filipino Governor of Leyte, cementing Tanauan's reputation as the 'Cradle of Intellectuals' (Bungto Han Kamag-araman)."
		},
		{
			year: '1943',
			title: 'The Town Burns',
			content:
				'Guerrillas burned part of the town so Japanese forces could not make full use of it. The municipal building, its records, and large Spanish-style houses along Calle Real were lost.'
		},
		{
			year: '1944',
			title: 'Liberation Day',
			content: 'Tanauan became a base for the US Sixth Army during the liberation of Leyte.'
		},
		{
			year: '2013',
			title: 'Rising from Yolanda',
			content:
				'Typhoon Yolanda devastated the municipality, but the resilient spirit of Tanauananons shone through as the community rebuilt stronger than ever.'
		}
	];

	// Split so each word can light up as the reader scrolls; `key` marks local terms
	const nameStory = [
		{
			text: 'The town derived its name from a majestic Molave tree that served as a natural lookout tower for early inhabitants. From this vantage point, a sentinel would keep watch for Moro pirates who frequently raided coastal communities. A hollow trunk called a'
		},
		{ text: '“bayog”', key: true },
		{
			text: 'was hung from the tree and struck to signal danger, prompting residents to seek refuge in a stone-walled fort known as a'
		},
		{ text: '“cuta.”', key: true }
	].flatMap(({ text, key }) => text.split(' ').map((word) => ({ word, key })));

	const quote = 'The spirit of the Tanauananon cannot be broken—only strengthened.'.split(' ');

	const notableFigures = [
		{
			name: 'Don Jaime C. de Veyra',
			title: 'First Filipino Governor of Leyte',
			achievements:
				'Philippine Commission member, Resident Commissioner to Washington D.C., National Researcher, and Director of the Institute of National Language from 1937 to 1941'
		},
		{
			name: 'Pastor Navarro, Juan de Veyra, and Honorio Lopez',
			title: 'Governors of Leyte',
			achievements: 'Three more leaders from Tanauan who served the province'
		},
		{
			name: 'Aleja de la Cruz',
			title: 'Pioneer in Education',
			achievements: "Known as 'Manang Elek', she paved the way for education in Tanauan"
		},
		{
			name: 'Maria M. Lobiano',
			title: 'Honored Scholar',
			achievements:
				'Received a unique award for studiousness, progress, and conduct at Colegio de la Concordia in Manila'
		},
		{
			name: 'Florencia Espina',
			title: 'Healthcare Pioneer',
			achievements: 'One of the first six Filipino nurses in 1910'
		},
		{
			name: 'Pedro A. Villegas',
			title: 'WWII Hero',
			achievements: 'Refused to serve Japanese forces, joined guerrilla resistance'
		}
	];

	onMount(() => {
		ctx = gsap.context(() => {
			// Current timeline year: runs for everyone, including reduced motion
			gsap.utils.toArray('.era').forEach((era, i) => {
				ScrollTrigger.create({
					trigger: era,
					start: 'top 55%',
					end: 'bottom 55%',
					onToggle: (self) => self.isActive && (activeEvent = i)
				});
			});

			const mm = gsap.matchMedia();

			mm.add('(prefers-reduced-motion: no-preference)', () => {
				const hero = container.querySelector('.hero');

				// Hero: daybreak on load
				gsap
					.timeline({ defaults: { ease: 'power3.out' } })
					.from('.sun', { attr: { cy: 640 }, duration: 2.4 }, 0)
					.from('.hero-tree-art', { xPercent: 14, opacity: 0, duration: 1.6 }, 0.1)
					.from('.hero-line', { yPercent: 110, duration: 1.2, stagger: 0.12 }, 0.3)
					.from('.hero-lead', { opacity: 0, duration: 1 }, 0.9);

				// Hero: each layer falls away at its own depth
				gsap.utils.toArray('.hero [data-depth]').forEach((layer) => {
					gsap.to(layer, {
						y: () => hero.offsetHeight * Number(layer.dataset.depth),
						ease: 'none',
						scrollTrigger: {
							trigger: hero,
							start: 'top top',
							end: 'bottom top',
							scrub: true,
							invalidateOnRefresh: true
						}
					});
				});

				// Words light up as they are read
				gsap.utils.toArray('.read-along').forEach((block) => {
					gsap.from(block.querySelectorAll('.word'), {
						opacity: 0.18,
						stagger: 0.1,
						ease: 'none',
						scrollTrigger: { trigger: block, start: 'top 80%', end: 'bottom 45%', scrub: 0.4 }
					});
				});
				gsap.from('.name-word', {
					xPercent: -12,
					ease: 'none',
					scrollTrigger: {
						trigger: '.name-word',
						start: 'top bottom',
						end: 'top 45%',
						scrub: 0.6
					}
				});

				// Two families flow into one
				const union = gsap.timeline({
					scrollTrigger: { trigger: '.rivers', start: 'top 75%', end: 'bottom 60%', scrub: 0.6 }
				});
				union
					.from('.river', { strokeDashoffset: 1, ease: 'none', duration: 1 })
					.from('.union', { opacity: 0, scale: 0.8, duration: 0.3 }, 0.85);

				// Timeline thread
				gsap.from('.era-thread', {
					scaleY: 0,
					transformOrigin: 'top',
					ease: 'none',
					scrollTrigger: { trigger: '.eras', start: 'top 55%', end: 'bottom 55%', scrub: true }
				});

				// Photos drift inside their frames
				gsap.utils.toArray('.drift').forEach((photo) => {
					gsap.fromTo(
						photo,
						{ yPercent: -11 },
						{
							yPercent: 11,
							ease: 'none',
							scrollTrigger: {
								trigger: photo.parentElement,
								start: 'top bottom',
								end: 'bottom top',
								scrub: true
							}
						}
					);
				});

				gsap.utils.toArray('.stat-number').forEach((stat) => {
					const counter = { value: 0 };
					gsap.to(counter, {
						value: Number(stat.dataset.target),
						duration: 1.8,
						ease: 'power2.out',
						scrollTrigger: { trigger: stat, start: 'top 90%' },
						onUpdate: () => (stat.textContent = Math.round(counter.value))
					});
				});

				gsap.from('.person-rule', {
					scaleX: 0,
					transformOrigin: 'left',
					duration: 1.1,
					stagger: 0.15,
					ease: 'power3.inOut',
					scrollTrigger: { trigger: '.people', start: 'top 80%' }
				});
			});

			// Wide screens: the two photo columns pass each other
			mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
				gsap.utils.toArray('[data-column]').forEach((column) => {
					const shift = Number(column.dataset.column);
					gsap.fromTo(
						column,
						{ y: shift },
						{
							y: -shift,
							ease: 'none',
							scrollTrigger: {
								trigger: '.culture-grid',
								start: 'top bottom',
								end: 'bottom top',
								scrub: 0.5
							}
						}
					);
				});
			});

			// Mouse only: the scene shifts slightly with the pointer
			mm.add(
				'(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
				() => {
					const hero = container.querySelector('.hero');
					const movers = gsap.utils.toArray('.hero [data-sway]').map((layer) => ({
						to: gsap.quickTo(layer, 'x', { duration: 0.9, ease: 'power3' }),
						amount: Number(layer.dataset.sway)
					}));
					const onMove = (event) => {
						const offset = event.clientX / window.innerWidth - 0.5;
						movers.forEach(({ to, amount }) => to(offset * amount));
					};
					hero.addEventListener('pointermove', onMove);
					return () => hero.removeEventListener('pointermove', onMove);
				}
			);
		}, container);

		// Web fonts change text height, so re-measure once they arrive
		document.fonts?.ready.then(() => ctx && ScrollTrigger.refresh());
	});

	onDestroy(() => {
		if (ctx) ctx.revert();
		ctx = null;
	});
</script>

<section bind:this={container} class="history bg-white text-[#0b2a3c]">
	<!-- Hero: the view from the lookout tree -->
	<div class="hero relative h-[70vh] min-h-[560px] overflow-hidden">
		<div class="absolute inset-0" data-depth="0.5" aria-hidden="true">
			<svg class="scene" viewBox="0 0 1440 800" preserveAspectRatio="xMidYMax slice">
				<defs>
					<radialGradient id="sun-glow">
						<stop offset="0" stop-color="#fff3cf" />
						<stop offset="0.18" stop-color="#fbd27a" />
						<stop offset="1" stop-color="#f4b740" stop-opacity="0" />
					</radialGradient>
				</defs>
				<circle class="sun" cx="800" cy="470" r="230" fill="url(#sun-glow)" />
			</svg>
		</div>

		<!-- Sea, with raiders' sails on the horizon -->
		<div class="absolute inset-0" data-depth="0.38" aria-hidden="true">
			<svg
				class="scene"
				viewBox="0 0 1440 800"
				preserveAspectRatio="xMidYMax slice"
				data-sway="-10"
			>
				<defs>
					<linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
						<stop offset="0" stop-color="#5f9a9c" />
						<stop offset="0.35" stop-color="#24697a" />
						<stop offset="1" stop-color="#0f4354" />
					</linearGradient>
				</defs>
				<rect x="-60" y="520" width="1560" height="300" fill="url(#sea)" />
				<g stroke="#ffe3a3" stroke-width="2" stroke-linecap="round" opacity="0.7">
					<path d="M745 532h110M765 544h74M728 558h60M812 558h56M770 574h70M790 592h34" />
				</g>
				<g fill="#123f4e">
					<path d="M640 521h46l-7 8h-32zM661 519v-42l22 38z" />
					<path d="M716 521h32l-5 6h-22zM731 519v-30l16 27z" />
					<path d="M590 521h24l-4 5h-16zM601 519v-22l12 20z" />
				</g>
			</svg>
		</div>

		<div class="absolute inset-0" data-depth="0.28" aria-hidden="true">
			<svg
				class="scene"
				viewBox="0 0 1440 800"
				preserveAspectRatio="xMidYMax slice"
				data-sway="-18"
			>
				<path
					fill="#1c5566"
					d="M-60 560C40 520 120 440 220 452c70 8 110 60 190 78 80 18 150 26 240 44 90 20 130 60 150 246H-60zM860 820c10-180 50-226 130-246 100-24 160-78 240-102 90-24 160 10 270-20v368z"
				/>
			</svg>
		</div>

		<!-- Title sits between the hills, so the nearer ones rise over it -->
		<div class="absolute inset-0 flex items-start md:items-center" data-depth="0.42">
			<div class="mx-auto w-full max-w-6xl px-6 pt-28 md:pt-8 md:pb-24">
				<h1
					class="font-serif text-[clamp(2.75rem,7.5vw,6.5rem)] leading-[0.95] font-bold text-white drop-shadow-[0_2px_18px_rgba(6,32,44,0.45)]"
				>
					<span class="block overflow-hidden"><span class="hero-line block">The history</span></span
					>
					<span class="block overflow-hidden"><span class="hero-line block">of Tanauan</span></span>
				</h1>
				<p
					class="hero-lead mt-5 max-w-56 text-lg leading-relaxed text-white drop-shadow-[0_1px_8px_rgba(6,32,44,0.8)] md:max-w-lg"
				>
					A journey through centuries of resilience, faith, and the indomitable spirit of the people
					of Leyte, since 1701.
				</p>
			</div>
		</div>

		<div class="pointer-events-none absolute inset-0" data-depth="0.12" aria-hidden="true">
			<svg
				class="scene"
				viewBox="0 0 1440 800"
				preserveAspectRatio="xMidYMax slice"
				data-sway="-30"
			>
				<path
					fill="#0f3d4c"
					d="M-60 690c120-50 230-60 360-34 150 30 260 60 420 40 180-22 280-90 440-92 130-2 220 40 340 30v200H-60z"
				/>
			</svg>
		</div>

		<!-- The Molave lookout: sentinel on the platform, bayog hanging below -->
		<div class="hero-tree pointer-events-none absolute" data-depth="-0.08" aria-hidden="true">
			<div class="hero-tree-art h-full">
				<svg class="h-full w-auto" viewBox="0 0 620 900" data-sway="-46">
					<g fill="#06202c">
						<path
							d="M292 900c34-190 34-330 26-480-6-80-28-120-70-172l20-10c36 40 62 72 70 104 2-54 14-104 42-152l22 6c-30 64-30 146-24 236 8 150 18 310 68 468z"
						/>
						<path d="M322 424c-52-26-122-34-208-28l-2 12c86-4 148 12 206 54z" />
						<path d="M374 400c40-34 84-52 150-60l2 10c-60 12-104 40-144 84z" />
						<ellipse cx="240" cy="196" rx="156" ry="74" />
						<ellipse cx="400" cy="150" rx="164" ry="92" />
						<ellipse cx="310" cy="84" rx="184" ry="84" />
						<ellipse cx="134" cy="250" rx="98" ry="40" />
						<ellipse cx="478" cy="252" rx="120" ry="66" />
						<ellipse cx="500" cy="332" rx="78" ry="34" />
						<path d="M112 384h132v9H112z" />
						<!-- sentinel -->
						<circle cx="160" cy="326" r="8" />
						<path d="M150 338c4-4 16-4 20 0l4 26-6 2-2 18h-12l-2-20-6-4z" />
						<path d="M140 304h3v80h-3zM141.500 292l5 14h-10z" />
					</g>
					<g fill="#0d3444">
						<ellipse cx="270" cy="70" rx="96" ry="34" />
						<ellipse cx="420" cy="122" rx="88" ry="32" />
						<ellipse cx="206" cy="180" rx="78" ry="24" />
						<ellipse cx="474" cy="236" rx="66" ry="22" />
					</g>
					<g class="bayog">
						<path d="M214 404v52M238 408v48" stroke="#06202c" stroke-width="3" />
						<rect x="204" y="454" width="44" height="96" rx="12" fill="#06202c" />
						<rect x="222" y="472" width="8" height="60" rx="4" fill="#24697a" />
					</g>
				</svg>
			</div>
		</div>

		<div
			class="pointer-events-none absolute inset-x-0 -bottom-px"
			data-sway="-40"
			aria-hidden="true"
		>
			<svg
				class="-ml-[4%] block h-20 w-[108%] md:h-28"
				viewBox="0 0 1440 120"
				preserveAspectRatio="none"
			>
				<path fill="#06202c" d="M0 74C160 30 320 22 520 52s360 44 540 6 270-48 380-34v96H0z" />
			</svg>
		</div>
	</div>

	<!-- The name -->
	<div id="the-name" class="overflow-hidden bg-[#06202c] pt-24 pb-32 text-white md:pt-36 md:pb-44">
		<div class="mx-auto max-w-6xl px-6">
			<h2 class="name-word font-serif text-[clamp(3rem,13vw,11rem)] leading-none font-bold">
				Tan-awan
			</h2>
			<p class="mt-4 text-xl text-[#f4b740]">/tan-a-wan/, “lookout tower”</p>
			<p
				class="read-along mt-16 ml-auto max-w-3xl text-2xl leading-relaxed font-medium md:mt-24 md:text-4xl md:leading-snug"
			>
				{#each nameStory as { word, key }}<span class="word" class:text-[#f4b740]={key}>{word}</span
					>{' '}{/each}
			</p>
		</div>
	</div>

	<!-- Founding families -->
	<div id="founding" class=" overflow-hidden bg-white py-24 md:py-36">
		<div class="mx-auto max-w-6xl px-6">
			<h2 class="max-w-2xl font-serif text-4xl font-bold md:text-6xl">The founding families</h2>

			<div
				class="mt-14 grid gap-12 text-lg leading-relaxed text-[#0b2a3c]/80 md:grid-cols-2 md:gap-24"
			>
				<p>
					In the early days, the area was inhabited by the family of <strong>Calanao</strong>
					(father), <strong>Makasanay</strong> (mother), and their daughter
					<strong>Sangad</strong>, who resided by the banks of the Bukid River at the base of Adil
					Hill.
				</p>
				<p>
					In 1661, <strong>Juanillo Siengco</strong>, a Chinese mestizo from Sugbo (Cebu), along
					with his wife <strong>Susana Baga</strong> and companions Cornelio and Elias, journeyed to
					the eastern coast of Leyte, navigating the Binahaan River until they discovered fertile lands.
				</p>
			</div>

			<div
				class="mt-16 grid grid-cols-2 text-center font-serif text-lg font-bold md:mt-24 md:text-3xl"
			>
				<p>Calanao &amp;<br />Makasanay</p>
				<p>Juanillo &amp;<br />Susana</p>
			</div>
			<svg
				class="rivers mt-4 block h-56 w-full md:h-80"
				viewBox="0 0 1000 320"
				preserveAspectRatio="none"
				fill="none"
				aria-hidden="true"
			>
				<path
					class="river"
					pathLength="1"
					stroke="#24697a"
					d="M250 0C250 110 330 90 400 150S494 220 494 320"
				/>
				<path
					class="river"
					pathLength="1"
					stroke="#f4b740"
					d="M750 0C750 90 690 100 610 150S506 220 506 320"
				/>
			</svg>
			<p class="union mt-4 text-center font-serif text-4xl font-bold md:text-6xl">
				Josef &amp; Sangad
			</p>

			<div class="mx-auto mt-12 max-w-2xl space-y-6 text-lg leading-relaxed text-[#0b2a3c]/80">
				<p>
					The two groups forged a pact of friendship, living in harmony and sharing resources. In
					time, Juanillo's son <strong>Josef</strong> married Calanao's daughter
					<strong>Sangad</strong>, and their union bore five daughters and one son: Anurya,
					Alimocon, Atalabong, Dolido, and Tombalasay.
				</p>
				<p>
					From these founding families, a tribe was formed—laying the groundwork for Tanauan's first
					town officials and the vibrant community that exists today.
				</p>
			</div>
		</div>
	</div>

	<!-- Timeline: the year stays in view while its events pass -->
	<div id="timeline" class=" bg-[#e6f0f1] py-24 md:py-36">
		<div class="mx-auto max-w-6xl px-6">
			<h2 class="font-serif text-4xl font-bold md:text-6xl">A journey through time</h2>

			<div class="mt-16 md:grid md:grid-cols-2 md:gap-16">
				<div class="hidden md:block" aria-hidden="true">
					<div class="sticky top-[34vh] pb-[12vh]">
						{#key activeEvent}
							<p
								class="year-swap font-serif text-[clamp(6rem,14vw,12rem)] leading-none font-bold text-[#0f4c5c]"
							>
								{timelineEvents[activeEvent].year}
							</p>
						{/key}
					</div>
				</div>

				<div class="eras relative pl-8 md:pl-12">
					<div class="absolute inset-y-0 left-0 w-0.5 bg-[#0b2a3c]/15"></div>
					<div class="era-thread absolute inset-y-0 left-0 w-0.5 bg-[#0f4c5c]"></div>

					{#each timelineEvents as event, i}
						<article
							class="era py-10 transition-opacity duration-500 md:flex md:min-h-[46vh] md:flex-col md:justify-center {activeEvent ===
							i
								? ''
								: 'md:opacity-55'}"
						>
							<p class="font-serif text-5xl font-bold text-[#0f4c5c] md:sr-only">{event.year}</p>
							<h3 class="mt-2 font-serif text-2xl font-bold md:mt-0 md:text-4xl">{event.title}</h3>
							<p class="mt-4 max-w-md text-lg leading-relaxed text-[#0b2a3c]/80">{event.content}</p>
							{#if event.image}
								<div class="relative mt-6 aspect-[3/2] max-w-md overflow-hidden rounded-lg">
									<img src={event.image} alt={event.alt} loading="lazy" class="drift" />
								</div>
							{/if}
						</article>
					{/each}
				</div>
			</div>
		</div>
	</div>

	<!-- Figures over the town from the air -->
	<div class="relative overflow-hidden bg-[#06202c] py-28 text-white md:py-44">
		<img
			src="/AERIAL DRONE SHOTS/Tanauan Arial View.webp"
			alt=""
			loading="lazy"
			class="drift opacity-45"
		/>
		<dl class="relative mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-14 px-6 md:grid-cols-4">
			{#each [[yearsOfHistory, 'Years of history'], [47, 'Colonial era leaders'], [54, 'Barangays'], [1704, 'Church founded']] as [value, label]}
				<div class="flex flex-col-reverse justify-end">
					<dt class="mt-2 text-lg">{label}</dt>
					<dd
						class="stat-number font-serif text-5xl font-bold tabular-nums md:text-7xl"
						data-target={value}
					>
						{value}
					</dd>
				</div>
			{/each}
		</dl>
	</div>

	<!-- Notable people -->
	<div id="notable-people" class=" bg-white py-24 md:py-36">
		<div class="mx-auto max-w-6xl px-6">
			<h2 class="font-serif text-4xl font-bold md:text-6xl">Cradle of intellectuals</h2>
			<p class="mt-6 max-w-2xl text-lg leading-relaxed text-[#0b2a3c]/80">
				Since the Spanish colonial period, Tanauan has been known as <em>Bungto Han Kamag-araman</em
				>
				for producing remarkable individuals who shaped Philippine history.
			</p>

			<ul class="people mt-16">
				{#each notableFigures as figure}
					<li class="relative grid gap-x-12 gap-y-2 py-8 md:grid-cols-2 md:py-10">
						<span class="person-rule absolute inset-x-0 top-0 h-px bg-[#0b2a3c]/25"></span>
						<h3 class="font-serif text-2xl font-bold md:text-4xl">{figure.name}</h3>
						<div>
							<p class="text-lg font-semibold text-[#0f4c5c]">{figure.title}</p>
							<p class="mt-1 max-w-md leading-relaxed text-[#0b2a3c]/80">{figure.achievements}</p>
						</div>
					</li>
				{/each}
			</ul>
		</div>
	</div>

	<!-- Culture -->
	<div id="culture" class=" overflow-hidden bg-[#0f4c5c] py-24 text-white md:pt-36 md:pb-52">
		<div class="mx-auto max-w-6xl px-6">
			<h2 class="font-serif text-4xl font-bold md:text-6xl">Living traditions</h2>

			<div class="culture-grid mt-16 grid gap-14 md:mt-24 md:grid-cols-2 md:gap-20">
				{#each [0, 1] as column}
					<div
						class="space-y-14 md:space-y-28 {column ? 'md:pt-40' : ''}"
						data-column={column ? 110 : -20}
					>
						{#each culturalHeritage.filter((_, i) => i % 2 === column) as item}
							<figure>
								<div class="relative aspect-[4/5] overflow-hidden rounded-lg">
									<img src={item.image} alt={item.title} loading="lazy" class="drift" />
								</div>
								<figcaption>
									<h3 class="mt-6 font-serif text-2xl font-bold md:text-3xl">{item.title}</h3>
									<p class="mt-3 max-w-md text-lg leading-relaxed text-white/85">{item.content}</p>
								</figcaption>
							</figure>
						{/each}
					</div>
				{/each}
			</div>
		</div>
	</div>

	<!-- World War II -->
	<div id="world-war-ii" class=" bg-[#06202c] py-24 text-white md:py-36">
		<div class="mx-auto max-w-6xl px-6">
			<h2 class="max-w-3xl font-serif text-4xl font-bold md:text-6xl">
				A crucial chapter in liberation
			</h2>
			<div class="mt-14 grid gap-12 md:grid-cols-[3fr_2fr] md:gap-20">
				<div class="space-y-6 text-lg leading-relaxed text-white/85">
					<p>
						Following General Douglas MacArthur's iconic landing on Red Beach in Palo on October 20,
						1944, Tanauan became a crucial strategic site. The US Sixth Army established its
						headquarters here, and a vital airfield was built in November. The 312th Bombardment
						Group used it until February 1945, and the 433rd Troop Carrier Group until May 1945.
						It was later abandoned, and little or no trace of it remains.
					</p>
					<p>
						Mayor Pedro A. Villegas and his Secretary Janario Perez refused to serve Japanese
						forces, joining the guerrilla resistance—a testament to the unwavering spirit of
						Tanauananons.
					</p>
				</div>
				<figure class="w-full max-w-sm">
					<div class="relative aspect-[3/2] overflow-hidden rounded-sm bg-white">
						<img
							src="/Tourism/Cultural Heritage/images-2.webp"
							alt="Aerial view of the Tanauan airstrip beside the coast"
							loading="lazy"
							class="absolute inset-0 h-full w-full object-contain"
						/>
					</div>
					<figcaption class="mt-3 text-white/75">The wartime airstrip at Tanauan</figcaption>
				</figure>
			</div>
		</div>
	</div>

	<!-- Resilience: open sea and sky -->
	<div
		id="resilience"
		class="relative flex min-h-screen items-center overflow-hidden bg-[#0b2a3c] py-32 text-white"
	>
		<img src="/Tourism/beach/home_footer.jpg" alt="" loading="lazy" class="drift opacity-50" />
		<div class="relative mx-auto w-full max-w-6xl px-6">
			<h2 class="font-serif text-2xl font-bold md:text-3xl">Rising after every storm</h2>
			<blockquote
				class="read-along mt-8 max-w-5xl font-serif text-4xl leading-tight font-bold md:text-7xl"
			>
				{#each quote as word}<span class="word">{word}</span>{' '}{/each}
			</blockquote>
			<p class="mt-12 max-w-2xl text-lg leading-relaxed">
				From the tidal wave of 1897 that the historic church withstood, to the devastating Typhoon
				Yolanda (Haiyan) in November 2013, Tanauan has repeatedly demonstrated its capacity for
				recovery and rebuilding.
			</p>
		</div>
	</div>
</section>

<style>
	.hero {
		background: linear-gradient(#0c3a52 0%, #2f7284 38%, #e9b765 66%, #f6d79a 74%);
	}
	/* Wider than the hero so pointer sway never shows an edge */
	.scene {
		position: absolute;
		inset: 0 auto 0 -4%;
		width: 108%;
		height: 100%;
	}
	.hero-tree {
		right: -4rem;
		bottom: -6%;
		height: 60%;
	}
	@media (min-width: 768px) {
		.hero-tree {
			right: 1%;
			bottom: -14%;
			height: 116%;
		}
	}
	.bayog {
		transform-origin: 226px 404px;
		animation: swing 5s ease-in-out infinite alternate;
	}
	@keyframes swing {
		from {
			transform: rotate(-3deg);
		}
		to {
			transform: rotate(3deg);
		}
	}

	/* Taller than its frame, leaving room to drift without exposing an edge */
	.drift {
		position: absolute;
		top: -15%;
		left: 0;
		width: 100%;
		max-width: none;
		height: 130%;
		object-fit: cover;
	}

	.river {
		stroke-width: 6;
		stroke-dasharray: 1;
		vector-effect: none;
	}

	.year-swap {
		animation: year-in 0.5s cubic-bezier(0.2, 0.8, 0.2, 1);
	}
	@keyframes year-in {
		from {
			opacity: 0;
			transform: translateY(0.25em);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.bayog,
		.year-swap {
			animation: none;
		}
	}
</style>
