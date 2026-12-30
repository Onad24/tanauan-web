<script>
	/** A window lights up for every child, and the page counts the birth certificates to bring */
	let { ages = $bindable() } = $props();

	const MOST = 8;
	const LIMIT = 22;
	const windows = Array.from({ length: MOST }, (_, i) => ({
		x: 62 + (i % 4) * 46,
		y: 112 + Math.floor(i / 4) * 50
	}));
	const count = $derived(ages.filter((age) => age <= LIMIT).length);
</script>

<div class="home">
	<svg viewBox="0 0 300 260" aria-hidden="true">
		<path class="roof" d="M20 96 150 20l130 76z" />
		<path class="wall" d="M40 96h220v144H40z" />
		<path class="ground" d="M8 240h284" />
		{#each windows as spot, i (i)}
			<g class:lit={ages[i] <= LIMIT} class:grown={ages[i] > LIMIT}>
				<rect x={spot.x} y={spot.y} width="38" height="36" rx="2" />
				<path d="M{spot.x + 19} {spot.y}v36M{spot.x} {spot.y + 18}h38" />
			</g>
		{/each}
		<path class="door" d="M134 240v-24a16 16 0 0 1 32 0v24z" />
	</svg>
	<div class="ask">
		<h2>How old are your children?</h2>
		<ul>
			{#each ages as age, i (i)}
				<li>
					<label>
						<span class="sr-only">Age of child {i + 1}</span>
						<select value={age} onchange={(e) => (ages[i] = +e.currentTarget.value)}>
							<option value={0}>Under 1</option>
							{#each { length: 30 } as _, y (y)}<option value={y + 1}>{y + 1}</option>{/each}
						</select>
					</label>
					{#if ages.length > 1}
						<button
							class="remove"
							aria-label="Remove child {i + 1}"
							onclick={() => (ages = ages.filter((_, at) => at !== i))}>&times;</button
						>
					{/if}
				</li>
			{/each}
			{#if ages.length < MOST}
				<li><button class="add" onclick={() => (ages = [...ages, 5])}>Add a child</button></li>
			{/if}
		</ul>
		<p aria-live="polite">
			{#key count}<strong>{count}</strong>{/key}
			<span
				>{count === 1 ? 'birth certificate' : 'birth certificates'} to bring, for children {LIMIT} years
				old and below</span
			>
		</p>
	</div>
</div>

<style>
	.home {
		display: grid;
		grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
		align-items: center;
		gap: 2.5rem;
	}
	.roof {
		fill: #7cc7ea;
	}
	.wall {
		fill: #1a73a3;
	}
	.door {
		fill: #063a58;
	}
	.ground {
		stroke: #6db4d6;
		stroke-width: 2;
	}
	rect {
		fill: #063a58;
		transition: fill 0.5s;
	}
	g path {
		stroke: #1a73a3;
		stroke-width: 2.5;
	}
	.lit rect {
		fill: #fccb04;
		filter: drop-shadow(0 0 7px #fccb0499);
		animation: light 0.7s;
	}
	.grown rect {
		fill: #9ccbe3;
	}
	@keyframes light {
		0%,
		40% {
			fill: #063a58;
		}
		20%,
		60% {
			fill: #fccb04;
		}
	}
	h2 {
		font-size: 1.375rem;
		font-weight: 600;
		line-height: 1.25;
	}
	ul {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		margin: 1rem 0 1.4rem;
	}
	li {
		display: flex;
	}
	select,
	button {
		height: 2.9rem;
		border-radius: 0.4rem;
		background: #084c73;
		color: #fff;
		font-weight: 600;
		cursor: pointer;
	}
	select {
		padding: 0 0.6rem 0 0.9rem;
		border: 1.5px solid #9ccbe3;
	}
	select option {
		background: #181d39;
	}
	.remove {
		width: 2.4rem;
		margin-left: 2px;
		font-size: 1.25rem;
	}
	.add {
		padding: 0 1.1rem;
		background: #fff;
		color: #181d39;
		transition: background 0.25s;
	}
	.add:hover,
	.remove:hover {
		background: #fccb04;
		color: #181d39;
	}
	select:focus-visible,
	button:focus-visible {
		outline: 3px solid #fff;
		outline-offset: 2px;
	}
	p {
		display: flex;
		align-items: center;
		gap: 1rem;
		line-height: 1.45;
	}
	strong {
		color: #fccb04;
		font-family: 'Saira', 'Inter', sans-serif;
		font-size: 3.5rem;
		line-height: 1;
		animation: pop 0.45s cubic-bezier(0.3, 1.8, 0.5, 1);
	}
	@keyframes pop {
		from {
			transform: scale(0.4);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.lit rect,
		strong {
			animation: none;
		}
		rect,
		.add {
			transition: none;
		}
	}
	@media (max-width: 599px) {
		.home {
			grid-template-columns: minmax(0, 1fr);
			gap: 1.25rem;
		}
		svg {
			max-height: 13rem;
		}
	}
</style>
