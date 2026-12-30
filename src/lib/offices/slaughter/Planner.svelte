<script>
	/** Pick when you arrive, and the clock shows when the inspected meat is ready. */
	let { animal = $bindable() } = $props();
	const steps = [
		[0, 'Ask for the service', 'The meat inspector prepares your assessment.'],
		[
			5,
			'Bring the animal in',
			'It is checked before and after slaughter, then weighed and branded.'
		],
		[185, "Pay at the Treasurer's Office", 'Keep the official receipt.'],
		[190, 'Show the receipt', 'Your inspection certificate is prepared.'],
		[220, 'Take your meat home', '']
	];
	const TOTAL = 220;
	let start = $state(360);
	const say = (m) =>
		`${Math.floor(m / 60) % 12 || 12}:${String(m % 60).padStart(2, '0')} ${m % 1440 < 720 ? 'AM' : 'PM'}`;
	const end = $derived(start + TOTAL);
	const ticks = Array.from({ length: 12 }, (_, i) => i * 30);
</script>

<div class="fit">
	<div class="plan">
		<div class="ask">
			<div class="kinds" role="group" aria-label="What animal is it?">
				<button aria-pressed={animal === 'hog'} onclick={() => (animal = 'hog')}>Hog</button>
				<button aria-pressed={animal === 'cattle'} onclick={() => (animal = 'cattle')}
					>Cattle</button
				>
			</div>
			<label>
				<span>If I arrive at <b>{say(start)}</b></span>
				<input
					type="range"
					min="240"
					max="960"
					step="30"
					bind:value={start}
					aria-valuetext={say(start)}
				/>
			</label>
		</div>
		<div class="clock">
			<svg viewBox="0 0 240 240" aria-hidden="true">
				<circle cx="120" cy="120" r="112" fill="#fff" />
				{#each ticks as a (a)}
					<path
						stroke="#9fb8ca"
						stroke-width={a % 90 ? 3 : 6}
						d="M120 16v12"
						transform="rotate({a} 120 120)"
					/>
				{/each}
				<g class="turn" style:transform="rotate({start / 2}deg)">
					<circle
						class="span"
						cx="120"
						cy="120"
						r="80"
						pathLength="720"
						stroke-dasharray="{TOTAL} 720"
						transform="rotate(-90 120 120)"
					/>
				</g>
				<path class="hand hour" d="M120 128V74" style:transform="rotate({end / 2}deg)" />
				<path class="hand" d="M120 132V44" style:transform="rotate({end * 6}deg)" />
				<circle cx="120" cy="120" r="7" fill="#181d39" />
			</svg>
			<p aria-live="polite">Ready by<strong>{say(end)}</strong></p>
		</div>
		<ol>
			{#each steps as [at, name, text] (at)}
				<li>
					<time>{say(start + at)}</time>
					<div>
						<h3>{name}</h3>
						{#if text}<p>{text}</p>{/if}
					</div>
				</li>
			{/each}
		</ol>
		<p class="note">
			Times follow the office's Citizen's Charter. Ask the slaughterhouse first when it accepts
			animals.
		</p>
	</div>
</div>

<style>
	.fit {
		container-type: inline-size;
	}
	.plan {
		display: grid;
		grid-template-columns: minmax(0, 0.8fr) minmax(0, 1fr);
		gap: 1.5rem 2.25rem;
	}
	.ask,
	.note {
		grid-column: 1 / -1;
	}
	.ask {
		display: flex;
		flex-wrap: wrap;
		align-items: end;
		gap: 1rem 2rem;
	}
	.kinds {
		display: flex;
		gap: 0.5rem;
	}
	button {
		padding: 0.5rem 1.1rem;
		border: 1px solid #9ccbe3;
		border-radius: 0.3rem;
		color: #fff;
		font-weight: 600;
		cursor: pointer;
		transition:
			background 0.2s,
			color 0.2s;
	}
	button:hover {
		background: #1a73a3;
	}
	[aria-pressed='true'],
	[aria-pressed='true']:hover {
		border-color: #fccb04;
		background: #fccb04;
		color: #181d39;
	}
	button:focus-visible,
	input:focus-visible {
		outline: 3px solid #fff;
		outline-offset: 4px;
	}
	label {
		flex: 1 1 15rem;
	}
	label span {
		display: block;
	}
	b,
	strong {
		font-family: 'Saira', 'Inter', sans-serif;
		font-size: 1.375rem;
		font-weight: 600;
		font-variant-numeric: tabular-nums;
	}
	input {
		width: 100%;
		height: 1.5rem;
		margin-top: 0.3rem;
		accent-color: #fccb04;
		cursor: pointer;
	}
	.clock {
		display: grid;
		justify-items: center;
		align-content: start;
		gap: 1rem;
	}
	svg {
		width: min(100%, 15rem);
	}
	.span {
		fill: none;
		stroke: #fccb04;
		stroke-width: 26;
	}
	.turn,
	.hand {
		transform-origin: 120px 120px;
		transition: transform 0.7s cubic-bezier(0.3, 1.2, 0.5, 1);
	}
	.hand {
		stroke: #181d39;
		stroke-width: 5;
		stroke-linecap: round;
	}
	.hour {
		stroke-width: 9;
	}
	.clock p {
		text-align: center;
	}
	strong {
		display: block;
		color: #fccb04;
		font-size: 1.875rem;
		line-height: 1.2;
	}
	li {
		position: relative;
		display: grid;
		grid-template-columns: 5.2rem minmax(0, 1fr);
		gap: 1.7rem;
		padding-bottom: 0.95rem;
	}
	li::before,
	li:not(:last-child)::after {
		position: absolute;
		left: 5.85rem;
		background: #0674a8;
		content: '';
	}
	li::before {
		z-index: 1;
		top: 0.35rem;
		width: 0.8rem;
		height: 0.8rem;
		border-radius: 50%;
	}
	li:last-child::before {
		background: #fccb04;
	}
	li:not(:last-child)::after {
		top: 0.7rem;
		bottom: -0.5rem;
		left: 6.15rem;
		width: 0.2rem;
	}
	time {
		font-weight: 600;
		font-variant-numeric: tabular-nums;
		text-align: right;
	}
	h3 {
		font-weight: 600;
		line-height: 1.35;
	}
	li p {
		color: #cdd6e6;
		font-size: 0.9375rem;
		line-height: 1.45;
	}
	.note {
		color: #cdd6e6;
		font-size: 0.9375rem;
		line-height: 1.5;
	}
	@container (max-width: 32rem) {
		.plan {
			grid-template-columns: minmax(0, 1fr);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.turn,
		.hand,
		button {
			transition: none;
		}
	}
</style>
