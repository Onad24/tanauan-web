<script>
	/**
	 * The parade passes sideways as the visitor scrolls. Letter boards lead, like the ones the
	 * dancers carry, then each part of the festival on a petal board, then the crowd's view.
	 */
	import { onMount } from 'svelte';
	import { gsap } from 'gsap';
	import { ScrollTrigger } from 'gsap/ScrollTrigger';
	import Bunting from './Bunting.svelte';
	import { highlights } from './data.js';

	const sign = ['PASAKA', 'FESTIVAL'];
	const paints = ['#f0167c', '#1b2bd0', '#c80d63', '#0a7d3c', '#d3101e'];
	const streets = ['#9bd42e', '#ffc61a', '#ff9f43', '#ff8fc0', '#16c7f2'];

	// Rows further back: smaller, slower, plain boards in the marchers' colors
	const rows = [
		{ speed: 0.32, count: 34, size: 0.5 },
		{ speed: 0.58, count: 24, size: 0.78 }
	];

	let section;
	let track;

	onMount(() => {
		gsap.registerPlugin(ScrollTrigger);
		const media = gsap.matchMedia();
		media.add(
			'(prefers-reduced-motion: no-preference)',
			() => {
				const carried = [...section.querySelectorAll('.carried')];
				const layers = [...section.querySelectorAll('[data-speed]')];
				const distance = () => track.scrollWidth - window.innerWidth;
				const march = { x: 0 };
				// Steps follow the distance walked, so the parade stands still when the visitor does
				const step = () => {
					const walked = march.x * distance();
					track.style.transform = `translate3d(${-walked}px,0,0)`;
					layers.forEach((el) => {
						el.style.transform = `translate3d(${-walked * el.dataset.speed}px,0,0)`;
					});
					carried.forEach((el, i) => {
						const beat = walked / 95 + i * 1.9;
						el.style.transform = `translateY(${-Math.abs(Math.sin(beat)) * 16}px) rotate(${Math.sin(beat) * 2.4}deg)`;
					});
				};
				const tl = gsap.timeline({
					defaults: { ease: 'none' },
					onUpdate: step,
					scrollTrigger: {
						trigger: section,
						start: 'top top',
						end: 'bottom bottom',
						scrub: 0.6,
						onRefresh: step
					}
				});
				tl.to(march, { x: 1, duration: 10 }, 0);
				streets.forEach((color, i) =>
					tl.to('.stage', { backgroundColor: color, duration: 0.9 }, 1.7 + i * 1.5)
				);
				tl.fromTo(
					'.view',
					{ '--petal': '74svh' },
					{ '--petal': '620vmax', duration: 1.9, ease: 'power2.in' },
					9.4
				)
					.fromTo('.view img', { scale: 1.25 }, { scale: 1, duration: 2.4 }, 8.7)
					.fromTo(
						'.view blockquote',
						{ autoAlpha: 0, y: 40 },
						{ autoAlpha: 1, y: 0, duration: 0.6 },
						10.9
					)
					.to({}, { duration: 0.7 });
				step();
				return () => {
					track.style.transform = '';
					carried.forEach((el) => (el.style.transform = ''));
				};
			},
			section
		);
		return () => media.revert();
	});
</script>

