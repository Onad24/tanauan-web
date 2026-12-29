<script>
	/** A small land map. What happened to your property happens to the yellow lot. */
	let { chosen, pick } = $props();
	const stories = [
		['copy', 'I need a copy or certificate'],
		['transfer', 'I bought or inherited it'],
		['first', 'I have a title, but no declaration'],
		['building', 'I built on it'],
		['correct', 'The details are wrong'],
		['use', 'Its use changed'],
		['mortgage', 'It has a mortgage or bail bond']
	];

	// Grid units to the drawing: x goes right and down, y goes left and down, z goes up
	const at = (x, y, z = 0) => `${320 + (x - y) * 44},${66 + (x + y) * 22 - z * 44}`;
	const flat = (x, y, w, d, z = 0) =>
		[at(x, y, z), at(x + w, y, z), at(x + w, y + d, z), at(x, y + d, z)].join(' ');
	/** Left wall, right wall and top of a block */
	const block = (x, y, w, d, h) => [
		[at(x, y + d), at(x + w, y + d), at(x + w, y + d, h), at(x, y + d, h)].join(' '),
		[at(x + w, y), at(x + w, y + d), at(x + w, y + d, h), at(x + w, y, h)].join(' '),
		flat(x, y, w, d, h)
	];
	const lots = [
		[0, 0],
		[2.2, 0],
		[4.4, 0],
		[0, 2.2],
		[4.4, 2.2],
		[0, 4.4],
		[2.2, 4.4],
		[4.4, 4.4]
	];
	const near = [
		[0.5, 0.5, 1, 1, 0.8],
		[4.9, 0.4, 1, 1.2, 0.7],
		[0.4, 2.7, 1.1, 1, 0.9],
		[4.9, 4.9, 1, 1, 0.7]
	];
</script>

