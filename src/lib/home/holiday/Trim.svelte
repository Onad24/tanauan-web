<script>
	import LightString from './LightString.svelte';

	/** What hangs on, or stands at, the edge of a section on each occasion. */
	let { kind, colors = [], sides = true, dark = false } = $props();
	let width = $state(0);

	const spans = $derived(width ? Math.max(2, Math.round(width / (width >= 1280 ? 360 : 200))) : 0);
	const span = $derived(width / spans);
	const sagAt = (t) => 2 + 96 * t * (1 - t);
	const pennants = $derived.by(() => {
		const list = [];
		const each = Math.max(5, Math.round(span / 38));
		for (let s = 0; s < spans; s++)
			for (let i = 0; i < each; i++) {
				const t = (i + 0.5) / each;
				list.push({ x: (s + t) * span, y: sagAt(t), turn: (1 - 2 * t) * 14, size: span / each });
			}
		return list;
	});
	const leaves = $derived.by(() => {
		const list = [];
		const fans = width ? Math.max(3, Math.round(width / 170)) : 0;
		for (let f = 0; f < fans; f++)
			for (let i = 0; i < 9; i++) {
				const side = i - 4;
				list.push({
					x: ((f + 0.5) * width) / fans,
					turn: side * 17,
					long: 92 - Math.abs(side) * 7 - (f % 2) * 14
				});
			}
		return list;
	});
	const candles = $derived.by(() => {
		const count = width ? Math.round(width / 46) : 0;
		return Array.from({ length: count }, (_, i) => ({
			x: ((i + 0.5 + 0.28 * Math.sin(i * 12.9)) * width) / count,
			tall: 15 + 11 * Math.abs(Math.sin(i * 7.3))
		}));
	});
</script>

{#if kind === 'lights'}
	<LightString {sides} {dark} />
{:else}
	<div
		bind:clientWidth={width}
		class="trim"
		class:stand={kind === 'candles'}
		class:dark
		aria-hidden="true"
	>
		<svg {width} height="130">
			{#if kind === 'pennants' && spans}
				{#each { length: spans } as _, s (s)}
					<path class="cord" d="M{s * span} 2Q{(s + 0.5) * span} 50 {(s + 1) * span} 2" />
				{/each}
				{#each pennants as { x, y, turn, size }, i (i)}
					<g transform="translate({x.toFixed(1)} {y.toFixed(1)}) rotate({turn.toFixed(1)})">
						<path
							class="pennant"
							style:--wait="{-(i * 0.29) % 4}s"
							fill={colors[i % colors.length]}
							d="M{-size * 0.42} 0H{size * 0.42}L0 {size * 1.1}Z"
						/>
					</g>
				{/each}
			{:else if kind === 'palm'}
				{#each leaves as { x, turn, long }, i (i)}
					<g transform="translate({x.toFixed(1)} -8) rotate({turn})">
						<path
							class="leaf"
							style:--wait="{-(i * 0.41) % 6}s"
							fill={colors[i % colors.length]}
							d="M0 0Q7 {long * 0.4} 0 {long}Q-7 {long * 0.4} 0 0Z"
						/>
					</g>
				{/each}
			{:else if kind === 'candles'}
				{#each candles as { x, tall }, i (i)}
					<g transform="translate({x.toFixed(1)} 130)">
						<circle cy={-tall - 6} r="20" class="halo" style:--wait="{-(i * 0.53) % 4}s" />
						<rect x="-3" y={-tall} width="6" height={tall} class="wax" />
						<path class="flame" transform="translate(0 {-tall})" d="M0 -14Q5 -5 0 0Q-5 -5 0 -14Z" />
					</g>
				{/each}
			{/if}
		</svg>
	</div>
{/if}

<style>
	.trim {
		position: absolute;
		inset: 0;
		overflow: hidden;
		pointer-events: none;
		border-radius: inherit;
	}
	svg {
		position: absolute;
		top: 0;
		left: 0;
	}
	.stand svg {
		top: auto;
		bottom: 0;
	}
	.cord {
		fill: none;
		stroke: var(--color-ink);
		stroke-width: 1.5;
	}
	.dark .cord {
		stroke: rgb(255 255 255 / 0.6);
	}
	.halo {
		fill: #ffb347;
		opacity: 0.2;
	}
	.wax {
		fill: #e6cf9f;
	}
	.dark .wax {
		fill: #f3e3c0;
	}
	.flame {
		fill: #f08a1d;
	}
	.dark .flame {
		fill: #ffdc8a;
	}
	@media (prefers-reduced-motion: no-preference) {
		.pennant {
			animation: flap 3.2s var(--wait) ease-in-out infinite;
		}
		.leaf {
			animation: sway 6s var(--wait) ease-in-out infinite;
		}
		.halo {
			animation: breathe 4s var(--wait) ease-in-out infinite;
		}
	}
	@keyframes flap {
		50% {
			transform: skewX(12deg) scaleY(0.9);
		}
	}
	@keyframes sway {
		50% {
			transform: rotate(3deg);
		}
	}
	@keyframes breathe {
		50% {
			opacity: 0.1;
		}
	}
</style>
