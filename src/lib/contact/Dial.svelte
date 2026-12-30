<script>
	import { needs, teams } from './lines.js';

	/** Say what is happening and the right number is dialled on the phone */
	let { chosen, pick } = $props();
	const team = $derived(teams.find((t) => t.id === needs.find(([id]) => id === chosen)[2]));
	const [first, second] = $derived(team.numbers);
</script>

<section class="dial">
	<div class="words">
		<h1>Emergency & Public Hotlines</h1>
		<p>
			Immediate lines of communication connecting you directly to local emergency responders,
			administrative offices, and municipal support teams.
		</p>
		<h2 id="what">What is happening?</h2>
		<div class="needs" role="group" aria-labelledby="what">
			{#each needs as [id, text] (id)}
				<button type="button" aria-pressed={chosen === id} onclick={() => pick(id)}>{text}</button>
			{/each}
		</div>
	</div>

	<div class="phone">
		<div class="screen" aria-live="polite">
			{#key team.id}
				<svg class="badge" viewBox="0 0 120 120" aria-hidden="true">
					<circle cx="60" cy="60" r="34" /><circle cx="60" cy="60" r="34" />
					<circle class="mid" cx="60" cy="60" r="34" />
					{#if team.id === 'fire'}
						<path
							d="M60 38c3 9 14 13 14 26a14 14 0 01-28 0c0-6 3-9 5-13 2 3 3 5 5 6 1-7 0-13 4-19z"
						/>
					{:else if team.id === 'police'}
						<path d="M60 40l17 6v13c0 11-7 18-17 22-10-4-17-11-17-22V46z" />
					{:else if team.id === 'hall'}
						<path
							d="M60 39l20 11v4H40v-4zM44 57h6v16h-6zM57 57h6v16h-6zM70 57h6v16h-6zM40 75h40v5H40z"
						/>
					{:else}
						<path d="M54 41h12v13h13v12H66v13H54V66H41V54h13z" />
					{/if}
				</svg>
				<p class="who">{team.name}</p>
				<p class="number">
					<span class="sr-only">{first.text}</span>
					{#each first.text.split('') as digit, i (i)}<span
							class="digit"
							aria-hidden="true"
							style:--i={i}>{digit === ' ' ? '\u00a0' : digit}</span
						>{/each}
				</p>
				<p class="reply">Response: {team.reply}</p>
			{/key}
		</div>
		<a class="call" href="tel:{first.tel}">Call now</a>
		<a class="other" href="tel:{second.tel}">No answer? Call {second.text}</a>
	</div>
</section>

<style>
	.dial {
		display: grid;
		grid-template-columns: minmax(0, 1.25fr) minmax(0, 23rem);
		align-items: center;
		justify-content: space-between;
		gap: 2.5rem clamp(2rem, 7vw, 8rem);
		padding: 7rem clamp(1.25rem, 6vw, 7rem) clamp(2.5rem, 5vw, 4rem);
		background: #181d39;
		color: #fff;
	}
	h1,
	h2,
	.who,
	.number {
		font-family: 'Saira', 'Inter', sans-serif;
	}
	h1 {
		font-size: clamp(2.1rem, 3.8vw, 3.7rem);
		font-weight: 600;
		line-height: 1.02;
		letter-spacing: -0.025em;
		text-wrap: balance;
	}
	.words > p {
		max-width: 36rem;
		margin-top: 1rem;
		color: #d3daf0;
		line-height: 1.6;
	}
	h2 {
		margin-top: 1.75rem;
		font-size: 1.375rem;
		font-weight: 600;
	}
	.needs {
		display: flex;
		flex-wrap: wrap;
		gap: 0.6rem;
		margin-top: 0.8rem;
	}
	.needs button {
		min-height: 2.9rem;
		padding: 0.6rem 1rem;
		border: 1.5px solid #7f8cc4;
		border-radius: 0.4rem;
		font-weight: 600;
		text-align: left;
		transition:
			background 0.25s,
			color 0.25s;
	}
	.needs button:hover {
		background: #2c3668;
	}
	.needs button[aria-pressed='true'] {
		border-color: #fff;
		background: #fff;
		color: #181d39;
	}
	.phone {
		padding: 0.6rem 0.6rem 1.1rem;
		border: 3px solid #4a5590;
		border-radius: 1.9rem;
		background: #0e1226;
		text-align: center;
	}
	.screen {
		overflow: hidden;
		padding: 1rem 0.75rem 1.4rem;
		border-radius: 1.3rem;
		background: #27305f;
	}
	.badge {
		width: 8.5rem;
		margin: 0 auto;
	}
	.badge circle {
		fill: none;
		stroke: #8fa0e0;
		stroke-width: 2;
		transform-origin: center;
		animation: ring 2.4s ease-out 3;
		opacity: 0;
	}
	.badge circle:nth-child(2) {
		animation-delay: 0.7s;
	}
	.badge .mid {
		fill: #fff;
		stroke: none;
		animation: none;
		opacity: 1;
	}
	.badge path {
		fill: #0674a8;
		animation: up 0.5s cubic-bezier(0.2, 0.8, 0.25, 1);
	}
	@keyframes ring {
		from {
			opacity: 0.9;
			transform: scale(1);
		}
		to {
			opacity: 0;
			transform: scale(1.7);
		}
	}
	.who {
		margin-top: 0.2rem;
		font-size: 1.125rem;
		font-weight: 600;
		animation: up 0.5s cubic-bezier(0.2, 0.8, 0.25, 1);
	}
	.number {
		margin-top: 0.3rem;
		font-size: clamp(1.8rem, 2.5vw, 2.2rem);
		font-weight: 600;
		letter-spacing: -0.01em;
		line-height: 1.2;
		white-space: nowrap;
	}
	.digit {
		display: inline-block;
		animation: up 0.35s cubic-bezier(0.2, 0.8, 0.25, 1) calc(0.12s + var(--i) * 35ms) backwards;
	}
	@keyframes up {
		from {
			opacity: 0;
			transform: translateY(0.8rem);
		}
	}
	.reply {
		margin-top: 0.3rem;
		color: #d3daf0;
	}
	.call,
	.other {
		display: block;
		margin: 0.9rem 0.5rem 0;
		font-weight: 600;
	}
	.call {
		padding: 1rem;
		border-radius: 0.6rem;
		background: linear-gradient(#fff 0 0) no-repeat 0 0 / 0 100% #fccb04;
		color: #181d39;
		font-size: 1.125rem;
		transition: background-size 0.35s cubic-bezier(0.2, 0.8, 0.25, 1);
	}
	.call:hover {
		background-size: 100% 100%;
	}
	.other {
		text-decoration: underline;
		text-decoration-color: #8f9ac9;
		text-underline-offset: 0.3em;
	}
	@media (max-width: 899px) {
		.dial {
			grid-template-columns: minmax(0, 1fr);
			padding-top: 6rem;
		}
		.phone {
			width: 100%;
			max-width: 25rem;
			margin: 0 auto;
		}
	}
	@media (max-width: 599px) {
		.dial {
			gap: 1.5rem;
		}
		.words > p {
			display: none;
		}
		h2 {
			margin-top: 1rem;
		}
		.needs {
			gap: 0.5rem;
		}
		.needs button {
			padding: 0.5rem 0.75rem;
			font-size: 0.9375rem;
		}
		.badge {
			width: 6rem;
		}
		.screen {
			padding: 0.5rem 0.75rem 1rem;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.badge circle,
		.badge path,
		.who,
		.digit {
			animation: none;
		}
		.needs button,
		.call {
			transition: none;
		}
	}
</style>
