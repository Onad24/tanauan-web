<script>
	/** The logo assembles, then ribbons in its colors sweep over and leave the parade's street. */
	import { onMount } from 'svelte';
	import { gsap } from 'gsap';
	import { ScrollTrigger } from 'gsap/ScrollTrigger';
	import Logo from './Logo.svelte';
	import Bunting from './Bunting.svelte';

	let section;

	const ribbons = [
		{ color: '#f0167c', width: 230, d: 'M-200 980C180 1010 260 520 620 470S1080 260 1680 -160' },
		{ color: '#ffc61a', width: 260, d: 'M-240 640C120 860 420 760 640 420S1160 60 1690 240' },
		{ color: '#9bd42e', width: 260, d: 'M1700 900C1240 1040 1010 760 760 640S280 420 -240 60' },
		{
			color: '#16c7f2',
			width: 400,
			d: 'M-300 830C200 1000 900 860 1700 760C2000 700 1900 520 1500 500C900 470 500 560-200 470C-520 400-420 190 0 170C600 130 1100 200 1800 60'
		}
	];

	onMount(() => {
		gsap.registerPlugin(ScrollTrigger);
		const media = gsap.matchMedia();
		media.add(
			'(prefers-reduced-motion: no-preference)',
			() => {
				const tl = gsap.timeline({
					defaults: { ease: 'none' },
					scrollTrigger: { trigger: section, start: 'top top', end: 'bottom bottom', scrub: 0.4 }
				});
				section.querySelectorAll('.ribbon').forEach((path, i) => {
					tl.fromTo(
						path,
						{ strokeDashoffset: 1.002 },
						{ strokeDashoffset: 0, duration: i === 3 ? 1.5 : 1 },
						0.1 + i * 0.32
					);
				});
				tl.to('.flood', { opacity: 1, duration: 0.25 }, 1.95).to({}, { duration: 0.75 });
			},
			section
		);
		return () => media.revert();
	});
</script>

<section class="opening" bind:this={section}>
	<div class="stage">
		<div class="bunting far"><Bunting sag={120} flags={26} /></div>
		<div class="bunting"><Bunting sag={60} /></div>
		<div class="logo"><Logo /></div>
		<div class="words">
			<h1><span class="sr-only">Pasaka Festival: </span>Every August&nbsp;15, Tanauan dances</h1>
			<p>
				Pasaka is the Waray word for “assumption.” The festival honors Our Lady of the Assumption,
				the town’s patroness.
			</p>
			<div class="links">
				<a href="#parade">Watch the parade</a>
				<a href="#gallery">See the photos</a>
			</div>
		</div>
		<svg
			class="ribbons"
			viewBox="0 0 1440 900"
			preserveAspectRatio="xMidYMid slice"
			aria-hidden="true"
		>
			{#each ribbons as r (r.color)}
				<path class="ribbon" d={r.d} stroke={r.color} stroke-width={r.width} pathLength="1" />
			{/each}
		</svg>
		<div class="flood"></div>
	</div>
</section>

<style>
	.opening {
		background: #fff;
	}
	.stage {
		position: relative;
		min-height: calc(100svh - 84px);
		display: grid;
		align-items: center;
		align-content: center;
		gap: 1.5rem 4vw;
		padding: 5.5rem clamp(1.25rem, 5vw, 5rem) 2.5rem;
		overflow: hidden;
	}
	.bunting {
		position: absolute;
		top: 0;
		left: 50%;
		width: 106%;
		transform: translateX(-50%) rotate(-1deg);
		display: flex;
		justify-content: center;
	}
	.bunting.far {
		transform: translateX(-50%) rotate(2deg);
		opacity: 0.35;
	}
	.logo {
		width: min(62vw, calc(46svh * 0.856));
		margin: auto;
	}
	h1 {
		font-family: var(--festive);
		font-size: clamp(2.6rem, 6.4vw, 7rem);
		line-height: 0.98;
		text-wrap: balance;
	}
	p {
		max-width: 32rem;
		margin-top: 1.25rem;
		font-size: clamp(1.05rem, 1.4vw, 1.3rem);
	}
	.links {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
		margin-top: 1.75rem;
	}
	a {
		padding: 0.9rem 1.6rem;
		border-radius: 99px;
		font-weight: 700;
		background: #c80d63;
		color: #fff;
		transition: background 0.2s;
	}
	a + a {
		background: #ffc61a;
		color: #33072b;
	}
	a:hover {
		background: #33072b;
		color: #fff;
	}
	a:focus-visible {
		outline: 3px solid #1b2bd0;
		outline-offset: 3px;
	}
	.ribbons,
	.flood {
		display: none;
	}
	@media (min-width: 900px) {
		.stage {
			grid-template-columns: 0.9fr 1fr;
		}
		.logo {
			width: min(40vw, calc(76svh * 0.856));
		}
	}
	@media (prefers-reduced-motion: no-preference) {
		.opening {
			height: 260svh;
		}
		.stage {
			position: sticky;
			top: 0;
			height: 100svh;
		}
		.bunting {
			transform-origin: 50% 0;
			animation: sway 5s ease-in-out infinite alternate;
		}
		.bunting.far {
			animation-delay: -2.4s;
			animation-duration: 6.5s;
		}
		.words {
			animation: enter 0.9s 2.5s cubic-bezier(0.2, 0.8, 0.2, 1) both;
		}
		.ribbons {
			display: block;
			position: absolute;
			inset: 0;
			width: 100%;
			height: 100%;
			pointer-events: none;
		}
		.ribbon {
			fill: none;
			stroke-dasharray: 1 2;
			stroke-dashoffset: 1.002;
		}
		.flood {
			display: block;
			position: absolute;
			inset: 0;
			background: #16c7f2;
			opacity: 0;
			pointer-events: none;
		}
	}
	@keyframes sway {
		from {
			transform: translateX(-50%) skewX(-1.6deg) scaleY(0.97);
		}
		to {
			transform: translateX(-50%) skewX(1.6deg) scaleY(1.03);
		}
	}
	@keyframes enter {
		from {
			opacity: 0;
			transform: translateY(2rem);
		}
	}
</style>
