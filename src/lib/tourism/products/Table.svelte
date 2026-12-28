<script>
	/** Pinned scene: a mat is laid, then each product is woven into the next as you scroll. */
	import { onMount } from 'svelte';
	import { gsap } from 'gsap';
	import { ScrollTrigger } from 'gsap/ScrollTrigger';
	import Weave from './Weave.svelte';
	import { photo, products } from './data.js';

	let { onread } = $props();

	const leaf = '#17351f';
	let section;
	let stage;
	let weave = $state();
	let scenes = $state.raw([]);

	onMount(() => {
		gsap.registerPlugin(ScrollTrigger);
		const media = gsap.matchMedia();
		media.add(
			'(prefers-reduced-motion: no-preference)',
			() => {
				const imgs = [...stage.querySelectorAll('img')];
				// Scene 0 is the bare table, 1 the mat, then one per product
				scenes = [
					{ panel: leaf },
					{ panel: leaf, mat: true },
					...products.map((p, i) => ({ panel: p.color, img: imgs[i] }))
				];
				const now = { s: 1 };
				const lay = { t: 0 };
				const paint = () => {
					if (now.s <= 1 && lay.t < 1) return weave.set(0, 1, lay.t);
					const i = Math.min(products.length, Math.floor(now.s));
					weave.set(i, i + 1, now.s - i);
				};
				paint();
				const laying = gsap.to(lay, {
					t: 1,
					duration: 2.4,
					delay: 0.2,
					ease: 'sine.inOut',
					onUpdate: paint
				});

				const texts = [...stage.querySelectorAll('.text')];
				const tl = gsap.timeline({
					defaults: { ease: 'none' },
					onUpdate: paint,
					scrollTrigger: { trigger: section, start: 'top top', end: 'bottom bottom', scrub: 0.4 }
				});
				products.forEach((_, i) => {
					const at = i * 1.7 + (i ? 0.75 : 0.25);
					tl.to(texts[i], { autoAlpha: 0, y: -30, duration: 0.2 }, at)
						.to(now, { s: i + 2, duration: 0.95, ease: 'sine.inOut' }, at + 0.08)
						.fromTo(
							texts[i + 1],
							{ autoAlpha: 0, y: 40 },
							{ autoAlpha: 1, y: 0, duration: 0.25, immediateRender: true },
							at + 0.92
						);
				});
				tl.to({}, { duration: 0.5 });
				return () => laying.kill();
			},
			section
		);
		return () => media.revert();
	});
</script>

<section class="weaving" bind:this={section} style:--leaf={leaf}>
	<div class="stage" bind:this={stage}>
		<div class="cloth"><Weave bind:this={weave} {scenes} /></div>
		<div class="text first">
			<h1>Our products</h1>
			<p>
				From sweet binagol and silky chocolate moron to clay pots and sun-dried fish, taste and
				experience the true warmth of Tanauan.
			</p>
			<a href="#all">See all nine at once</a>
		</div>
		{#each products as p (p.id)}
			<article class="course" style:--panel={p.color} class:dark={p.darkText}>
				<img src={photo(p.id)} alt={p.name} />
				<div class="text">
					<h2 style:--letters={Math.max(...p.title.split(' ').map((w) => w.length))}>{p.title}</h2>
					<p class="local">{p.localName}</p>
					<p>{p.desc}</p>
					<button type="button" onclick={() => onread(p)}
						>Read the story<span class="sr-only"> of {p.name}</span></button
					>
				</div>
			</article>
		{/each}
	</div>
</section>

<style>
	.weaving {
		background: var(--leaf);
		color: #fff;
	}
	.cloth {
		display: none;
	}
	h1,
	h2 {
		font-family: var(--sign);
		line-height: 0.95;
	}
	h1 {
		font-size: clamp(3.2rem, 7.4vw, 8.5rem);
	}
	h2 {
		/* As large as the longest word allows inside the panel */
		font-size: clamp(3rem, min(calc(48vw / var(--letters)), 11vw), 11rem);
	}
	.text p {
		max-width: 31rem;
		margin-top: 1.25rem;
		font-size: clamp(1.05rem, 1.35vw, 1.3rem);
		line-height: 1.55;
	}
	.text .local {
		margin-top: 0.75rem;
		font-weight: 700;
	}
	a,
	button {
		display: inline-block;
		margin-top: 1.75rem;
		padding: 0.9rem 1.6rem;
		background: #fff;
		color: #2a1509;
		font-weight: 700;
		transition: background 0.2s;
	}
	a:hover,
	button:hover {
		background: #f0bd3b;
	}
	a:focus-visible,
	button:focus-visible {
		outline: 3px solid currentColor;
		outline-offset: 3px;
	}
	.dark {
		color: #2a1509;
	}
	.dark button {
		background: #2a1509;
		color: #fff;
	}
	.dark button:hover {
		background: #6f1230;
	}

	/* Without motion: one product after another, photo beside words */
	@media (prefers-reduced-motion: reduce) {
		.text {
			padding: 4rem clamp(1.25rem, 4vw, 4rem);
		}
		.first {
			padding-top: 9rem;
		}
		.course {
			background: var(--panel);
		}
		img {
			width: 100%;
			height: 60svh;
			object-fit: cover;
		}
		@media (min-width: 900px) {
			.course {
				display: grid;
				grid-template-columns: 3fr 2fr;
				align-items: center;
			}
			.course img {
				order: 2;
				height: 100svh;
			}
			.course {
				grid-template-columns: 2fr 3fr;
			}
		}
	}

	@media (prefers-reduced-motion: no-preference) {
		.weaving {
			height: 1250svh;
		}
		.stage {
			position: sticky;
			top: 0;
			height: 100svh;
			overflow: hidden;
		}
		.cloth {
			display: block;
			position: absolute;
			inset: 0;
		}
		/* Keeps the menu readable over the mat */
		.cloth::after {
			content: '';
			position: absolute;
			inset: 0 0 auto;
			height: 8rem;
			background: linear-gradient(rgb(10 24 14 / 0.8), transparent);
		}
		img {
			position: absolute;
			width: 1px;
			height: 1px;
			opacity: 0;
		}
		.text {
			position: absolute;
			inset: 46% 0 0;
			display: flex;
			flex-direction: column;
			align-items: flex-start;
			justify-content: center;
			padding: 1rem clamp(1.25rem, 3.5vw, 4rem);
		}
		.course .text {
			visibility: hidden;
		}
		.first > * {
			animation: arrive 0.9s 2.2s cubic-bezier(0.2, 0.8, 0.2, 1) both;
		}
		@media (min-width: 900px) {
			.text {
				inset: 0 60% 0 0;
				padding-top: 5rem;
			}
		}
	}
	@keyframes arrive {
		from {
			opacity: 0;
			transform: translateY(1.5rem);
		}
	}
</style>
