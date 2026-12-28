<script>
	/** Pinned climb: into the real tower, past seven windows, and out beside the bell. */
	import { onMount } from 'svelte';
	import { gsap } from 'gsap';
	import { ScrollTrigger } from 'gsap/ScrollTrigger';
	import Stairwell from './Stairwell.svelte';
	import Bell from './Bell.svelte';
	import { floors, photo } from './data.js';

	let { onphotos } = $props();

	let section;
	let stage;
	let stairwell = $state();
	let bell = $state();
	let images = $state.raw([]);
	let flat = $state(false);
	let here = $state(-1);
	let goTo = $state(() => {});

	// Windows swap sides from floor to floor; the words take the other one
	const side = (i) => (i % 2 ? -1 : 1);

	// The timeline, in seconds of scrolling
	const DOOR = 1.5;
	const FLOOR = 1.75;
	const REST = 0.8;
	const arrive = (i) => DOOR + 0.9 + i * FLOOR;

	onMount(() => {
		gsap.registerPlugin(ScrollTrigger);
		const media = gsap.matchMedia();
		media.add(
			'(prefers-reduced-motion: no-preference)',
			() => {
				if (flat) return;
				images = floors.map((f, i) => ({
					img: stage.querySelectorAll('.floor')[i].querySelector('.view img'),
					focus: f.focus
				}));
				const now = { s: -0.45, side: 1 };
				// How high to stop, so the wall still stands behind the last words
				const roofline = floors.length - (window.innerWidth >= 900 ? 0.27 : 0.12);
				const words = [...stage.querySelectorAll('.floor')];
				const tl = gsap.timeline({
					defaults: { ease: 'none' },
					onUpdate() {
						stairwell?.set(now.s, now.side);
						const t = tl.time();
						here = t < DOOR ? -1 : Math.min(floors.length, Math.round(now.s));
					},
					scrollTrigger: { trigger: section, start: 'top top', end: 'bottom bottom', scrub: 0.5 }
				});

				// Walk up to the arched opening until it swallows the screen
				tl.to('.hello', { autoAlpha: 0, y: -40, duration: 0.35 }, 0.1)
					.to('.approach', { scale: 15, duration: DOOR, ease: 'power2.in' }, 0)
					.to('.approach', { autoAlpha: 0, duration: 0.25 }, DOOR - 0.15)
					.to(now, { s: 0, duration: 1.05, ease: 'power1.out' }, DOOR - 0.15);

				floors.forEach((_, i) => {
					const at = arrive(i);
					tl.fromTo(
						words[i],
						{ autoAlpha: 0, y: 50 },
						{ autoAlpha: 1, y: 0, duration: 0.25, immediateRender: true },
						at - 0.22
					).to(words[i], { autoAlpha: 0, y: -50, duration: 0.2 }, at + REST);
					const last = i === floors.length - 1;
					tl.to(
						now,
						{
							s: last ? roofline : i + 1,
							side: last ? 0 : side(i + 1),
							duration: FLOOR - REST,
							ease: 'sine.inOut'
						},
						at + REST
					);
				});
				const roof = arrive(floors.length);
				tl.fromTo('.belfry', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 }, roof - 0.5)
					.fromTo(
						'.bell',
						{ yPercent: -130 },
						{ yPercent: 0, duration: 0.6, ease: 'power2.out' },
						roof - 0.5
					)
					.fromTo(
						'.belfry .words',
						{ autoAlpha: 0, y: 40 },
						{ autoAlpha: 1, y: 0, duration: 0.3 },
						roof - 0.1
					)
					.to({}, { duration: 0.6 });

				goTo = (i) => {
					const { start, end } = tl.scrollTrigger;
					window.scrollTo({
						top: start + ((end - start) * (arrive(i) + REST / 2)) / tl.duration(),
						behavior: 'smooth'
					});
				};
				return () => (goTo = () => {});
			},
			section
		);
		return () => media.revert();
	});
</script>

