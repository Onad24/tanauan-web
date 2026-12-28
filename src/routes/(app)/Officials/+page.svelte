<script>
	import { gsap } from 'gsap';
	import { ScrollTrigger } from 'gsap/ScrollTrigger';
	import NextPage from '$lib/municipality/NextPage.svelte';

	gsap.registerPlugin(ScrollTrigger);

	const officials = {
		mayor: {
			name: 'Hon. Merilo Gina',
			role: 'Municipal Mayor',
			img: '/Elected Officials/1.webp',
			tagline: 'Leading with integrity, vision, and a heart for every Tanauanon.',
			achievements: [
				'Implemented major infrastructure projects in 2024–2025, modernizing public roads and facilities.',
				'Recognized for outstanding fiscal management and clean governance audits.',
				'Introduced comprehensive eco-friendly, green energy, and waste management programs in local communities.'
			]
		},
		viceMayor: {
			name: 'Hon. Kapunan Archie',
			role: 'Municipal Vice Mayor',
			img: '/Elected Officials/2.webp',
			tagline: 'Fostering transparency, progress, and inclusive legislation.',
			achievements: [
				'Promoted transparency and open-door policies in local legislative council.',
				'Led dynamic youth engagement and SK development initiatives.',
				'Supported essential educational scholarship and livelihood training programs.'
			]
		},
		councilors: [
			{
				name: 'Hon. Jan Elmer Magdalaga',
				role: 'Municipal Councilor',
				img: '/Elected Officials/3.webp',
				committee: 'Infrastructure, Zoning & Personnel',
				achievements: [
					'Chairman, Committee on Infrastructure, Engineering and Public Works',
					'Chairman, Committee on Municipal Zoning, Planning, Land use and Development',
					'Chairman, Committee on Personnel and Human Resource Development'
				]
			},
			{
				name: 'Hon. Mark Christian Ferdinand Gimenez',
				role: 'Municipal Councilor',
				img: '/Elected Officials/4.webp',
				committee: 'Public Safety, Ways & Means, & Climate Change',
				achievements: [
					'Chairman, Committee on Police, Fire, Penology, Public Safety and Human Rights',
					'Chairman, Committee on Ways and Means',
					'Chairman, Committee on Climate Change and Disaster Risk Reduction and Management'
				]
			},
			{
				name: 'Hon. Mae Jane Morabe-Borais',
				role: 'Municipal Councilor',
				img: '/Elected Officials/5.webp',
				committee: 'Agriculture, Environment, Housing & Animal Welfare',
				achievements: [
					'Chairman, Committee on Agriculture, Rural Development, and Agrarian Relations',
					'Chairman, Committee on Natural Resources, Environment Protection and Rehabilitation',
					'Chairman, Committee on Housing and Resettlement',
					'Chairman, Committee on Animal Welfare'
				]
			},
			{
				name: 'Hon. Cherry Anne Fiel',
				role: 'Municipal Councilor',
				img: '/Elected Officials/6.webp',
				committee: 'Laws, Education, Women & Family, & Senior Citizens',
				achievements: [
					'Chairman, Committee on Laws, Ordinances, Public Accountability and Good Government',
					'Chairman, Committee on Education, Arts, Culture, Science and Technology',
					'Chairman, Committee on Women, Family, Gender Equity and Social Services',
					'Chairman, Committee on Senior Citizens'
				]
			},
			{
				name: 'Hon. Mark Efren Merilo',
				role: 'Municipal Councilor',
				img: '/Elected Officials/8.webp',
				committee: 'Energy, Market, Local Relations & Anti-Drugs',
				achievements: [
					'Chairman, Committee on Energy, Transportation, Communication and other utilities and Franchising',
					'Chairman, Committee on Market and Slaughterhouse',
					'Chairman, Committee on Local and International Relations',
					'Chairman, Committee on Dangerous Drugs'
				]
			},
			{
				name: 'Hon. Quintin Octa Jr.',
				role: 'Municipal Councilor',
				img: '/Elected Officials/9.webp',
				committee: 'Finance, Budget, Health & Sanitation',
				achievements: [
					'Chairman, Committee on Finance, Budget and Appropriation',
					'Chairman, Committee on Health, Hospital Services and Sanitation'
				]
			},
			{
				name: 'Hon. Josie Creer',
				role: 'Municipal Councilor',
				img: '/Elected Officials/10.webp',
				committee: 'Tourism, Economic Enterprise & Patrimonial Properties',
				achievements: [
					'Chairman, Committee on Tourism, Arts and Culture, Historical Affairs and Street and Government Structure Naming',
					'Chairman, Committee on Economic Enterprise',
					'Chairman, Committee on Patrimonial Properties'
				]
			},
			{
				name: 'Hon. Lauro Villero',
				role: 'Municipal Councilor',
				img: '/Elected Officials/11.webp',
				committee: 'Games, Licensing, Cooperatives & Labor',
				achievements: [
					'Chairman, Committee on Games and Amusement and Licensing',
					'Chairman, Committee on Cooperatives, Entrepreneurship, Organization, Civic Organization, non-Government Organization and Livelihood Development',
					'Chairman, Committee on Labor, Employment and Public Service'
				]
			},
			{
				name: 'Hon. Efren Merilo',
				role: 'ABC President',
				img: '/Elected Officials/12.webp',
				committee: 'Barangay Affairs',
				achievements: [
					'Chairman, Committee on Barangay Affairs',
					'Strengthening coordination between the municipal government and all 54 barangays'
				]
			},
			{
				name: 'Hon. Kyle Mesias',
				role: 'SK Federation President',
				img: '/Elected Officials/13.webp',
				committee: 'Youth, Sports & Development',
				achievements: [
					'Chairman, Committee on Youth, Sports and Development',
					'Empowering youth-led sports, digital literacy, and civic engagement projects'
				]
			}
		]
	};

	const CHAIRS = 'Chairman, Committee on ';
	const committees = (person) =>
		person.achievements.filter((a) => a.startsWith(CHAIRS)).map((a) => a.slice(CHAIRS.length));
	const otherWork = (person) => person.achievements.filter((a) => !a.startsWith(CHAIRS));

	const closing =
		'Leadership is not a position or a title, it is action and example. Together, we move Tanauan forward.';

	let track = $state();
	let journey = null; // ScrollTrigger of the sideways travel, null when the page is stacked

	/**
	 * The film: the opening photo closes like a camera iris, then scrolling down sails sideways along
	 * the coast while each official rises over the horizon like the sun. Layout is in the style block.
	 */
	function film(node) {
		const mm = gsap.matchMedia();
		mm.add('(prefers-reduced-motion: no-preference) and (min-height: 600px)', () => {
			const find = (selector) => node.querySelector(selector);
			const opening = () => window.innerHeight;

			gsap
				.timeline({
					defaults: { ease: 'none', duration: 1 },
					scrollTrigger: {
						trigger: node,
						start: 'top top',
						end: () => `+=${opening()}`,
						scrub: 0.6,
						invalidateOnRefresh: true
					}
				})
				.fromTo(
					find('.cover'),
					{ clipPath: 'circle(125% at 50% 60%)' },
					{ clipPath: 'circle(0% at 50% 60%)', ease: 'power1.out' },
					0
				)
				.fromTo(find('.cover img'), { scale: 1 }, { scale: 1.35 }, 0)
				.to(find('.cover-text'), { yPercent: -45, autoAlpha: 0, duration: 0.45 }, 0)
				.from(track.firstElementChild, { autoAlpha: 0, duration: 0.4 }, 0.55);

			const travel = gsap.to(track, {
				x: () => window.innerWidth - track.scrollWidth,
				ease: 'none',
				scrollTrigger: {
					trigger: node,
					start: () => `top+=${opening()} top`,
					end: 'bottom bottom',
					scrub: 0.6,
					invalidateOnRefresh: true
				}
			});
			journey = travel.scrollTrigger;

			// The coast: far hills barely move, near hills move more, the boat crosses the screen
			gsap
				.timeline({
					defaults: { ease: 'none', duration: 1 },
					scrollTrigger: {
						trigger: node,
						start: 'top top',
						end: 'bottom bottom',
						scrub: 0.6,
						invalidateOnRefresh: true
					}
				})
				.to(find('.hills-far'), { xPercent: -22 }, 0)
				.to(find('.hills-near'), { xPercent: -52 }, 0)
				.fromTo(find('.wake'), { scaleX: 0 }, { scaleX: 1 }, 0)
				.fromTo(
					find('.boat'),
					{ x: 0 },
					{ x: () => window.innerWidth - find('.boat').clientWidth },
					0
				)
				.fromTo(find('.sky-day'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, 0.2)
				.fromTo(find('.sky-dawn'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.16 }, 0.82);

			const along = (trigger, start, end) => ({
				trigger,
				containerAnimation: travel,
				start,
				end,
				scrub: true
			});

			for (const person of node.querySelectorAll('.person')) {
				gsap
					.timeline({ scrollTrigger: along(person, 'left right', 'right left') })
					.fromTo(
						person.querySelector('.sun'),
						{ xPercent: -16 },
						{ xPercent: 16, ease: 'none', duration: 1 },
						0
					)
					.fromTo(
						person.querySelector('.sun'),
						{ yPercent: 85, scale: 0.8 },
						{ yPercent: 0, scale: 1, ease: 'power2.out', duration: 0.42 },
						0.03
					)
					.to(
						person.querySelector('.sun'),
						{ yPercent: 70, scale: 0.9, ease: 'power2.in', duration: 0.25 },
						0.75
					);

				gsap
					.timeline({
						scrollTrigger: {
							trigger: person,
							containerAnimation: travel,
							start: 'left 62%',
							toggleActions: 'play none none reverse'
						}
					})
					.from(person.querySelectorAll('.rise'), {
						yPercent: 115,
						duration: 0.9,
						ease: 'power4.out',
						stagger: 0.07
					})
					.from(
						person.querySelectorAll('.follow'),
						{ autoAlpha: 0, x: 36, duration: 0.7, ease: 'power3.out', stagger: 0.06 },
						0.25
					);
			}

			const finale = find('.finale');
			gsap.from(finale.querySelectorAll('.word'), {
				opacity: 0.15,
				stagger: 0.1,
				ease: 'none',
				scrollTrigger: along(finale, 'left 65%', 'left 5%')
			});
			gsap.fromTo(
				finale.querySelector('.last-sun'),
				{ yPercent: 100 },
				{ yPercent: 0, ease: 'none', scrollTrigger: along(finale, 'left 90%', 'left left') }
			);

			return () => (journey = null);
		});
		return { destroy: () => mm.revert() };
	}

	function goTo(panel, behavior = 'smooth') {
		if (!journey) {
			panel.scrollIntoView();
			return;
		}
		const left = panel.offsetLeft - (window.innerWidth - panel.offsetWidth) / 2;
		const progress = gsap.utils.clamp(0, 1, left / (track.scrollWidth - window.innerWidth));
		window.scrollTo({ top: journey.start + progress * (journey.end - journey.start), behavior });
	}

	// Tabbing to a name in a panel that is off screen brings that panel into view
	function follow(event) {
		if (!journey || !event.target.matches(':focus-visible')) return;
		const panel = event.target.closest('.panel');
		const box = panel.getBoundingClientRect();
		if (box.left < 0 || box.right > window.innerWidth || window.scrollY < journey.start)
			goTo(panel, 'instant');
	}
</script>

<svelte:head>
	<title>Elected Officials | Municipality of Tanauan, Leyte</title>
	<meta
		name="description"
		content="Meet the elected officials of the Municipality of Tanauan, Leyte — dedicated public servants shaping a legacy of service, transparency, and progress."
	/>
</svelte:head>

{#snippet portrait(person)}
	<div class="sun"><img src={person.img} alt={person.name} width="2430" height="2430" /></div>
	<div class="glint" aria-hidden="true"></div>
{/snippet}

{#snippet name(person, size)}
	<h2 class="font-serif leading-[1.05] font-bold {size}">
		{#each person.name.split(' ') as word}<span class="mask"><span class="rise">{word}</span></span
			>{' '}{/each}
	</h2>
{/snippet}

{#snippet leader(person)}
	<section class="panel wide person">
		{@render portrait(person)}
		<div class="details">
			{@render name(person, 'text-3xl md:text-[clamp(3rem,5.4vw,5.5rem)]')}
			<p class="follow mt-1 text-lg font-medium text-gold md:mt-4 md:text-2xl">{person.role}</p>
			<p class="follow mt-2 leading-relaxed font-medium md:mt-6 md:text-xl">{person.tagline}</p>
			<ul class="mt-3 space-y-1.5 text-sm leading-snug md:mt-6 md:space-y-3 md:text-base">
				{#each person.achievements as item}<li class="follow">{item}</li>{/each}
			</ul>
		</div>
	</section>
{/snippet}

<div class="bg-deep text-white">
	<div class="ride" use:film>
		<div class="stage">
			<div class="scene" aria-hidden="true">
				<div class="sky sky-night"></div>
				<div class="sky sky-day"></div>
				<div class="sky sky-dawn"></div>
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

			<section class="cover">
				<img src="/Tourism/municipyo/municipyo-1.jpg" alt="" />
				<div class="shade" aria-hidden="true"></div>
				<div class="cover-text relative mx-auto w-full max-w-7xl px-6">
					<h1 class="font-serif text-[clamp(2.75rem,11vw,10rem)] leading-[0.95] font-bold">
						Elected officials
					</h1>
					<p class="mt-6 max-w-2xl text-lg leading-relaxed md:mt-8 md:text-xl">
						Dedicated public servants shaping a legacy of service, transparency, and progressive
						governance for every Tanauanon.
					</p>
					<p class="mt-8 font-semibold text-gold">Scroll down to meet them</p>
				</div>
			</section>

			<div class="track" bind:this={track} onfocusin={follow}>
				<section class="panel wide branch">
					<h2 class="font-serif text-4xl leading-none font-bold md:text-[clamp(3.5rem,8vw,8rem)]">
						The Executive Branch
					</h2>
					<p class="mt-6 max-w-2xl text-lg leading-relaxed md:mt-8 md:text-xl">
						Mandated under Republic Act 7160 to enforce all laws and municipal ordinances, execute
						the municipal budget, and direct the delivery of basic services to all 54 barangays.
					</p>
				</section>

				{@render leader(officials.mayor)}

				<section class="panel wide branch">
					<h2 class="font-serif text-4xl leading-none font-bold md:text-[clamp(3.5rem,8vw,8rem)]">
						The Legislative Branch
					</h2>
					<p class="mt-5 max-w-2xl leading-relaxed md:mt-8 md:text-xl">
						The Sangguniang Bayan is the official policy-making body of the Municipality of Tanauan,
						headed by the Municipal Vice Mayor and composed of regular and ex-officio councilors.
					</p>
					<ul
						class="mt-5 grid max-w-5xl grid-cols-2 gap-x-4 text-sm md:mt-8 md:grid-cols-3 md:gap-x-10 md:text-base"
					>
						{#each [officials.viceMayor, ...officials.councilors] as person, i}
							<li>
								<button
									type="button"
									onclick={() => goTo(track.querySelectorAll('.person')[i + 1])}
									class="cursor-pointer py-1.5 text-left font-medium decoration-gold decoration-2 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
									>{person.name}</button
								>
							</li>
						{/each}
					</ul>
				</section>

				{@render leader(officials.viceMayor)}

				{#each officials.councilors as person}
					<section class="panel person">
						{@render portrait(person)}
						<div class="details">
							{@render name(person, 'text-2xl md:text-[clamp(2rem,3.4vw,3.5rem)]')}
							<p class="follow mt-1 text-lg font-medium text-gold md:mt-3 md:text-xl">
								{person.role}
							</p>
							<p class="follow mt-3 font-semibold md:mt-6">Chairs the committees on</p>
							<ul class="mt-1.5 space-y-1.5 text-sm leading-snug md:space-y-2.5 md:text-base">
								{#each committees(person) as item}<li class="follow">{item}</li>{/each}
							</ul>
							{#each otherWork(person) as item}
								<p class="follow mt-3 text-sm leading-snug md:mt-5 md:text-base">{item}</p>
							{/each}
						</div>
					</section>
				{/each}

				<section class="panel wide finale">
					<div class="last-sun" aria-hidden="true"></div>
					<div class="glint" aria-hidden="true"></div>
					<p
						class="quote font-serif text-3xl leading-snug font-bold text-balance md:text-[clamp(2.5rem,4.6vw,4.75rem)] md:leading-tight"
					>
						{#each closing.split(' ') as word}<span class="word">{word}</span>{' '}{/each}
					</p>
				</section>

				<!-- In front of the portraits, behind the text -->
				<div class="water" aria-hidden="true"></div>
			</div>

			<div class="wake" aria-hidden="true"></div>
			<svg class="boat" viewBox="0 0 64 56" aria-hidden="true">
				<path fill="var(--color-gold)" d="M31 4c14 8 21 20 22 34L31 40z" />
				<path fill="#fff" d="M28 12c-8 8-14 17-16 26l16 2z" />
				<path fill="#fff" d="M2 42h60c-5 7-11 10-19 10H20C12 52 6 49 2 42z" />
			</svg>
		</div>
	</div>

	<NextPage href="/Mayors Corner" title="Mayor’s corner" />
</div>

<style>
	/* Stacked by default: used for reduced motion and very short screens */
	.scene,
	.wake,
	.boat,
	.water {
		display: none;
	}
	.cover {
		position: relative;
		display: flex;
		align-items: center;
		min-height: 100svh;
		padding-top: 5.25rem;
		overflow: hidden;
	}
	.cover img,
	.shade {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
	.shade {
		background:
			linear-gradient(to right, rgb(6 32 44 / 0.85), rgb(6 32 44 / 0.3) 85%),
			linear-gradient(to top, rgb(6 32 44 / 0.7), transparent 60%);
	}
	.panel {
		max-width: 80rem;
		margin-inline: auto;
		padding: 4rem 1.5rem;
		scroll-margin-top: 5rem;
	}
	.person {
		display: grid;
		gap: 2rem;
	}
	/* The photos carry the municipal seal as a disc: cut along it, it reads as the sun */
	.sun {
		position: relative;
		width: min(100%, 26rem);
		aspect-ratio: 1;
	}
	.sun::before {
		content: '';
		position: absolute;
		inset: -38%;
		background: radial-gradient(
			closest-side,
			rgb(255 205 110 / 0.95) 53%,
			rgb(250 165 70 / 0.4) 62%,
			rgb(236 140 70 / 0.14) 78%,
			transparent
		);
	}
	.sun img {
		position: relative;
		width: 100%;
		height: 100%;
		clip-path: circle(47% at 50% 49.5%);
	}
	.glint {
		display: none;
	}
	/* Room for descenders inside the clipped box the name rises from */
	.mask {
		display: inline-block;
		overflow: hidden;
		overflow: clip;
		vertical-align: top;
		padding-bottom: 0.08em;
	}
	.rise {
		display: inline-block;
	}
	@media (min-width: 768px) {
		.person {
			grid-template-columns: 1fr 1fr;
			align-items: center;
		}
	}

	@media (prefers-reduced-motion: no-preference) and (min-height: 600px) {
		.ride {
			--water: 56svh;
			height: 1400vh;
		}
		.stage {
			position: sticky;
			top: 0;
			height: 100vh;
			height: 100svh;
			overflow: hidden;
			overflow: clip;
			isolation: isolate;
		}

		.scene {
			display: block;
			position: absolute;
			inset: 0;
		}
		.sky {
			position: absolute;
			inset: 0 0 var(--water);
		}
		.sky-night {
			background: linear-gradient(#06202c 20%, #0f4c5c);
		}
		.sky-day {
			background: linear-gradient(#0b3444 10%, #24697a 90%);
		}
		.sky-dawn {
			background: linear-gradient(#0b2a3c 25%, #1f5668 65%, #d98f35);
		}
		.hills {
			position: absolute;
			left: 0;
			bottom: calc(var(--water) - 1px);
		}
		.hills-far {
			width: 170vw;
			height: 17svh;
			fill: #174f60;
			opacity: 0.75;
		}
		.hills-near {
			width: 260vw;
			height: 8svh;
			fill: #0c3a49;
		}

		.cover {
			position: absolute;
			inset: 0;
			z-index: 5;
			will-change: clip-path;
		}

		.track {
			position: relative;
			display: flex;
			width: max-content;
			height: 100%;
			will-change: transform;
		}
		.panel {
			position: relative;
			width: 100vw;
			max-width: none;
			height: 100%;
			flex-shrink: 0;
			margin: 0;
			padding: 5.25rem 1.5rem 0;
		}
		.branch {
			z-index: 3;
			display: flex;
			flex-direction: column;
			justify-content: end;
			padding-bottom: 3.5rem;
		}
		.person {
			display: block;
		}
		.sun {
			position: absolute;
			z-index: 1;
			left: 50%;
			bottom: calc(var(--water) - 4svh);
			width: 36svh;
			margin-left: -18svh;
			will-change: transform;
		}
		.water {
			display: block;
			position: absolute;
			z-index: 2;
			inset: auto 0 0;
			height: var(--water);
			background: linear-gradient(#0a2c3b, #06202c 60%);
			border-top: 1px solid rgb(244 183 64 / 0.3);
		}
		.details {
			position: absolute;
			z-index: 3;
			inset: calc(100% - var(--water) + 0.9rem) 1.5rem auto;
		}
		.finale {
			padding: 0 1.5rem;
		}
		.last-sun {
			position: absolute;
			z-index: 1;
			left: 50%;
			bottom: calc(var(--water) - 14svh);
			width: 28svh;
			height: 28svh;
			margin-left: -14svh;
			border-radius: 50%;
			background: var(--color-gold);
			box-shadow: 0 0 12svh 4svh rgb(244 183 64 / 0.5);
		}
		.quote {
			position: absolute;
			z-index: 3;
			inset: calc(100% - var(--water) + 2.5rem) 1.5rem auto;
		}

		/* The boat's wake is the progress line */
		.wake {
			display: block;
			position: absolute;
			z-index: 4;
			inset: auto 0 0;
			height: 3px;
			background: var(--color-gold);
			transform-origin: left;
		}
		.boat {
			display: block;
			position: absolute;
			z-index: 4;
			left: 0;
			bottom: 1px;
			width: 1.75rem;
		}

		@media (min-width: 768px) and (orientation: landscape) {
			.ride {
				--water: 17svh;
			}
			.panel {
				padding-inline: 7vw;
			}
			.branch {
				justify-content: center;
				padding-bottom: calc(var(--water) + 1rem);
			}
			/* Broken light on the sea under each sun */
			.glint {
				display: block;
				position: absolute;
				z-index: 3;
				left: 4vw;
				bottom: 0;
				width: min(80svh, 44vw);
				height: var(--water);
				background: repeating-linear-gradient(
					rgb(255 196 100 / 0.85) 0 2px,
					transparent 2px 6px,
					rgb(255 196 100 / 0.5) 6px 7px,
					transparent 7px 13px
				);
				mask-image: radial-gradient(50% 95% at 50% 0, #000, transparent);
				animation: officials-glint 3.5s ease-in-out infinite alternate;
			}
			.person:not(.wide) .glint {
				width: min(74svh, 38vw);
			}
			.finale .glint {
				left: 62%;
				width: 48svh;
			}
			.panel.person:not(.wide) {
				width: max(50rem, 82vw);
			}
			.sun {
				--size: min(80svh, 44vw);
				left: 4vw;
				bottom: calc(var(--water) - 7svh);
				width: var(--size);
				margin-left: 0;
			}
			.person:not(.wide) .sun {
				--size: min(74svh, 38vw);
			}
			.details {
				inset: 0 5vw var(--water) auto;
				display: flex;
				flex-direction: column;
				justify-content: center;
				width: 42vw;
			}
			.person:not(.wide) .details {
				width: max(22rem, 34vw);
			}
			.hills-far {
				height: 26svh;
			}
			.hills-near {
				height: 12svh;
			}
			.last-sun {
				left: 62%;
				bottom: calc(var(--water) - 24svh);
				width: 48svh;
				height: 48svh;
				margin: 0;
			}
			.quote {
				inset: 15svh 7vw auto;
				max-width: 78vw;
			}
			.boat {
				width: 3rem;
			}
		}
	}
	@keyframes -global-officials-glint {
		from {
			opacity: 0.35;
			transform: scaleX(0.82);
		}
		to {
			opacity: 0.8;
			transform: scaleX(1);
		}
	}
</style>
