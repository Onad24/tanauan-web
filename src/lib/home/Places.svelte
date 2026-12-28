<script>
	import { onNavigate } from '$app/navigation';
	import { gsap } from 'gsap';
	import { ScrollTrigger } from 'gsap/ScrollTrigger';

	gsap.registerPlugin(ScrollTrigger);

	let { places } = $props();
	let open = $state(0);
	let opened; // the panel the visitor chose

	/** The panels rise one after another the first time they are seen. */
	function arrive(node) {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return {};
		const context = gsap.context(() => {
			for (const panel of node.children) {
				gsap.from(panel, {
					clipPath: 'inset(100% 0% 0% 0% round 1.25rem)',
					duration: 1.1,
					delay: window.innerWidth >= 1024 ? [...node.children].indexOf(panel) * 0.12 : 0,
					ease: 'power3.inOut',
					clearProps: 'clipPath',
					scrollTrigger: { trigger: panel, start: 'top 85%' }
				});
			}
		}, node);
		return { destroy: () => context.revert() };
	}

	// The chosen photo grows until it fills the screen, then becomes the next page
	onNavigate((navigation) => {
		const panel = opened;
		opened = undefined;
		if (!panel || !document.startViewTransition) return;
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		panel.style.viewTransitionName = 'opened-place';
		return new Promise((resolve) => {
			document.startViewTransition(async () => {
				resolve();
				await navigation.complete;
			});
		});
	});
</script>

<div
	class="places mx-auto flex max-w-[110rem] flex-col gap-3 px-4 pb-20 md:px-8 md:pb-28"
	use:arrive
>
	{#each places as { name, text, image, alt, href, link, focus = 50 }, i (name)}
		<a
			{href}
			class="place relative block overflow-hidden rounded-[1.25rem] bg-ink"
			class:open={open === i}
			onpointerenter={(e) => e.pointerType === 'mouse' && (open = i)}
			onfocus={() => (open = i)}
			onclick={(e) => (opened = e.currentTarget)}
		>
			<img src={image} {alt} loading="lazy" class="photo" style:--focus="-{focus}%" />
			<span class="place-shade absolute inset-0"></span>
			<span class="words absolute inset-x-0 bottom-0 block p-6 md:p-10">
				<span
					class="block font-serif text-[clamp(2.2rem,5vw,5rem)] leading-none font-bold text-balance"
					>{name}</span
				>
				<span class="mt-3 block max-w-lg text-lg leading-relaxed">{text}</span>
				<span class="more mt-4 inline-block font-semibold">{link}</span>
			</span>
			<span class="spine font-serif text-3xl font-bold" aria-hidden="true">{name}</span>
		</a>
	{/each}
</div>

<style>
	.place {
		height: 68svh;
		min-height: 25rem;
	}
	.photo {
		position: absolute;
		inset: 0;
		height: 100%;
		width: 100%;
		object-fit: cover;
	}
	.place-shade {
		background: linear-gradient(
			to top,
			rgb(6 32 44 / 0.92),
			rgb(6 32 44 / 0.45) 42%,
			transparent 75%
		);
	}
	.more {
		text-decoration: underline;
		text-decoration-color: var(--color-gold);
		text-underline-offset: 0.35em;
		text-decoration-thickness: 1.5px;
	}
	.place:hover .more {
		text-decoration-thickness: 3px;
	}
	.place:focus-visible {
		outline: 3px solid var(--color-gold);
		outline-offset: 3px;
	}
	.spine {
		display: none;
	}

	/* With a mouse: four windows side by side, and the one you point at opens */
	@media (min-width: 1024px) and (hover: hover) {
		.places {
			flex-direction: row;
			height: 84vh;
			min-height: 34rem;
		}
		.place {
			height: auto;
			min-height: 0;
			min-width: 0;
			flex: 1 1 0;
			transition: flex-grow 0.9s cubic-bezier(0.16, 1, 0.3, 1);
		}
		.place.open {
			flex-grow: 6;
		}
		/* The photo keeps its size, so opening a window shows more of it instead of stretching it */
		.photo {
			left: 50%;
			right: auto;
			width: max(66vw, 100%);
			max-width: none;
			transform: translateX(var(--focus));
			transition: transform 0.9s cubic-bezier(0.16, 1, 0.3, 1);
		}
		.open .photo {
			transform: translateX(-50%);
		}
		.words {
			width: min(50vw, 60rem);
			opacity: 0;
			transition: opacity 0.2s;
		}
		.open .words {
			opacity: 1;
			transition: opacity 0.5s 0.3s;
		}
		.spine {
			position: absolute;
			display: block;
			bottom: 2rem;
			left: 50%;
			writing-mode: vertical-rl;
			transform: translateX(-50%) rotate(180deg);
			white-space: nowrap;
			transition: opacity 0.4s 0.2s;
		}
		.open .spine {
			opacity: 0;
			transition-delay: 0s;
			transition-duration: 0.15s;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.place,
		.photo,
		.words,
		.spine {
			transition: none !important;
		}
	}

	:global(::view-transition-group(opened-place)) {
		z-index: 2;
		animation: grow-place 0.7s cubic-bezier(0.76, 0, 0.24, 1) forwards;
	}
	:global(::view-transition-image-pair(opened-place)) {
		isolation: auto;
	}
	:global(::view-transition-old(opened-place)) {
		height: 100%;
		width: 100%;
		object-fit: cover;
		animation: hand-over 0.45s 0.65s ease-out both;
	}
	@keyframes -global-grow-place {
		to {
			transform: none;
			width: 100vw;
			height: 100vh;
		}
	}
	@keyframes -global-hand-over {
		to {
			opacity: 0;
		}
	}
</style>