{#snippet solid(parts, left, right, top)}
	<polygon points={parts[0]} fill={left} />
	<polygon points={parts[1]} fill={right} />
	<polygon points={parts[2]} fill={top} />
{/snippet}

<div class="desk">
	<svg viewBox="20 30 600 320" class={chosen} aria-hidden="true">
		<polygon points={flat(-0.3, -0.3, 7, 7)} fill="#3a4478" />
		{#each lots as [x, y], i (i)}
			<polygon class="lot" style:--i={i} points={flat(x, y, 2, 2)} />
		{/each}
		{#each near.slice(0, 3) as b (b)}{@render solid(
				block(...b),
				'#8b95b5',
				'#6d7899',
				'#b9c6dc'
			)}{/each}

		<polygon class="mine" points={flat(2.2, 2.2, 2, 2)} />
		<polygon class="wider" points={flat(2.2, 2.2, 2.2, 2.2)} />
		<g class="crops">
			{#each [0.35, 0.75, 1.15, 1.55] as d (d)}
				<polygon points={flat(2.4, 2.2 + d, 1.6, 0.16, 0.12)} fill="#3f7d3a" />
			{/each}
		</g>
		<g class="shop">
			{@render solid(block(2.5, 2.5, 1.4, 1.4, 0.8), '#fff', '#cdd6e6', '#0674a8')}
			<polygon points={flat(2.5, 3.9, 1.4, 0.35, 0.5)} fill="#0674a8" />
		</g>
		<g class="home">
			{@render solid(block(2.6, 2.6, 1.2, 1.2, 0.8), '#fff', '#cdd6e6', '#dbe4f0')}
			<polygon
				points="{at(2.45, 3.95, 0.8)} {at(3.95, 3.95, 0.8)} {at(3.2, 3.2, 1.6)}"
				fill="#0674a8"
			/>
			<polygon
				points="{at(3.95, 2.45, 0.8)} {at(3.95, 3.95, 0.8)} {at(3.2, 3.2, 1.6)}"
				fill="#055a83"
			/>
		</g>
		<g class="border">
			<polygon points={flat(2.2, 2.2, 2, 2)} pathLength="1" />
			{#each [[2.2, 2.2], [4.2, 2.2], [4.2, 4.2], [2.2, 4.2]] as [x, y] (x + '-' + y)}
				<polyline points="{at(x, y)} {at(x, y, 0.45)}" />
			{/each}
		</g>
		<g class="flag">
			<polyline points="{at(3.2, 3.2)} {at(3.2, 3.2, 2)}" />
			<path d="M{at(3.2, 3.2, 2)}l54 12-54 14z" />
		</g>
		<g class="paper">
			<path fill="#fff" d="M282 82h76v98h-76z" />
			<path stroke="#8b95b5" stroke-width="4" d="M294 100h52M294 114h52M294 128h34" />
			<g class="stamp">
				<circle cx="336" cy="154" r="15" fill="none" stroke="#0674a8" stroke-width="4" />
				<path fill="none" stroke="#0674a8" stroke-width="4" d="M329 154l5 5 9-10" />
			</g>
			<path class="note" fill="#fccb04" d="M290 138h30v32h-30z" />
		</g>
		{@render solid(block(...near[3]), '#8b95b5', '#6d7899', '#b9c6dc')}
	</svg>
	<div class="stories" role="group" aria-label="What happened to your property?">
		<h2>About my property</h2>
		<div>
			{#each stories as [id, text] (id)}
				<button aria-pressed={chosen === id} onclick={() => pick(id)}>{text}</button>
			{/each}
		</div>
	</div>
</div>

<style>
	svg {
		display: block;
		width: 100%;
	}
	.lot {
		fill: #2a3260;
		animation: rise 0.6s calc(var(--i) * 60ms) cubic-bezier(0.2, 0.8, 0.25, 1) backwards;
	}
	.lot:nth-of-type(3n) {
		fill: #323c70;
	}
	@keyframes rise {
		from {
			opacity: 0;
			transform: translateY(1.5rem);
		}
	}
	.mine {
		fill: #fccb04;
		transition: fill 0.5s;
	}
	/* Each group belongs to one story and leaves when another is picked */
	.wider,
	svg > g {
		transform-box: fill-box;
		transform-origin: 50% 100%;
		transition:
			opacity 0.3s,
			transform 0.65s cubic-bezier(0.3, 1.45, 0.5, 1);
	}
	.wider {
		fill: #fccb0455;
		stroke: #fccb04;
		stroke-width: 3;
		stroke-dasharray: 7 5;
		transform-origin: 50% 0;
	}
	svg:not(.correct) .wider {
		opacity: 0;
		transform: scale(0.9);
	}
	svg:not(.building) .home,
	svg:not(.use) .shop {
		opacity: 0;
		transform: scaleY(0);
	}
	svg:not(.use) .crops {
		opacity: 0;
	}
	.use .crops {
		opacity: 0;
		transition-delay: 0.5s;
	}
	.use .shop {
		transition-delay: 0.3s;
	}
	.border {
		fill: none;
		stroke: #fff;
		stroke-width: 4;
	}
	.border polygon {
		stroke-dasharray: 1;
		stroke-dashoffset: 1;
	}
	.first .border polygon {
		stroke-dashoffset: 0;
		transition: stroke-dashoffset 1.1s cubic-bezier(0.5, 0, 0.2, 1);
	}
	svg:not(.first) .border {
		opacity: 0;
	}
	.flag polyline {
		stroke: #fff;
		stroke-width: 4;
	}
	.flag path {
		fill: #fff;
	}
	.transfer .mine {
		fill: #0674a8;
	}
	svg:not(.transfer) .flag {
		opacity: 0;
		transform: translateY(-3rem);
	}
	svg:not(.copy, .mortgage) .paper {
		opacity: 0;
		transform: translateY(3rem) scale(0.6);
	}
	.stamp,
	.note {
		transform-box: fill-box;
		transform-origin: 50% 50%;
		transition:
			opacity 0.2s 0.35s,
			transform 0.4s 0.35s cubic-bezier(0.3, 1.6, 0.5, 1);
	}
	svg:not(.copy) .stamp,
	svg:not(.mortgage) .note {
		opacity: 0;
		transform: scale(2);
	}
	h2 {
		font-size: 1.1875rem;
		font-weight: 600;
	}
	.stories div {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		margin-top: 0.7rem;
	}
	button {
		padding: 0.5rem 0.85rem;
		border: 1px solid #7f8cc4;
		border-radius: 0.3rem;
		color: #fff;
		font-weight: 600;
		text-align: left;
		cursor: pointer;
		transition:
			background 0.2s,
			color 0.2s;
	}
	button:hover {
		background: #2c3668;
	}
	[aria-pressed='true'],
	[aria-pressed='true']:hover {
		border-color: #fccb04;
		background: #fccb04;
		color: #181d39;
	}
	button:focus-visible {
		outline: 3px solid #fff;
		outline-offset: 3px;
	}
	@media (prefers-reduced-motion: reduce) {
		.lot {
			animation: none;
		}
		svg *,
		button {
			transition: none !important;
		}
	}
</style>
