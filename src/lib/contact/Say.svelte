<script>
	import { enter, words } from '$lib/offices/planning/reveal.js';
	import { barangays, guide, needs } from './lines.js';

	/** The guidelines, beside the exact words to say on the call. Nothing typed here is saved or sent. */
	let { chosen } = $props();
	let barangay = $state('');
	let landmark = $state('');
	let people = $state('');
	const opening = $derived(needs.find(([id]) => id === chosen)[3] || 'I need help.');
</script>

<section class="say">
	<div>
		<h2 use:words>Emergency Guidelines</h2>
		<p>
			Ensure the fastest, most effective response from municipal services by following this
			communication protocol.
		</p>
		<ol use:enter={{ each: 'li', gap: 90 }}>
			{#each guide as [title, text] (title)}
				<li>
					<h3>{title}</h3>
					<p>{text}</p>
				</li>
			{/each}
		</ol>
	</div>

	<div class="card">
		<h3>What to say when they answer</h3>
		<div class="fields">
			<label
				>Barangay
				<select bind:value={barangay}
					><option value="">Choose</option>{#each barangays as name (name)}<option>{name}</option
						>{/each}</select
				></label
			>
			<label
				>People hurt
				<input type="number" min="0" max="999" inputmode="numeric" bind:value={people} /></label
			>
			<label class="wide"
				>Near what place?
				<input bind:value={landmark} maxlength="80" placeholder="the chapel" /></label
			>
		</div>
		<blockquote aria-live="polite">
			{opening} We are in
			<mark class:set={barangay}>{barangay ? `Barangay ${barangay}` : 'your barangay'}</mark>, near
			<mark class:set={landmark.trim()}>{landmark.trim() || 'a landmark'}</mark>.
			{#if people === 0}
				No one is hurt.
			{:else}
				<mark class:set={people}>{people || 'How many'}</mark>
				{people === 1 ? 'person is' : 'people are'} hurt.
			{/if}
			You can call me back on this number.
		</blockquote>
		<p class="quiet">This only helps you prepare. It does not send anything or call for you.</p>
	</div>
</section>

<style>
	.say {
		display: grid;
		grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
		align-items: center;
		gap: 3rem clamp(2rem, 6vw, 6rem);
		padding: clamp(2.75rem, 5vw, 4.5rem) clamp(1.25rem, 6vw, 7rem);
		background: #f3f5f9;
	}
	h2,
	h3 {
		font-family: 'Saira', 'Inter', sans-serif;
		font-weight: 600;
	}
	h2 {
		font-size: clamp(1.7rem, 2.8vw, 2.5rem);
		line-height: 1.05;
		letter-spacing: -0.025em;
	}
	h2 + p {
		max-width: 36rem;
		margin-top: 0.75rem;
		line-height: 1.6;
	}
	ol {
		margin-top: 1.25rem;
		counter-reset: step;
	}
	li {
		position: relative;
		padding: 0.9rem 0 0.9rem 3rem;
		border-top: 1px solid #c3cbde;
		counter-increment: step;
	}
	li::before {
		content: counter(step);
		position: absolute;
		top: 0.75rem;
		left: 0;
		color: #0674a8;
		font-family: 'Saira', 'Inter', sans-serif;
		font-size: 1.75rem;
		font-weight: 600;
		line-height: 1.1;
	}
	li h3 {
		font-size: 1.125rem;
	}
	li p {
		margin-top: 0.15rem;
		color: #434a6b;
		font-size: 0.9375rem;
		line-height: 1.55;
	}
	.card {
		padding: clamp(1.25rem, 2.5vw, 2rem);
		border-top: 4px solid #0674a8;
		background: #fff;
	}
	.card h3 {
		font-size: 1.375rem;
	}
	.fields {
		display: grid;
		grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr);
		gap: 0.75rem;
		margin-top: 1rem;
	}
	label {
		font-size: 0.9375rem;
	}
	.wide {
		grid-column: 1 / -1;
	}
	select,
	input {
		display: block;
		width: 100%;
		height: 2.75rem;
		margin-top: 0.25rem;
		padding: 0 0.75rem;
		border: 1px solid #98a2be;
		border-radius: 0.4rem;
		background-color: #fff;
		color: #181d39;
		font-size: 1rem;
	}
	:is(select, input):focus-visible {
		border-color: #0674a8;
		outline: 2px solid #0674a8;
	}
	blockquote {
		position: relative;
		margin-top: 1.5rem;
		padding: 1.1rem 1.25rem;
		border-radius: 0.9rem;
		background: #181d39;
		color: #fff;
		font-size: 1.125rem;
		line-height: 1.65;
		overflow-wrap: anywhere;
	}
	blockquote::before {
		content: '';
		position: absolute;
		top: -0.65rem;
		left: 1.75rem;
		border: solid transparent;
		border-width: 0 0.7rem 0.7rem;
		border-bottom-color: #181d39;
	}
	mark {
		background: none;
		color: #b9c4ea;
		text-decoration: underline dotted;
		text-underline-offset: 0.25em;
		transition: color 0.3s;
	}
	mark.set {
		color: #fccb04;
		font-weight: 600;
		text-decoration: none;
	}
	.quiet {
		margin-top: 0.75rem;
		color: #434a6b;
		font-size: 0.875rem;
	}
	@media (max-width: 899px) {
		.say {
			grid-template-columns: minmax(0, 1fr);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		mark {
			transition: none;
		}
	}
</style>
