<script>
	/** A chart of 32 teeth. Tap the ones that hurt and it adds up the fee. */
	const FEE = 50;
	const CERTIFICATE = 80;
	const teeth = [...'UL'].flatMap((row) =>
		Array.from({ length: 16 }, (_, i) => {
			const upper = row === 'U';
			// Two half rings with a gap at each side, the way a mouth opens
			const angle = ((upper ? 172 - i * (164 / 15) : 188 + i * (164 / 15)) * Math.PI) / 180;
			const back = Math.min(i, 15 - i);
			return {
				id: `${row}${i}`,
				name: `${upper ? 'Upper' : 'Lower'} tooth ${i + 1} from your right`,
				x: 50 + 43 * Math.cos(angle),
				y: 50 - 43.5 * Math.sin(angle),
				turn: 90 - (angle * 180) / Math.PI,
				size: back < 3 ? 1.12 : back < 5 ? 1 : 0.88
			};
		})
	);
	let picked = $state([]);
	let certificate = $state(false);
	const total = $derived(picked.length * FEE + (certificate ? CERTIFICATE : 0));

	function toggle(id) {
		picked = picked.includes(id) ? picked.filter((x) => x !== id) : [...picked, id];
	}
</script>

<div class="teeth">
	<div class="mouth" role="group" aria-label="Teeth to be pulled">
		{#each teeth as tooth, i (tooth.id)}
			<button
				aria-pressed={picked.includes(tooth.id)}
				aria-label={tooth.name}
				style:left="{tooth.x}%"
				style:top="{tooth.y}%"
				style:--turn="{tooth.turn}deg"
				style:--size={tooth.size}
				style:--i={i % 16}
				onclick={() => toggle(tooth.id)}><i></i></button
			>
		{/each}
		<p aria-live="polite">
			{#key total}<strong>₱{total}</strong>{/key}
			{picked.length
				? `${picked.length} ${picked.length === 1 ? 'tooth' : 'teeth'}`
				: 'Tap the teeth to be pulled'}
		</p>
	</div>
	<div class="ask">
		<h2>How much will it cost?</h2>
		<p>Pulling a tooth is ₱{FEE} each. You pay at the Treasurer's Office.</p>
		<label>
			<input type="checkbox" bind:checked={certificate} />
			<span aria-hidden="true"></span>
			Add a dental health certificate, ₱{CERTIFICATE}
		</label>
		<p class="small">The dentist decides which teeth to pull and how many in one visit.</p>
		{#if picked.length}<button class="clear" onclick={() => (picked = [])}>Clear the chart</button
			>{/if}
	</div>
</div>

<style>
	.teeth {
		display: grid;
		grid-template-columns: minmax(0, 24rem) minmax(0, 1fr);
		align-items: center;
		gap: 2.5rem;
	}
	.mouth {
		position: relative;
		width: 100%;
		max-width: 24rem;
		aspect-ratio: 1 / 1.08;
		margin-inline: auto;
	}
	.mouth button {
		position: absolute;
		display: grid;
		width: 9%;
		aspect-ratio: 1 / 1.2;
		cursor: pointer;
		transform: translate(-50%, -50%) rotate(var(--turn)) scale(var(--size));
		animation: grow 0.5s calc(0.25s + var(--i) * 35ms) cubic-bezier(0.3, 1.5, 0.5, 1) backwards;
	}
	@keyframes grow {
		from {
			opacity: 0;
			transform: translate(-50%, -50%) rotate(var(--turn)) scale(0.2);
		}
	}
	i {
		margin: 5%;
		border-radius: 45% 45% 32% 32% / 38% 38% 30% 30%;
		background: #fff;
		box-shadow: inset 0 -0.35rem 0 #cdd6e6;
		transition:
			transform 0.4s cubic-bezier(0.3, 1.7, 0.5, 1),
			background 0.25s,
			box-shadow 0.25s;
	}
	.mouth button:hover i {
		transform: translateY(-14%);
	}
	/* A picked tooth is lifted out of the row */
	.mouth [aria-pressed='true'] i,
	.mouth [aria-pressed='true']:hover i {
		background: #fccb04;
		box-shadow: inset 0 -0.35rem 0 #e0b200;
		transform: translateY(-26%) rotate(9deg);
	}
	button:focus-visible {
		outline: 3px solid #fff;
		outline-offset: 2px;
		border-radius: 0.3rem;
	}
	.mouth p {
		position: absolute;
		inset: 50% 22% auto;
		text-align: center;
		transform: translateY(-50%);
	}
	strong {
		display: block;
		color: #fff;
		font-family: 'Saira', 'Inter', sans-serif;
		font-size: clamp(2.75rem, 4.5vw, 4rem);
		font-weight: 600;
		line-height: 1.1;
		font-variant-numeric: tabular-nums;
		animation: pop 0.35s cubic-bezier(0.3, 1.7, 0.5, 1);
	}
	@keyframes pop {
		from {
			transform: scale(0.75);
		}
	}
	h2 {
		font-size: 1.375rem;
		font-weight: 600;
		line-height: 1.25;
	}
	p {
		color: #d3daf0;
		line-height: 1.5;
	}
	.ask p {
		margin-top: 0.5rem;
	}
	label {
		position: relative;
		display: flex;
		gap: 0.75rem;
		margin-top: 1.1rem;
		font-weight: 600;
		line-height: 1.45;
		cursor: pointer;
	}
	input {
		position: absolute;
		opacity: 0;
	}
	label span {
		flex: none;
		width: 1.5rem;
		height: 1.5rem;
		border: 2px solid #8f9ac9;
		border-radius: 0.3rem;
	}
	input:checked + span {
		border-color: #fccb04;
		background: #fccb04;
		clip-path: none;
		box-shadow: inset 0 0 0 0.25rem #181d39;
	}
	input:focus-visible + span {
		outline: 3px solid #fff;
		outline-offset: 2px;
	}
	.ask .small {
		margin-top: 1.1rem;
		font-size: 0.9375rem;
	}
	.clear {
		margin-top: 0.6rem;
		padding: 0.35rem 0;
		color: #fccb04;
		font-weight: 600;
		text-decoration: underline;
		text-underline-offset: 0.3em;
		cursor: pointer;
	}
	@media (prefers-reduced-motion: reduce) {
		.mouth button,
		strong {
			animation: none;
		}
		i {
			transition: none;
		}
	}
	@media (max-width: 1199px) and (min-width: 900px), (max-width: 599px) {
		.teeth {
			grid-template-columns: minmax(0, 1fr);
			gap: 1.5rem;
		}
	}
</style>
