<script>
	import { onMount } from 'svelte';

	/** Christmas lights hung along the edges of a section. They light up as the visitor scrolls. */
	let { sides = true, dark = false } = $props();

	const COLORS = ['#ff4b3e', '#ffc23d', '#2fc47a', '#4aa8ff', '#fff0c2'];
	let frame;
	let width = $state(0);
	let height = $state(0);

	const garland = $derived.by(() => {
		if (!width || !height) return { wires: [], bulbs: [] };
		const wires = [];
		const bulbs = [];
		// A wire sags between two hooks; the bulbs hang from it at even steps
		function hang(from, to, sag, count) {
			const middle = [(from[0] + to[0]) / 2 + sag[0] * 2, (from[1] + to[1]) / 2 + sag[1] * 2];
			wires.push(`M${from}Q${middle} ${to}`);
			for (let i = 0; i < count; i++) {
				const t = (i + 0.5) / count;
				const at = (n) => (1 - t) ** 2 * from[n] + 2 * t * (1 - t) * middle[n] + t * t * to[n];
				bulbs.push({ x: at(0), y: at(1) });
			}
		}
		const wide = width >= 1280;
		const spans = Math.max(2, Math.round(width / (wide ? 240 : 170)));
		for (let i = 0; i < spans; i++) {
			const step = width / spans;
			hang([i * step, 2], [(i + 1) * step, 2], [0, wide ? 26 : 18], wide ? 5 : 4);
		}
		if (sides) {
			const edge = wide ? 26 : 5;
			const drop = 260;
			const rows = Math.floor((height - 60) / drop);
			for (let i = 0; i < rows; i++) {
				const y = [i * drop + 30, (i + 1) * drop + 30];
				hang([width - edge, y[0]], [width - edge, y[1]], [wide ? -13 : -4, 0], 4);
				if (wide) hang([edge, y[0]], [edge, y[1]], [13, 0], 4);
			}
		}
		bulbs.forEach((bulb, i) => (bulb.color = COLORS[i % COLORS.length]));
		return { wires, bulbs };
	});

	onMount(() => {
		const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let waiting = false;
		function light() {
			waiting = false;
			const box = frame.getBoundingClientRect();
			if (box.bottom < -200 || box.top > window.innerHeight + 200) return;
			const line = window.innerHeight * 0.82 - box.top;
			for (const node of frame.querySelectorAll('.bulb')) {
				// Lights along the top come on from left to right
				const at = +node.dataset.y + (+node.dataset.x / (width || 1)) * 260;
				node.classList.toggle('lit', calm || at < line);
			}
		}
		const request = () => {
			if (!waiting) waiting = Boolean(requestAnimationFrame(light));
		};
		const watcher = new ResizeObserver(request);
		watcher.observe(frame);
		window.addEventListener('scroll', request, { passive: true });
		request();
		return () => {
			watcher.disconnect();
			window.removeEventListener('scroll', request);
		};
	});
</script>

<div
	bind:this={frame}
	bind:clientWidth={width}
	bind:clientHeight={height}
	class="frame"
	class:dark
	aria-hidden="true"
>
	<svg {width} {height}>
		{#each garland.wires as wire (wire)}
			<path d={wire} />
		{/each}
		{#each garland.bulbs as { x, y, color }, i (i)}
			<g
				class="bulb"
				data-x={x}
				data-y={y}
				transform="translate({x.toFixed(1)} {y.toFixed(1)})"
				style:--color={color}
				style:--wait="{(i * 0.37) % 3}s"
			>
				<circle r="15" cy="6" class="halo" />
				<rect x="-2" y="-1" width="4" height="4" rx="1" class="cap" />
				<ellipse cy="7.5" rx="4" ry="5.5" class="glass" />
			</g>
		{/each}
	</svg>
</div>

<style>
	.frame {
		position: absolute;
		inset: 0;
		overflow: hidden;
		pointer-events: none;
		border-radius: inherit;
	}
	svg {
		position: absolute;
		inset: 0;
	}
	path {
		fill: none;
		stroke: #1c3d2e;
		stroke-width: 1.5;
	}
	.cap {
		fill: #1c3d2e;
	}
	.dark path {
		stroke: #7d9a8b;
	}
	.dark .cap {
		fill: #7d9a8b;
	}
	.glass {
		fill: color-mix(in srgb, var(--color) 40%, #9aa8a2);
		transition: fill 0.35s;
	}
	.halo {
		fill: var(--color);
		opacity: 0;
		transition: opacity 0.35s;
	}
	:global(.bulb.lit) .glass {
		fill: var(--color);
	}
	:global(.bulb.lit) .halo {
		opacity: 0.22;
	}
	@media (prefers-reduced-motion: no-preference) {
		:global(.bulb.lit) .halo {
			animation: twinkle 3s var(--wait) ease-in-out infinite;
		}
		@keyframes twinkle {
			50% {
				opacity: 0.08;
			}
		}
	}
</style>