<section class="tower" class:flat bind:this={section}>
	<div class="stage" bind:this={stage}>
		<div class="inside">
			{#if !flat}<Stairwell bind:this={stairwell} {images} onfail={() => (flat = true)} />{/if}
		</div>

		<div class="approach">
			<img src={photo('tower')} alt="The bell tower and stone facade of the parish church" />
		</div>
		<div class="hello">
			<h1>Cultural heritage</h1>
			<p>
				Climb the bell tower of the parish church. Every window looks out on a part of Tanauan’s
				history, artistry, and pride.
			</p>
			<a href="#treasures">Skip to more traditions</a>
		</div>

		{#each floors as f, i (f.id)}
			<article class="floor" class:right={side(i) < 0} id="floor-{f.id}">
				<div class="view">
					{#if f.photo}<img
							src={photo(f.photo)}
							alt={f.title}
							style:object-position="{f.focus * 100}% 50%"
						/>{/if}
				</div>
				<div class="words">
					<h2>{f.title}</h2>
					<p class="note">{f.note}</p>
					{#each f.text as t, n (t)}<p class:extra={n > 0}>{t}</p>{/each}
					{#if f.prints}
						<div class="prints">
							{#each f.prints as p (p.src)}
								<img src={p.src} alt={p.caption} width={p.width} height={p.height} />
							{/each}
						</div>
					{:else if !f.photo}
						<p class="soon">Photo coming soon</p>
					{/if}
					{#if f.more}
						<button type="button" onclick={() => onphotos(f)}>
							<span class="wide"
								>{f.more.length > 1 ? `See ${f.more.length} photos` : 'See the photo'}</span
							>
							<span class="narrow">Read more and see photos</span>
							<span class="sr-only"> of {f.title}</span>
						</button>
					{/if}
				</div>
			</article>
		{/each}

		<div class="belfry">
			<div class="bell"><Bell bind:this={bell} /></div>
			<div class="words">
				<h2>The top of the tower</h2>
				<p>
					The town still keeps its original bell tower. The church below it stood through the
					hurricane and tidal wave of 1897.
				</p>
				<button type="button" onclick={() => bell.ring()}>Ring the bell</button>
			</div>
		</div>

		<nav class="climb" class:shown={here >= 0} aria-label="Windows in the tower">
			{#each floors as f, i (f.id)}
				<button
					type="button"
					class:lit={here === i}
					aria-current={here === i ? 'step' : undefined}
					onclick={() => goTo(i)}><i></i><span>{f.title}</span></button
				>
			{/each}
		</nav>
	</div>
</section>

<style>
	.tower {
		--stone: #171d28;
		background: var(--stone);
		color: #fff;
	}
	h1,
	h2 {
		font-family: var(--inscription);
		font-weight: 400;
		line-height: 1;
		text-wrap: balance;
	}
	h1 {
		font-size: clamp(3.4rem, 8vw, 9rem);
		letter-spacing: -0.02em;
	}
	h2 {
		font-size: clamp(2.3rem, 4.5vw, 5rem);
		letter-spacing: -0.01em;
	}
	p {
		margin-top: 1rem;
		line-height: 1.6;
	}
	.note {
		color: #f0bf77;
		font-size: 1.1rem;
	}
	a,
	.words button {
		display: inline-block;
		margin-top: 1.5rem;
		padding: 0.8rem 1.4rem;
		border-radius: 99px 99px 0 0;
		background: #f0bf77;
		color: #20130a;
		font-weight: 700;
		transition: background 0.2s;
	}
	a:hover,
	.words button:hover {
		background: #fff;
	}
	a:focus-visible,
	button:focus-visible {
		outline: 3px solid #fff;
		outline-offset: 3px;
	}
	.prints {
		display: flex;
		flex-wrap: wrap;
		gap: 1rem;
		margin-top: 1.25rem;
	}
	.prints img {
		width: min(277px, 44%);
		height: auto;
		border: 6px solid #fff;
		box-shadow: 0 0.6rem 1.4rem rgb(0 0 0 / 0.5);
	}
	.narrow {
		display: none;
	}
	.approach,
	.hello {
		position: absolute;
	}
	.approach {
		inset: 0;
		overflow: hidden;
	}
	.approach img {
		/* Always from the top left, where the tower stands */
		position: absolute;
		top: 0;
		left: 0;
		width: max(100vw, 133.4svh);
		max-width: none;
		height: auto;
		aspect-ratio: 4 / 3;
	}
	/* Dusk */
	.approach::after {
		content: '';
		position: absolute;
		inset: 0;
		background: linear-gradient(#4b6a9f 0%, #8fa0c0 50%, #d9b48c 100%);
		mix-blend-mode: multiply;
	}
	.hello {
		left: 38%;
		right: 4%;
		top: 15svh;
		max-width: 54rem;
	}
	.hello p {
		max-width: 27rem;
		font-size: 1.15rem;
	}
	.stage {
		position: relative;
	}
	.climb,
	.inside {
		display: none;
	}

	/* Without motion: one floor after another, each with its own arched window */
	.floor,
	.belfry {
		display: grid;
		align-items: center;
		gap: 2.5rem;
		padding: 4rem clamp(1.25rem, 6vw, 7rem);
	}
	.view {
		aspect-ratio: 0.68 / 1.09;
		width: min(100%, 26rem);
		overflow: hidden;
		border-radius: 50% 50% 0 0 / 31% 31% 0 0;
		border: 0.9rem solid #5b616c;
		/* Capiz panes, until a photo covers them */
		background:
			linear-gradient(90deg, #2b1a0f 4px, transparent 4px) 0 0 / 3.2rem 3.2rem,
			linear-gradient(#2b1a0f 4px, transparent 4px) 0 0 / 3.2rem 3.2rem,
			#e6c58f;
	}
	.view img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
	.words {
		max-width: 38rem;
	}
	.bell {
		width: min(60vw, 20rem);
	}
	.tower:is(.flat) .approach,
	.tower:is(.flat) .hello {
		z-index: 0;
	}
	.stage::before {
		content: '';
		display: block;
		height: 100svh;
	}
	@media (min-width: 900px) {
		.floor,
		.belfry {
			grid-template-columns: 1fr 1fr;
		}
		.view {
			justify-self: center;
		}
		.right .view,
		.floor:not(.right) .words {
			order: 0;
		}
		.floor:not(.right) .view {
			order: 1;
		}
	}
	.approach {
		height: 100svh;
	}

	@media (prefers-reduced-motion: no-preference) {
		.tower:not(.flat) {
			height: 1360svh;

			.stage {
				position: sticky;
				top: 0;
				height: 100svh;
				overflow: hidden;
			}
			.stage::before {
				display: none;
			}
			.inside {
				display: block;
				position: absolute;
				inset: 0;
			}
			.approach {
				/* The third arch of the tower, in the photo's own proportions */
				transform-origin: calc(max(100vw, 133.4svh) * 0.2345) calc(max(75vw, 100.05svh) * 0.632);
			}
			.floor {
				position: absolute;
				inset: 55svh 0 0;
				display: block;
				padding: 1.25rem;
				visibility: hidden;
				background: linear-gradient(transparent, rgb(12 16 24 / 0.86) 16%);
			}
			.view {
				position: absolute;
				width: 1px;
				height: 1px;
				opacity: 0;
			}
			.floor h2 {
				font-size: clamp(1.75rem, 3.7vw, 4rem);
			}
			.floor p {
				margin-top: 0.5rem;
				font-size: 0.98rem;
				line-height: 1.45;
			}
			.belfry {
				position: absolute;
				inset: 0;
				display: block;
				padding: 0;
				visibility: hidden;
			}
			.bell {
				position: absolute;
				top: 0;
				left: 50%;
				width: min(74vw, 44svh);
				margin-left: calc(min(74vw, 44svh) / -2);
			}
			.belfry .words {
				position: absolute;
				inset: auto 0 0;
				max-width: none;
				padding: 1.5rem 1.25rem 7svh;
				text-align: center;
			}
			.belfry p {
				max-width: 34rem;
				margin-inline: auto;
				font-size: 1.1rem;
			}
			.words button {
				margin-top: 1rem;
			}
		}
		@media (min-width: 900px) {
			.tower:not(.flat) {
				.floor {
					inset: 0 52% 0 0;
					display: grid;
					grid-template-columns: minmax(0, 34rem);
					align-items: center;
					padding: 5rem 1rem 2rem clamp(2rem, 6vw, 7rem);
					background: linear-gradient(90deg, rgb(12 16 24 / 0.72) 45%, transparent);
				}
				.floor.right {
					inset: 0 0 0 52%;
					justify-content: end;
					padding: 5rem clamp(4rem, 7vw, 8rem) 2rem 1rem;
					background: linear-gradient(270deg, rgb(12 16 24 / 0.72) 45%, transparent);
				}
				.floor p {
					margin-top: 0.9rem;
					font-size: clamp(1rem, 1.15vw, 1.15rem);
					line-height: 1.6;
				}
				.words button {
					margin-top: 1.4rem;
				}
				/* A little tower with a lamp in the window you are at */
				.climb {
					position: absolute;
					right: 1.25rem;
					top: 50%;
					display: flex;
					flex-direction: column-reverse;
					gap: 0.35rem;
					transform: translateY(-50%);
					opacity: 0;
					visibility: hidden;
					transition: opacity 0.3s;
				}
				.climb.shown {
					opacity: 1;
					visibility: visible;
				}
				.climb button {
					position: relative;
					padding: 0.3rem 0.5rem;
				}
				.climb i {
					display: block;
					width: 0.95rem;
					height: 1.5rem;
					border-radius: 99px 99px 0 0;
					background: rgb(12 16 24 / 0.6);
					box-shadow: 0 0 0 2px rgb(255 255 255 / 0.65);
					transition: background 0.3s;
				}
				.climb .lit i {
					background: #f0bf77;
				}
				.climb span {
					position: absolute;
					right: 100%;
					top: 50%;
					transform: translateY(-50%);
					white-space: nowrap;
					padding: 0.35rem 0.8rem;
					background: #f0bf77;
					color: #20130a;
					font-weight: 700;
					opacity: 0;
					pointer-events: none;
					transition: opacity 0.2s;
				}
				.climb button:hover span,
				.climb button:focus-visible span {
					opacity: 1;
				}
			}
		}
	}

	/* Small screens keep the first paragraph in the tower; the rest opens with the photos */
	@media (max-width: 899px) and (prefers-reduced-motion: no-preference) {
		.tower:not(.flat) {
			.floor:has(button) .extra,
			.floor:has(button) .prints,
			.wide {
				display: none;
			}
			.narrow {
				display: inline;
			}
		}
	}
	@media (max-width: 899px) and (max-height: 700px) and (prefers-reduced-motion: no-preference) {
		.tower:not(.flat) .floor {
			padding-top: 0.6rem;

			h2 {
				font-size: 1.55rem;
			}
			p {
				font-size: 0.9rem;
				line-height: 1.38;
			}
		}
	}
	@media (max-width: 899px) {
		.hello {
			inset: auto 0 0;
			padding: 6rem 1.25rem 8svh;
			background: linear-gradient(transparent, rgb(12 18 32 / 0.85) 40%);
		}
		.tower.flat .hello {
			top: auto;
			bottom: auto;
		}
	}
</style>
