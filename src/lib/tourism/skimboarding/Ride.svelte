<script>
	/** Opening scene: scrolling carries the visitor through one ride, a wave between each shot. */
	import { onMount } from 'svelte';
	import { gsap } from 'gsap';
	import { ScrollTrigger } from 'gsap/ScrollTrigger';
	import Wash from './Wash.svelte';

	const sand = '#5a514d';
	const moves = [
		{
			word: 'Run',
			text: 'It starts on the sand. Run alongside your board as the wave pulls back.',
			img: '/Tourism/skimboarding/Screenshot%202026-04-07%20082847.JPG',
			alt: 'Rider in the air over the shore break, wet sand in front'
		},
		{
			word: 'Drop',
			text: 'Drop the board flat on the shallow water and step on, front foot first.',
			img: '/Tourism/skimboarding/Screenshot%202026-04-07%20082925.JPG',
			alt: 'Rider in a blue shirt crouched on a yellow board, seen from behind'
		},
		{
			word: 'Skim',
			text: 'Meet the wave, turn, and ride it all the way back to shore.',
			img: '/Tourism/skimboarding/Screenshot%202026-04-07%20083255.JPG',
			alt: 'Rider with one arm raised, throwing spray off the top of a wave'
		}
	];

	let section;
	let stage;
	let wash = $state();
	let shots = $state.raw([]);

	onMount(() => {
		const imgs = [...stage.querySelectorAll('img')];
		shots = [
			{
				img: imgs[0],
				focus: [0.565, 0.4],
				place: [0.68, 0.4],
				placeNarrow: [0.52, 0.4],
				zoom: [1.02, 1.17]
			},
			{
				img: imgs[1],
				focus: [0.53, 0.42],
				place: [0.64, 0.42],
				placeNarrow: [0.55, 0.36],
				zoom: [1.02, 1.17]
			},
			{
				img: imgs[2],
				focus: [0.5, 0.45],
				place: [0.66, 0.42],
				placeNarrow: [0.52, 0.38],
				zoom: [1.02, 1.17]
			},
			{
				img: imgs[3],
				focus: [0.47, 0.45],
				place: [0.62, 0.44],
				placeNarrow: [0.5, 0.38],
				zoom: [1.02, 1.17]
			},
			{ color: [0x5a / 255, 0x51 / 255, 0x4d / 255] }
		];

		const media = gsap.matchMedia();
		media.add(
			'(prefers-reduced-motion: no-preference)',
			() => {
				// w: how many waves have passed. c: the camera moving in on each rider.
				const ride = { w: 0, c0: 0, c1: 0, c2: 0, c3: 0 };
				const paint = () => {
					const i = Math.min(3, Math.floor(ride.w));
					wash?.set(i, i + 1, ride.w - i, [ride.c0, ride.c1, ride.c2, ride.c3]);
				};
				paint();

				const words = stage.querySelectorAll('.move');
				const tl = gsap.timeline({
					defaults: { ease: 'none' },
					onUpdate: paint,
					scrollTrigger: {
						trigger: section,
						start: 'top top',
						end: 'bottom bottom',
						scrub: 0.5
					}
				});
				tl.to(ride, { c0: 1, duration: 2.6 }, 0)
					.fromTo(
						'.ride-title',
						{ '--w': '100%', x: 0 },
						{
							'--w': '150%',
							x: () => window.innerWidth * 1.15,
							duration: 1.6,
							ease: 'power2.in',
							immediateRender: false
						},
						0.4
					)
					.to('.shade', { opacity: 0, duration: 1 }, 9.5)
					.to('.ride-intro', { autoAlpha: 0, duration: 0.5 }, 0.4)
					.to(ride, { w: 1, duration: 1.6, ease: 'sine.inOut' }, 1)
					.to(ride, { c1: 1, duration: 4 }, 1)
					.to(ride, { w: 2, duration: 1.6, ease: 'sine.inOut' }, 3.8)
					.to(ride, { c2: 1, duration: 4 }, 3.8)
					.to(ride, { w: 3, duration: 1.6, ease: 'sine.inOut' }, 6.6)
					.to(ride, { c3: 1, duration: 4 }, 6.6)
					.to(ride, { w: 4, duration: 1.6, ease: 'sine.inOut' }, 9.4);
				words.forEach((el, i) => {
					const at = 2 + i * 2.8;
					tl.fromTo(
						el,
						{ autoAlpha: 0, xPercent: -30 },
						{ autoAlpha: 1, xPercent: 0, duration: 0.6, ease: 'power2.out' },
						at
					)
						.fromTo(el, { '--w': '50%' }, { '--w': '125%', duration: 2.2 }, at)
						.to(el, { autoAlpha: 0, xPercent: 60, duration: 0.6, ease: 'power2.in' }, at + 1.9);
				});

				const arrive = gsap.fromTo(
					'.ride-title',
					{ '--w': '50%' },
					{ '--w': '100%', duration: 1.4, ease: 'expo.out' }
				);
				ScrollTrigger.refresh();
				return () => arrive.kill();
			},
			section
		);
		return () => media.revert();
	});
