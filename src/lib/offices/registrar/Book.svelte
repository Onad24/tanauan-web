<script>
	import { sayDate, today } from '../health/week.js';

	/**
	 * The registry book. Turn to an event, pick its date, and it stamps the page:
	 * still on time to register, or late.
	 */
	let { pick } = $props();

	const DAY = 86400000;
	// Days to register: Act 3753 for births and deaths, Family Code Article 23 for marriages
	const events = [
		{ id: 'birth', name: 'Birth', ask: 'When was the baby born?', days: 30 },
		{ id: 'marriage', name: 'Marriage', ask: 'When was the wedding?', days: 15 },
		{ id: 'death', name: 'Death', ask: 'When did the person die?', days: 30 }
	];
	const now = today();
	const iso = (time) => new Date(time).toISOString().slice(0, 10);

	let at = $state(0);
	let back = $state(false); // which way the page turns
	let turns = $state(0);
	let date = $state('');

	const event = $derived(events[at]);
	const passed = $derived(
		date && Date.parse(date) <= now ? Math.round((now - Date.parse(date)) / DAY) : null
	);
	const late = $derived(passed !== null && passed > event.days);
	const left = $derived(event.days - passed);

	function turn(to) {
		if (to === at) return;
		back = to < at;
		at = to;
		turns++;
	}
</script>

