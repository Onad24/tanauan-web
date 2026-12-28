<script>
	/** A Filipino star lantern: ten panes of shell in a ring, with two paper tails. */
	let { colors = ['#e2352b', '#f4b740'], delay = 0, tails = true } = $props();

	const point = (angle, radius) => {
		const turn = ((angle - 90) * Math.PI) / 180;
		return `${(50 + Math.cos(turn) * radius).toFixed(2)},${(50 + Math.sin(turn) * radius).toFixed(2)}`;
	};
	const panes = Array.from({ length: 10 }, (_, i) => ({
		star: `50,50 ${point(i * 36, i % 2 ? 17 : 39)} ${point((i + 1) * 36, i % 2 ? 39 : 17)}`,
		order: Math.floor(i / 2)
	}));
	const gaps = Array.from(
		{ length: 5 },
		(_, i) => `${point(i * 72, 39)} ${point(i * 72 + 36, 17)} ${point(i * 72 + 72, 39)}`
	);
	const beads = Array.from({ length: 20 }, (_, i) => point(i * 18, 44.5).split(','));
</script>

<svg
	viewBox="0 0 100 {tails ? 150 : 100}"
	aria-hidden="true"
	class="parol"
	style:--a={colors[0]}
	style:--b={colors[1]}
	style:--delay="{delay}s"
>
	{#if tails}
		{#each [[25, 80, -1], [75, 80, 1]] as [x, y, side] (x)}
			<g class="tail" style:--side={side}>
				{#each [-6, -3, 0, 3, 6] as offset, i (offset)}
					<path
						d="M{x} {y}q{offset} 22 {offset * 0.7 + side * 3} {52 + (i % 2) * 6}"
						stroke={i % 2 ? colors[1] : colors[0]}
					/>
				{/each}
				<circle cx={x} cy={y} r="4" fill={colors[1]} />
			</g>
		{/each}
	{/if}
	<circle cx="50" cy="50" r="42" class="glass" />
	{#each gaps as shape, i (shape)}
		<polygon points={shape} class="gap" style:--n={i} />
	{/each}
	{#each panes as { star, order }, i (star)}
		<polygon points={star} class="pane" class:shade={i % 2} style:--n={order} />
	{/each}
	<circle cx="50" cy="50" r="47" class="ring" />
	<circle cx="50" cy="50" r="42" class="thin ring" />
	{#each beads as [cx, cy], i (i)}
		<circle {cx} {cy} r="1.7" class="bead" style:--n={i % 5} />
	{/each}
</svg>

<style>
	.parol {
		display: block;
		width: 100%;
		overflow: visible;
	}
	.glass {
		fill: color-mix(in srgb, var(--a) 35%, #2a0d0a);
		fill-opacity: 0.85;
	}
	.gap {
		fill: color-mix(in srgb, var(--a) 70%, #fff);
		fill-opacity: 0.35;
	}
	.pane {
		fill: var(--b);
		stroke: #fff6dc;
		stroke-width: 0.5;
	}
	.pane.shade {
		fill: color-mix(in srgb, var(--b) 45%, #fff);
	}
	.ring {
		fill: none;
		stroke: #fff1cc;
		stroke-width: 1.6;
	}
	.ring.thin {
		stroke-width: 0.8;
	}
	.bead {
		fill: #fffbe9;
	}
	.tail path {
		fill: none;
		stroke-width: 1.7;
		stroke-linecap: round;
	}
	@media (prefers-reduced-motion: no-preference) {
		/* Light runs around the star, pane after pane */
		.pane,
		.gap,
		.bead {
			animation: glow 2.5s calc(var(--n) * 0.5s + var(--delay)) ease-in-out infinite;
		}
		@keyframes glow {
			0%,
			60%,
			100% {
				opacity: 0.72;
			}
			20% {
				opacity: 1;
			}
		}
	}
</style>
