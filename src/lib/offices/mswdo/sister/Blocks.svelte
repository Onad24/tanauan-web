<script>
	/** The four things a day care worker does with the office, as letter blocks to turn */
	const steps = [
		{
			letter: 'A',
			name: 'Show your appointment',
			text: 'Bring your barangay appointment form and your cedula. The office keeps a copy as proof that you are a day care worker of Tanauan.',
			time: '15 minutes'
		},
		{
			letter: 'B',
			name: 'Complete the ECCD checklist',
			text: 'Give the profiles of the children, the service provider and the facility.',
			time: '15 minutes'
		},
		{
			letter: 'C',
			name: "Join Children's Month and Moving Up",
			text: 'Workers and children take part. The office keeps the attendance and photos.',
			time: '2 hours'
		},
		{
			letter: 'D',
			name: 'Send the feeding list',
			text: 'Submit the list of children for the supplemental feeding program.',
			time: '15 minutes'
		}
	];
	let picked = $state(0);
	const step = $derived(steps[picked]);
</script>

<div class="play">
	<h2>For day care workers</h2>
	<div class="blocks" role="group" aria-label="Steps">
		{#each steps as item, i (item.letter)}
			<button
				style:--i={i}
				data-tone={i}
				aria-pressed={picked === i}
				aria-label="{item.letter}: {item.name}"
				onclick={() => (picked = i)}
			>
				<span class="cube"><b>{item.letter}</b><b>{i + 1}</b></span>
			</button>
		{/each}
	</div>
	{#key picked}
		<div class="card" aria-live="polite">
			<h3>{step.name}</h3>
			<p>{step.text}</p>
			<p class="time">Takes {step.time}</p>
		</div>
	{/key}
	<p class="parents">
		Enrolling a child? Ask the office about the day care center in your barangay.
	</p>
</div>

<style>
	h2 {
		font-size: 1.375rem;
		font-weight: 600;
	}
	.blocks {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 7.5rem));
		gap: 0.75rem;
		margin-top: 1.1rem;
		perspective: 50rem;
	}
	button {
		aspect-ratio: 1;
		cursor: pointer;
		/* The blocks drop in one after the other */
		animation: fall 0.8s calc(0.35s + var(--i) * 0.13s) cubic-bezier(0.3, 1.3, 0.5, 1) backwards;
	}
	@keyframes fall {
		from {
			opacity: 0;
			transform: translateY(-9rem) rotate(calc(-18deg + var(--i) * 12deg));
		}
	}
	.cube {
		position: relative;
		display: block;
		height: 100%;
		transform-style: preserve-3d;
		transition: transform 0.6s cubic-bezier(0.3, 1.3, 0.5, 1);
	}
	b {
		position: absolute;
		inset: 0;
		display: grid;
		place-items: center;
		border: 0.5rem solid var(--edge);
		border-radius: 0.6rem;
		background: var(--face);
		color: var(--ink);
		font-family: 'Saira', 'Inter', sans-serif;
		font-size: clamp(2rem, 4.2vw, 3.75rem);
		font-weight: 700;
		line-height: 1;
		backface-visibility: hidden;
	}
	b + b {
		transform: rotateY(180deg);
	}
	button:hover .cube {
		transform: rotateY(-22deg) rotateX(12deg);
	}
	/* The picked block turns to its number */
	[aria-pressed='true'] .cube,
	[aria-pressed='true']:hover .cube {
		transform: rotateY(180deg) translateY(-0.5rem);
	}
	button:focus-visible {
		outline: 3px solid #fff;
		outline-offset: 4px;
		border-radius: 0.6rem;
	}
	[data-tone='0'] {
		--face: #fccb04;
		--edge: #e0b200;
		--ink: #181d39;
	}
	[data-tone='1'] {
		--face: #0674a8;
		--edge: #055a83;
		--ink: #fff;
	}
	[data-tone='2'] {
		--face: #fff;
		--edge: #cdd6e6;
		--ink: #0674a8;
	}
	[data-tone='3'] {
		--face: #4b568c;
		--edge: #394275;
		--ink: #fff;
	}
	.card {
		min-height: 9.5rem;
		margin-top: 1.5rem;
		padding: 1.25rem 1.4rem;
		border-radius: 0.6rem;
		background: #262d54;
		animation: turn 0.4s cubic-bezier(0.2, 0.8, 0.25, 1);
	}
	@keyframes turn {
		from {
			opacity: 0;
			transform: translateY(0.8rem);
		}
	}
	h3 {
		font-size: 1.375rem;
		font-weight: 600;
		line-height: 1.25;
	}
	p {
		margin-top: 0.4rem;
		line-height: 1.55;
	}
	.time {
		color: #fccb04;
		font-weight: 600;
	}
	.parents {
		margin-top: 1rem;
		color: #d3daf0;
		font-size: 0.9375rem;
	}
	@media (prefers-reduced-motion: reduce) {
		button,
		.card {
			animation: none;
		}
		.cube {
			transition: none;
		}
	}
</style>
