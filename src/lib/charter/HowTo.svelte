<script>
	const steps = [
		['Pick a service', 'Search, or choose from the list.'],
		['Tick your papers', 'See each one and where to get it.'],
		['Follow the stops', 'The time and fee are on the slip.'],
		['Stamp as you go', 'Your progress stays on this device only.']
	];
</script>

<div class="how">
	<h2>Your slip prints here</h2>
	<ol>
		{#each steps as [name, text], i (name)}
			<li style:--i={i}>
				<span class="stop" aria-hidden="true"
					><b>{i + 1}</b><svg viewBox="0 0 24 24"><path d="M6 12.5l4 4 8-9" /></svg></span
				>
				<strong>{name}</strong>
				<span>{text}</span>
			</li>
		{/each}
	</ol>
</div>

<style>
	.how {
		padding: 1.5rem 1.6rem 2rem;
		background: #fff;
	}
	h2 {
		font:
			600 1.4rem/1.15 'Saira',
			sans-serif;
	}
	ol {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		margin-top: 1.4rem;
	}
	li {
		position: relative;
		display: grid;
		align-content: start;
		gap: 0.15rem;
		padding-right: 1rem;
		font-size: 0.875rem;
		line-height: 1.4;
	}
	strong {
		margin-top: 0.7rem;
		font-size: 0.938rem;
		font-weight: 600;
	}
	/* The line draws itself from stop to stop, and each stop gets its stamp */
	li:not(:last-child)::before,
	li:not(:last-child)::after {
		position: absolute;
		top: 1.35rem;
		right: 0.5rem;
		left: 3.3rem;
		border-top: 2px dashed #b4bed6;
		content: '';
	}
	li:not(:last-child)::after {
		border-top: 2px solid #0674a8;
		animation: line 9s calc(var(--i) * 1.3s + 0.5s) infinite both;
		transform-origin: 0 0;
	}
	.stop {
		position: relative;
		display: grid;
		width: 2.8rem;
		height: 2.8rem;
		place-items: center;
		border-radius: 50%;
		background: #e6eaf1;
		font:
			600 1.05rem 'Saira',
			sans-serif;
	}
	svg {
		position: absolute;
		inset: 0;
		padding: 0.55rem;
		border: 2.5px solid #0674a8;
		border-radius: 50%;
		background: #fff;
		fill: none;
		stroke: #0674a8;
		stroke-linecap: round;
		stroke-linejoin: round;
		stroke-width: 3;
		animation: stamp 9s calc(var(--i) * 1.3s) infinite both;
	}
	@keyframes stamp {
		0%,
		2% {
			opacity: 0;
			transform: rotate(-26deg) scale(2.1);
		}
		5% {
			opacity: 1;
			transform: rotate(-10deg) scale(0.92);
		}
		7%,
		50% {
			opacity: 1;
			transform: rotate(-10deg) scale(1);
		}
		55%,
		100% {
			opacity: 0;
			transform: rotate(-10deg) scale(1);
		}
	}
	@keyframes line {
		0% {
			transform: scaleX(0);
		}
		9%,
		48% {
			opacity: 1;
			transform: scaleX(1);
		}
		53%,
		100% {
			opacity: 0;
			transform: scaleX(1);
		}
	}
	@media (max-width: 1279px) {
		ol {
			grid-template-columns: 1fr 1fr;
			gap: 1.4rem 0;
		}
		li:nth-child(2)::before,
		li:nth-child(2)::after {
			display: none;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		svg {
			display: none;
		}
		li:not(:last-child)::after {
			display: none;
		}
	}
</style>
