<script>
	/** One ring for every year, like a tree. The gold rings are when new help opens. */
	let { age = $bindable(), pick } = $props();

	const START = 60;
	const END = 105;
	// Each entry: age, name, program, and the age it is no longer the one to ask for
	const help = [
		[60, 'Senior Citizen ID', 'senior-id', END + 1],
		[90, 'Nonagenarian program', 'turned-90', 100],
		[100, 'Centenarian program', 'turned-100', END + 1]
	];
	const open = $derived(help.filter(([from, , , until]) => age >= from && age < until));
	const next = $derived(help.find(([from]) => from > age));

	// Slightly uneven, the way real rings grow
	const rings = Array.from({ length: END }, (_, i) => {
		const r = 6 + i * 1.32;
		return {
			year: i + 1,
			rx: r * (1 + 0.035 * Math.sin(i * 0.31)),
			ry: r * (1 - 0.03 * Math.cos(i * 0.23))
		};
	});
</script>

<div class="rings">
	<svg viewBox="-150 -150 300 300" aria-hidden="true">
		{#each rings as ring (ring.year)}
			<ellipse
				rx={ring.rx}
				ry={ring.ry}
				class:gold={[60, 90, 100].includes(ring.year)}
				class:grown={ring.year <= age}
				style:--d="{ring.year * 7}ms"
			/>
		{/each}
	</svg>
	<div class="ask">
		<label for="age">How old are you? <strong>{age}</strong></label>
		<input id="age" type="range" min={START} max={END} bind:value={age} />
		<p>You can apply for</p>
		<ul aria-live="polite">
			{#each open as [, name, id] (id)}
				<li><button onclick={() => pick(id)}>{name}</button></li>
			{/each}
		</ul>
		<p class="next">
			{next
				? `In ${next[0] - age} ${next[0] - age === 1 ? 'year' : 'years'}, you can also apply for the ${next[1]}.`
				: 'These are the programs for your age.'}
		</p>
	</div>
</div>

<style>
	.rings {
		display: grid;
		grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr);
		align-items: center;
		gap: 2.5rem;
	}
	ellipse {
		fill: none;
		stroke: #7f8cc4;
		stroke-width: 0.55;
		/* Years still to come stay faint */
		opacity: 0.16;
		transition: opacity 0.35s;
	}
	.grown {
		opacity: 1;
		animation: grow 0.6s var(--d) backwards;
	}
	.gold {
		stroke: #fccb04;
		stroke-width: 2.2;
	}
	@keyframes grow {
		from {
			opacity: 0;
			transform: scale(0.8);
		}
	}
	label {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 1rem;
		font-weight: 600;
	}
	strong {
		font-family: 'Saira', 'Inter', sans-serif;
		font-size: 3rem;
		line-height: 1;
		font-variant-numeric: tabular-nums;
	}
	input {
		width: 100%;
		height: 2.75rem;
		accent-color: #fccb04;
		cursor: pointer;
	}
	ul {
		display: grid;
		gap: 0.5rem;
		margin: 0.5rem 0 1rem;
	}
	button {
		width: 100%;
		padding: 0.75rem 1rem;
		border-radius: 0.4rem;
		background: #262d54;
		font-weight: 600;
		text-align: left;
		cursor: pointer;
		transition:
			background 0.25s,
			color 0.25s;
		animation: grow 0.4s;
	}
	button:hover {
		background: #fccb04;
		color: #181d39;
	}
	button:focus-visible,
	input:focus-visible {
		outline: 3px solid #fff;
		outline-offset: 2px;
	}
	p {
		color: #d3daf0;
	}
	.next {
		font-size: 0.9375rem;
		line-height: 1.5;
	}
	@media (prefers-reduced-motion: reduce) {
		ellipse,
		.grown,
		button {
			animation: none;
			transition: none;
		}
	}
	@media (max-width: 599px) {
		.rings {
			grid-template-columns: minmax(0, 1fr);
			gap: 1.25rem;
		}
		svg {
			max-height: 15rem;
		}
	}
</style>
