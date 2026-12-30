<script>
	import { words } from '$lib/offices/planning/reveal.js';

	/** A quick check against the scholarship ordinance. Nothing is saved or sent. */
	let { apply } = $props();
	const rules = [
		'I live in Tanauan',
		'I am graduating from senior high school, or I finished it but cannot afford college',
		'My family earns ₱25,000 a year or less',
		'My general average is 85% or higher',
		'I have no other scholarship or school grant'
	];
	const keep = [
		'No failing grade in any subject',
		'An average of at least 2.0 every semester',
		'Your signed grades, submitted every semester',
		'Seminars and meetings of the Scholarship Board'
	];
	let yes = $state(rules.map(() => false));
	const count = $derived(yes.filter(Boolean).length);
	const ready = $derived(count === rules.length);
</script>

<section class="scholar">
	<div class="check">
		<h2 use:words>Can I get the municipal scholarship?</h2>
		<p>Tick what is true for you.</p>
		<div class="rules">
			{#each rules as rule, i (rule)}
				<label class:on={yes[i]}>
					<input type="checkbox" bind:checked={yes[i]} />
					<span class="box" aria-hidden="true"
						><svg viewBox="0 0 24 24"><path d="M5 12.5l4.6 4.6L19 7.5" /></svg></span
					>
					{rule}
				</label>
			{/each}
		</div>
	</div>
	<div class="grant" class:ready>
		<div class="steps" aria-hidden="true">
			{#each rules as rule, i (rule)}<span class:up={i < count} style:--i={i}></span>{/each}
			<svg class="cap" viewBox="0 0 100 70" style:--at={count}>
				<path fill="#fff" d="M50 4l48 19-48 19L2 23z" />
				<path fill="#cdd6e6" d="M24 34v16q26 13 52 0V34L50 44z" />
				<path fill="none" stroke="#fccb04" stroke-width="3" d="M90 26v26" />
				<path fill="#fccb04" d="M86 50h8l2 14H84z" />
			</svg>
		</div>
		<p class="result" aria-live="polite">
			{#if ready}<strong>You can apply.</strong> You still need to pass the exam with 80%.
			{:else}<strong>{count} of {rules.length}</strong> All five must be true before you apply.{/if}
		</p>
		<p class="amount"><b>₱1,000</b> every month for scholars</p>
		<h3>To keep it, you need</h3>
		<ul>
			{#each keep as line (line)}<li>{line}</li>{/each}
		</ul>
		<button onclick={apply}>See what to bring</button>
	</div>
</section>

<style>
	.scholar {
		display: grid;
		grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
		align-items: start;
		gap: 2.5rem clamp(2.5rem, 7vw, 8rem);
		padding: clamp(3.5rem, 7vw, 6rem) clamp(1.25rem, 4.5vw, 5rem);
		background: var(--pale);
	}
	h2 {
		max-width: 32rem;
		font-size: clamp(1.8rem, 3.2vw, 3.1rem);
		font-weight: 600;
		line-height: 1.05;
		letter-spacing: -0.025em;
	}
	.check > p {
		margin-top: 1rem;
	}
	.rules {
		margin-top: 1rem;
		border-top: 1px solid #8b95b5;
	}
	label {
		display: grid;
		grid-template-columns: auto minmax(0, 1fr);
		align-items: center;
		gap: 0.9rem;
		padding: 0.95rem 0;
		border-bottom: 1px solid #cdd6e6;
		line-height: 1.4;
		cursor: pointer;
	}
	label.on {
		font-weight: 600;
	}
	input {
		position: absolute;
		opacity: 0;
		pointer-events: none;
	}
	.box {
		display: grid;
		place-items: center;
		width: 1.6rem;
		height: 1.6rem;
		border: 2px solid var(--grey);
		border-radius: 0.3rem;
		background: #fff;
		transition:
			background 0.2s,
			border-color 0.2s;
	}
	.box svg {
		width: 1.2rem;
		fill: none;
		stroke: #fff;
		stroke-width: 3.5;
		stroke-dasharray: 24;
		stroke-dashoffset: 24;
		transition: stroke-dashoffset 0.3s;
	}
	.on .box {
		border-color: var(--blue);
		background: var(--blue);
	}
	.on .box svg {
		stroke-dashoffset: 0;
	}
	label:has(:focus-visible) .box {
		outline: 3px solid #181d39;
		outline-offset: 2px;
	}
	.grant {
		padding: clamp(1.5rem, 3vw, 2.5rem);
		border-radius: 0.5rem;
		background: #181d39;
		color: #fff;
	}
	/* One step up for each answer, with the cap on top */
	.steps {
		position: relative;
		display: grid;
		grid-template-columns: repeat(5, 1fr);
		align-items: end;
		gap: 0.3rem;
		height: 9.25rem;
		padding-left: 16.6%;
	}
	.steps span {
		height: calc((var(--i) + 1) * 1.25rem);
		background: #084c73;
		transition: background 0.35s;
	}
	.steps .up {
		background: var(--blue);
	}
	.ready .steps .up {
		background: #fccb04;
	}
	.cap {
		position: absolute;
		bottom: calc(var(--at) * 1.25rem);
		left: calc(var(--at) * 16.667%);
		width: 16.667%;
		padding: 0 0.3rem 0.2rem;
		transition:
			bottom 0.5s cubic-bezier(0.3, 1.7, 0.5, 1),
			left 0.45s cubic-bezier(0.2, 0.8, 0.25, 1);
	}
	.result {
		min-height: 3rem;
		margin-top: 1.1rem;
		line-height: 1.5;
	}
	.ready strong {
		color: #fccb04;
	}
	.amount {
		margin-top: 1rem;
		padding-top: 1rem;
		border-top: 1px solid #4a9cc6;
	}
	b {
		font-family: 'Saira', 'Inter', sans-serif;
		font-size: 1.75rem;
		font-weight: 600;
	}
	h3 {
		margin-top: 1rem;
		font-size: 1.0625rem;
		font-weight: 600;
	}
	ul {
		margin-top: 0.4rem;
		padding-left: 1.1rem;
		color: #d3e7f2;
		line-height: 1.6;
		list-style: square;
	}
	li::marker {
		color: #fccb04;
	}
	.grant button {
		margin-top: 1.4rem;
		padding: 0.8rem 1.2rem;
		border-radius: 0.4rem;
		background: #fff;
		color: #181d39;
		font-weight: 600;
		cursor: pointer;
		transition: background 0.25s;
	}
	.grant button:hover,
	.ready button {
		background: #fccb04;
	}
	.grant button:focus-visible {
		outline: 3px solid #fff;
		outline-offset: 3px;
	}
	@media (prefers-reduced-motion: reduce) {
		.cap,
		.steps span,
		.box,
		.box svg {
			transition: none;
		}
	}
	@media (max-width: 899px) {
		.scholar {
			grid-template-columns: minmax(0, 1fr);
		}
	}
</style>
