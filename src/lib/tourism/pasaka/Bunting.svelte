<script>
	/** Fiesta bunting: a sagging line of paper flags, as strung over the church and plaza. */
	let {
		sag = 70,
		flags = 22,
		colors = ['#f0167c', '#ffc61a', '#16c7f2', '#9bd42e', '#1b2bd0']
	} = $props();
	const point = (t) => [t * 1440, 8 + sag * 4 * t * (1 - t)];
	const items = $derived(
		Array.from({ length: flags }, (_, i) => {
			const [x1, y1] = point((i + 0.14) / flags);
			const [x2, y2] = point((i + 0.86) / flags);
			return {
				d: `M${x1} ${y1}L${x2} ${y2}L${(x1 + x2) / 2} ${(y1 + y2) / 2 + 52}Z`,
				color: colors[i % colors.length]
			};
		})
	);
</script>

<svg viewBox="0 0 1440 {sag + 70}" aria-hidden="true">
	<path d="M0 8Q720 {8 + sag * 2} 1440 8" fill="none" stroke="#33072b" stroke-width="2.5" />
	{#each items as f, i (i)}<path d={f.d} fill={f.color} />{/each}
</svg>

<style>
	svg {
		display: block;
		flex: none;
		width: max(100%, 60rem);
		height: auto;
		overflow: visible;
	}
</style>