</script>

<section bind:this={section} class="ride" style:--sand={sand}>
	<div bind:this={stage} class="stage">
		<div class="shot shot-first">
			<img
				crossorigin="anonymous"
				src="/Tourism/skimboarding/Screenshot%202026-04-07%20083037.JPG"
				alt="Skimboarder carving across a wave in Tanauan with a wall of spray behind"
				fetchpriority="high"
			/>
			<div class="words">
				<h1 class="ride-title slant">Skimboarding</h1>
				<div class="ride-intro">
					<p>
						Tanauan, Leyte is the Skimboarding Capital of the Philippines. Come and ride the shores
						of Eastern Visayas.
					</p>
					<a href="#visit">Plan your visit</a>
				</div>
			</div>
		</div>
		{#each moves as move (move.word)}
			<div class="shot">
				<img crossorigin="anonymous" src={move.img} alt={move.alt} />
				<div class="words move">
					<p class="slant word">{move.word}</p>
					<p class="line">{move.text}</p>
				</div>
			</div>
		{/each}
		<div class="shade"></div>
		<div class="water"><Wash bind:this={wash} {shots} /></div>
	</div>
</section>

<style>
	.ride {
		background: var(--sand);
		color: #fff;
	}
	.shot {
		position: relative;
	}
	img {
		display: block;
		width: 100%;
		height: 100svh;
		object-fit: cover;
	}
	.words {
		position: absolute;
		inset: auto 0 0;
		padding: 9rem clamp(1.25rem, 4vw, 4rem) clamp(2rem, 6vh, 4rem);
	}
	.ride-title {
		--w: 100%;
		letter-spacing: 0;
		font-size: min(11.6vw, 15rem);
		line-height: 0.9;
		white-space: nowrap;
		transform-origin: left bottom;
	}
	.word {
		font-size: clamp(6rem, 21vw, 20rem);
		line-height: 0.82;
		white-space: nowrap;
	}
	.ride-intro {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 1.25rem 2.5rem;
		margin-top: 1.25rem;
	}
	.ride-intro p,
	.line {
		max-width: 34rem;
		font-size: clamp(1.05rem, 1.5vw, 1.35rem);
		line-height: 1.5;
	}
	.line {
		margin-top: 1.25rem;
	}
	a {
		background: #ffc93c;
		color: #07393f;
		font-weight: 700;
		padding: 0.95rem 1.6rem;
		transform: skewX(-10deg);
		transition: background 0.2s;
	}
	a:hover {
		background: #fff;
	}
	a:focus-visible {
		outline: 3px solid #fff;
		outline-offset: 4px;
	}
	.shade {
		position: absolute;
		z-index: 1;
		inset: 45% 0 0;
		background: linear-gradient(transparent, rgb(3 45 52 / 0.8));
		pointer-events: none;
	}
	.water {
		display: none;
	}

	@media (prefers-reduced-motion: reduce) {
		.shade {
			display: none;
		}
		.words {
			background: linear-gradient(transparent, rgb(3 45 52 / 0.8));
		}
	}

	/* The ride itself. Without motion, the shots simply stack as full-screen photos. */
	@media (prefers-reduced-motion: no-preference) {
		.ride {
			height: 720svh;
		}
		.stage {
			position: sticky;
			top: 0;
			height: 100svh;
			overflow: hidden;
		}
		.shot {
			position: absolute;
			inset: 0;
		}
		.shot:not(.shot-first) img {
			opacity: 0;
		}
		.water {
			display: block;
			position: absolute;
			inset: 0;
		}
		.words {
			z-index: 2;
		}
		.move {
			visibility: hidden;
		}
	}
</style>
