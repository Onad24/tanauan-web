<script>
	/** Strip between two sections where the sea creeps up over the first as you scroll. */
	import { gsap } from 'gsap';
	import Wash from './Wash.svelte';
	import { prefersStill } from './motion.js';

	/** Colors as #rrggbb: the section above, and the one the water leaves behind. */
	let { above, below } = $props();

	let wash = $state();
	const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
	const shots = $derived([{ color: rgb(above) }, { color: rgb(below) }]);

	function climb(node) {
		wash.set(0, 1, 0.3);
		if (prefersStill()) return {};
		const water = { t: 0.2 };
		const tween = gsap.to(water, {
			t: 0.36,
			ease: 'none',
			onUpdate: () => wash.set(0, 1, water.t),
			scrollTrigger: { trigger: node, start: 'top bottom', end: 'bottom top', scrub: 0.6 }
		});
		return {
			destroy() {
				tween.scrollTrigger?.kill();
				tween.kill();
			}
		};
	}
</script>

<div class="tide" style:background={below} use:climb aria-hidden="true">
	<div><Wash bind:this={wash} {shots} angle={90} /></div>
</div>

<style>
	.tide {
		height: 62svh;
	}
	.tide > div {
		height: 100%;
		mask-image: linear-gradient(#000 72%, transparent);
	}
</style>