<section class="parade" id="parade" bind:this={section} aria-labelledby="parade-title">
	<div class="stage">
		<div class="behind" aria-hidden="true">
			<div class="overhead" data-speed="0.8">
				{#each { length: 7 } as _, i (i)}<div><Bunting sag={90} /></div>{/each}
			</div>
			{#each rows as row (row.speed)}
				<div class="row" data-speed={row.speed} style:--scale={row.size}>
					{#each { length: row.count } as _, i (i)}
						<div class="carried back" class:low={i % 3 === 1}>
							<span class="petal"></span><i></i>
						</div>
					{/each}
				</div>
			{/each}
		</div>
		<div class="track" bind:this={track}>
			<h2 id="parade-title" class="sr-only">Festival highlights</h2>
			<div class="sign" aria-hidden="true">
				{#each sign as word, w (word)}
					<div class="word">
						{#each word as letter, i (i)}
							<div class="carried board" style:--paint={paints[(i + w) % paints.length]}>
								<span class="petal">{letter}</span><i class="pole"></i>
							</div>
						{/each}
					</div>
				{/each}
			</div>

			{#each highlights as h (h.title)}
				<article>
					<div class="carried float">
						<div class="petal frame">
							<div class="petal window">
								<img
									src={h.img}
									alt={h.alt}
									style:object-position={h.focus}
									style:--zoom={h.zoom ?? 1}
									style:--focus={h.focus}
								/>
							</div>
						</div>
						<i class="pole"></i>
					</div>
					<div class="text">
						<h3>{h.title}</h3>
						<p>{h.text}</p>
						{#if h.credit}<p class="credit">Photo by {h.credit}</p>{/if}
					</div>
				</article>
			{/each}

			<div class="view-space">
				<figure class="view">
					<img
						src="/Tourism/pasaka/665342580_3134866316904724_7322023335565184051_n.jpg"
						alt="Lead dancer in a gold costume holding the Santo Niño, with dancers in green behind"
					/>
					<blockquote>
						<p>
							“Pasaka is not just a festival. It is the heartbeat of Tanauan, a living testament to
							our faith, resilience, and unity as a people.”
						</p>
						<cite>Municipal Tourism Office</cite>
					</blockquote>
				</figure>
			</div>
		</div>
	</div>
</section>

<style>
	.stage {
		background: #16c7f2;
		overflow: hidden;
	}
	.petal {
		clip-path: url(#petal);
	}
	.pole {
		display: block;
		width: 0.7rem;
		height: 100%;
		margin: -0.5rem auto 0;
		background: linear-gradient(90deg, #8a5a1c, #d9a14a 45%, #8a5a1c);
	}
	.board span {
		display: grid;
		place-items: center;
		width: var(--board);
		height: calc(var(--board) * 1.75);
		padding-top: 18%;
		background: #fff;
		color: var(--paint);
		font-family: var(--festive);
		font-size: calc(var(--board) * 0.82);
		line-height: 1;
	}
	.frame {
		background: #fff;
		width: var(--float);
		height: calc(var(--float) * 1.42);
		padding: calc(var(--float) * 0.035);
	}
	.window {
		height: 100%;
	}
	.frame img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
	h3 {
		font-family: var(--festive);
		font-size: clamp(2.2rem, 4.4vw, 4.4rem);
		line-height: 1;
	}
	.text p {
		margin-top: 0.9rem;
		font-size: clamp(1.05rem, 1.3vw, 1.2rem);
		line-height: 1.55;
	}
	.text .credit {
		font-size: 0.95rem;
	}
	.view {
		position: relative;
		overflow: hidden;
	}
	.view img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: 45% 35%;
	}
	blockquote {
		position: absolute;
		inset: auto 0 0;
		padding: 8rem clamp(1.25rem, 5vw, 5rem) clamp(2rem, 6vh, 4rem);
		background: linear-gradient(transparent, rgb(51 7 43 / 0.88) 55%);
		color: #fff;
	}
	blockquote p {
		max-width: 24em;
		font-size: clamp(1.4rem, 2.9vw, 2.8rem);
		line-height: 1.25;
		font-weight: 600;
	}
	cite {
		display: block;
		margin-top: 1rem;
		font-style: normal;
	}

	/* Without motion: everyone stands in place and the page scrolls normally */
	@media (prefers-reduced-motion: reduce) {
		.track {
			--board: clamp(2.4rem, 6vw, 6rem);
			--float: clamp(11rem, 24vw, 18rem);
			padding: 4rem clamp(1.25rem, 5vw, 5rem) 0;
		}
		.sign,
		.word {
			display: flex;
			flex-wrap: wrap;
			gap: 0.4rem 1rem;
		}
		.word {
			gap: 0.3rem;
		}
		.pole {
			display: none;
		}
		article {
			display: grid;
			gap: 2rem;
			align-items: center;
			padding: 2.5rem 0;
		}
		.view-space {
			margin: 3rem calc(clamp(1.25rem, 5vw, 5rem) * -1) 0;
		}
		.view {
			height: 100svh;
		}
		@media (min-width: 700px) {
			article {
				grid-template-columns: auto minmax(0, 34rem);
				gap: 4rem;
			}
		}
	}

	.behind {
		display: none;
	}
	@media (prefers-reduced-motion: no-preference) {
		.parade {
			position: relative;
			z-index: 1;
			height: 850svh;
			margin-top: -60svh;
		}
		.behind {
			display: block;
			position: absolute;
			inset: 0;
		}
		.overhead {
			position: absolute;
			top: 0;
			left: -10vw;
			display: flex;
		}
		.overhead > div {
			flex: none;
			width: max(100vw, 60rem);
		}
		.row {
			position: absolute;
			left: -4vw;
			bottom: 5svh;
			display: flex;
			align-items: flex-end;
			gap: calc(7svh * var(--scale) + 2vw);
			height: 80svh;
		}
		.back {
			flex: none;
			height: calc(88svh * var(--scale));
			align-items: center;
		}
		.back.low {
			height: calc(74svh * var(--scale));
		}
		.back span {
			width: calc(24svh * var(--scale));
			height: calc(38svh * var(--scale));
			background: rgb(255 255 255 / 0.3);
		}
		.row:nth-child(2) .back span {
			background: rgb(255 255 255 / 0.2);
		}
		.back i {
			flex: 1;
			width: 0.3rem;
			background: rgb(255 255 255 / 0.3);
		}
		.stage {
			position: sticky;
			top: 0;
			height: 100svh;
		}
		/* The street under everyone's feet */
		.stage::after {
			content: '';
			position: absolute;
			inset: auto 0 0;
			height: 9svh;
			background: #33072b;
			z-index: 0;
		}
		.track {
			--board: min(20svh, 24vw);
			--float: min(48svh, 70vw);
			position: relative;
			z-index: 1;
			display: flex;
			align-items: stretch;
			width: max-content;
			height: 100%;
			will-change: transform;
		}
		.sign {
			display: flex;
			gap: calc(var(--board) * 0.7);
			padding: 0 12vw 0 8vw;
		}
		.word {
			display: flex;
			gap: calc(var(--board) * 0.1);
		}
		.carried {
			display: flex;
			flex-direction: column;
			height: 95svh;
			transform-origin: 50% 100%;
		}
		.board {
			padding-top: 26svh;
		}
		.board:nth-child(even) {
			padding-top: 20svh;
		}
		.float {
			padding-top: 13svh;
		}
		.pole {
			flex: 1;
			height: auto;
		}
		article {
			display: flex;
			gap: clamp(1rem, 2.5vw, 3rem);
			margin-right: 9vw;
		}
		.text {
			align-self: center;
			width: min(27rem, 74vw);
		}
		article:nth-of-type(even) .text {
			align-self: flex-start;
			margin-top: 20svh;
		}
		.view-space {
			width: 100vw;
			height: 100svh;
		}
		.view {
			height: 100%;
			--petal: 74svh;
			mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 142'%3E%3Cpath d='M50 0C60 14.2 100 34 100 85.2C100 122 80 142 50 142C20 142 0 122 0 85.2C0 34 40 14.2 50 0Z'/%3E%3C/svg%3E")
				50% 50% / auto var(--petal) no-repeat;
		}
	}
	.frame img {
		transform: scale(var(--zoom));
		transform-origin: var(--focus);
	}
</style>