<div class="book">
	<div class="tabs" role="group" aria-label="Pages of the registry book">
		{#each events as item, i (item.id)}
			<button aria-pressed={at === i} onclick={() => turn(i)}>{item.name}</button>
		{/each}
	</div>
	<div class="spread">
		<div class="page left">
			{#key at}
				<svg viewBox="0 0 200 200" aria-hidden="true">
					{#if event.id === 'birth'}
						{#each [[62, 118, -14], [128, 84, 12]] as [x, y, tilt], k (k)}
							<g class="draw" style:--i={k} transform="translate({x} {y}) rotate({tilt})">
								<path
									fill="#7cc7ea"
									d="M-19-14c0-15 38-15 38 2 0 13-9 16-7 30 2 15-3 24-13 24s-14-9-13-22c1-13-5-19-5-34z"
								/>
								<circle cx="-16" cy="-35" r="8" fill="#7cc7ea" />
								<circle cx="-3" cy="-38" r="5.5" fill="#7cc7ea" />
								<circle cx="8" cy="-36" r="5" fill="#7cc7ea" />
								<circle cx="17" cy="-31" r="4.5" fill="#7cc7ea" />
								<circle cx="24" cy="-24" r="4" fill="#7cc7ea" />
							</g>
						{/each}
					{:else if event.id === 'marriage'}
						<g fill="none" stroke-width="13">
							<circle class="draw" style:--i="0" cx="78" cy="108" r="40" stroke="#fccb04" />
							<circle class="draw" style:--i="1" cx="124" cy="108" r="40" stroke="#e0b200" />
							<path stroke="#fccb04" d="M103 77a40 40 0 0 1 15 28" />
						</g>
						<path class="draw" style:--i="2" fill="#7cc7ea" d="m78 42 13 13-13 14-13-14z" />
					{:else}
						<path class="draw" style:--i="0" fill="#7cc7ea" d="M82 92h36v74H82z" />
						<path fill="#181d39" d="M66 164h68v9H66z" />
						<path stroke="#181d39" stroke-width="3" d="M100 92V78" />
						<path class="flame" fill="#fccb04" d="M100 32c17 21 17 46 0 48-17-2-17-27 0-48z" />
					{/if}
				</svg>
				<p class="limit">
					<b>{event.days} days</b>
					{event.id === 'marriage' ? 'to send the marriage papers' : `to register a ${event.id}`}
				</p>
			{/key}
		</div>
		<div class="page right">
			<label>
				{event.ask}
				<input type="date" max={iso(now)} bind:value={date} />
			</label>
			<div class="result" aria-live="polite">
				{#if passed === null}
					<p>Pick the date. The book tells you if you are still on time.</p>
				{:else}
					{#key `${date}${at}`}<strong class="stamp" class:late>{late ? 'Late' : 'On time'}</strong
						>{/key}
					<div
						class="count"
						style:--part="{Math.min(passed / event.days, 1) * 100}%"
						class:late
						aria-hidden="true"
					></div>
					<p>
						{#if late}
							The last day was {sayDate(Date.parse(date) + event.days * DAY)}. You can still
							register, with more papers and 10 days of posting.
						{:else}
							{left === 0
								? 'Today is the last day.'
								: `${left} ${left === 1 ? 'day' : 'days'} left.`}
							{event.id === 'marriage'
								? 'Whoever married you sends the papers. Ask them if it is done.'
								: `Register by ${sayDate(now + left * DAY)}.`}
						{/if}
					</p>
					<button class="go" onclick={() => pick(late ? 'late' : 'register', event.id)}>
						See what to bring
					</button>
				{/if}
			</div>
			<ul>
				{#if event.id === 'marriage'}
					<li><button onclick={() => pick('license')}>Get a marriage license</button></li>
				{/if}
				<li>
					<button onclick={() => pick('copy')}>Get a copy of a {event.id} certificate</button>
				</li>
				{#if event.id === 'birth'}
					<li><button onclick={() => pick('correct')}>Correct a mistake</button></li>
				{/if}
			</ul>
		</div>
		{#key turns}
			{#if turns}<div class="leaf" class:back aria-hidden="true"></div>{/if}
		{/key}
	</div>
</div>

<style>
	.book {
		perspective: 90rem;
	}
	.tabs {
		display: flex;
		gap: 0.4rem;
		padding-left: 1.5rem;
	}
	.tabs button {
		padding: 0.65rem 1.25rem 0.9rem;
		border-radius: 0.4rem 0.4rem 0 0;
		background: #1a73a3;
		font-weight: 600;
		cursor: pointer;
		transform: translateY(0.45rem);
		transition:
			transform 0.35s cubic-bezier(0.3, 1.5, 0.5, 1),
			background 0.25s;
	}
	.tabs button:hover {
		transform: translateY(0.1rem);
	}
	.tabs [aria-pressed='true'] {
		background: #fccb04;
		color: #181d39;
		transform: none;
	}
	.spread {
		position: relative;
		display: grid;
		grid-template-columns: minmax(0, 0.8fr) minmax(0, 1fr);
		border: 0.6rem solid #0674a8;
		border-radius: 0.5rem;
		background: #0674a8;
		color: #181d39;
		transform-style: preserve-3d;
	}
	.page {
		min-height: 25rem;
		padding: 1.75rem clamp(1.25rem, 2.4vw, 2.25rem);
		background-color: #fff;
	}
	/* Ruled like a ledger, shaded toward the fold */
	.left {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		background-image:
			linear-gradient(90deg, #fff0 82%, #181d3926),
			repeating-linear-gradient(#fff0 0 2.05rem, #dbe4f0 2.05rem 2.1rem);
	}
	.right {
		display: flex;
		flex-direction: column;
		background-image: linear-gradient(270deg, #fff0 90%, #181d3926);
	}
	svg {
		width: min(100%, 13rem);
	}
	.draw {
		animation: ink 0.6s calc(0.35s + var(--i) * 0.16s) backwards;
	}
	@keyframes ink {
		from {
			opacity: 0;
		}
	}
	.flame {
		transform-origin: 100px 80px;
		animation: flicker 1.5s infinite alternate ease-in-out;
	}
	@keyframes flicker {
		from {
			transform: scale(0.94, 1.03) rotate(-1.5deg);
		}
		to {
			transform: scale(1.04, 0.95) rotate(2deg);
		}
	}
	.limit {
		text-align: center;
		line-height: 1.35;
	}
	.limit b {
		display: block;
		font-family: 'Saira', 'Inter', sans-serif;
		font-size: 1.75rem;
		font-weight: 600;
	}
	label {
		display: grid;
		gap: 0.5rem;
		font-weight: 600;
	}
	input {
		width: 100%;
		padding: 0.65rem 0.85rem;
		border: 1px solid #9fb8ca;
		border-radius: 0.4rem;
		background: #fff;
	}
	.result {
		flex: 1;
		min-height: 15.5rem;
		padding-top: 1rem;
		line-height: 1.5;
	}
	.stamp {
		display: inline-block;
		margin: 0.1rem 0 0.7rem;
		padding: 0.1rem 0.9rem;
		border: 3px solid #0674a8;
		border-radius: 0.4rem;
		color: #0674a8;
		font-family: 'Saira', 'Inter', sans-serif;
		font-size: 1.75rem;
		font-weight: 700;
		transform: rotate(-4deg);
		animation: press 0.4s cubic-bezier(0.3, 1.4, 0.5, 1);
	}
	.stamp.late {
		border-color: #b3261e;
		color: #b3261e;
	}
	@keyframes press {
		from {
			opacity: 0;
			transform: rotate(-12deg) scale(2.1);
		}
	}
	.count {
		height: 0.4rem;
		margin-bottom: 0.7rem;
		background: linear-gradient(#0674a8 0 0) no-repeat 0 / var(--part) 100% #dbe4f0;
		transition: background-size 0.6s cubic-bezier(0.2, 0.8, 0.25, 1);
	}
	.count.late {
		background-image: linear-gradient(#b3261e 0 0);
	}
	.go {
		margin-top: 0.9rem;
		padding: 0.7rem 1.1rem;
		border-radius: 0.4rem;
		background: #181d39;
		color: #fff;
		font-weight: 600;
		cursor: pointer;
		transition: background 0.25s;
	}
	.go:hover {
		background: #0674a8;
	}
	ul {
		min-height: 5.9rem;
		margin-top: 1rem;
		border-top: 1px solid #b9c1d6;
	}
	li {
		border-bottom: 1px solid #dbe4f0;
	}
	li:last-child {
		border: 0;
	}
	li button {
		width: 100%;
		padding: 0.6rem 0;
		color: #0674a8;
		font-weight: 600;
		text-align: left;
		cursor: pointer;
		transition:
			padding 0.25s,
			color 0.25s;
	}
	li button:hover {
		padding-left: 0.5rem;
		color: #181d39;
	}
	button:focus-visible,
	input:focus-visible {
		outline: 3px solid #0674a8;
		outline-offset: 2px;
	}
	.tabs button:focus-visible {
		outline-color: #fff;
	}
	/* The page that turns over the fold */
	.leaf {
		position: absolute;
		inset: 0 0 0 44.44%;
		background: linear-gradient(90deg, #cdd6e6, #fff 22%);
		transform-origin: 0 50%;
		animation: turn 0.75s cubic-bezier(0.45, 0.1, 0.3, 1) forwards;
		pointer-events: none;
	}
	.leaf.back {
		animation-direction: reverse;
		animation-fill-mode: none;
		visibility: hidden;
	}
	@keyframes turn {
		from {
			transform: rotateY(0);
			visibility: visible;
		}
		99% {
			transform: rotateY(-179deg);
			visibility: visible;
		}
		to {
			transform: rotateY(-180deg);
			visibility: hidden;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.draw,
		.flame,
		.stamp {
			animation: none;
		}
		.leaf {
			display: none;
		}
		.tabs button,
		.count,
		.go,
		li button {
			transition: none;
		}
	}
	@media (max-width: 599px) {
		.tabs {
			gap: 0.3rem;
			padding-left: 0.5rem;
		}
		.tabs button {
			padding-inline: 0.95rem;
		}
		.spread {
			grid-template-columns: minmax(0, 1fr);
			border-width: 0.4rem;
		}
		.page {
			min-height: 0;
		}
		.left {
			flex-direction: row;
			justify-content: flex-start;
			gap: 1rem;
			padding-block: 0.75rem;
		}
		.limit {
			text-align: left;
		}
		svg {
			width: 6.5rem;
		}
		/* On a phone the page turns up, like a notepad */
		.leaf {
			inset: 0;
			background: linear-gradient(#cdd6e6, #fff 22%);
			transform-origin: 50% 0;
			animation-name: lift;
		}
		@keyframes lift {
			from {
				opacity: 1;
				transform: rotateX(0);
				visibility: visible;
			}
			to {
				opacity: 0;
				transform: rotateX(95deg);
				visibility: hidden;
			}
		}
	}
</style>
