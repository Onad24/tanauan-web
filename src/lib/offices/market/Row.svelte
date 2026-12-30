<script>
	import { onMount } from 'svelte';

	/** A row of market stalls. Tap a problem to see it on the row and what the office does. */
	let { hours = '' } = $props();
	const troubles = [
		{
			id: 'path',
			name: 'Blocked passage',
			text: 'The office watches for blocked passageways and works with the proper authorities to clear them.'
		},
		{
			id: 'trash',
			name: 'Garbage or bad smell',
			text: 'The office keeps the market clean and its waste managed, together with the other municipal offices.'
		},
		{
			id: 'water',
			name: 'Drain, water or restroom',
			text: 'The office checks the drainage, water supply and comfort rooms, and recommends the repairs.'
		},
		{
			id: 'light',
			name: 'Lights or wiring',
			text: 'The office checks the electrical facilities, and coordinates with Engineering and the fire station on safety.'
		},
		{
			id: 'claim',
			name: 'Someone using a stall without permission',
			text: 'The office keeps the record of who may use each stall, and coordinates with the authorities on illegal use.'
		},
		{
			id: 'concern',
			name: 'Another concern',
			text: 'Vendors and shoppers can bring any complaint or request about the market to the office.'
		}
	];
	let picked = $state('path');
	const trouble = $derived(troubles.find((t) => t.id === picked));

	// Reads hours such as "Monday – Saturday | 6:00 AM – 6:00 PM"
	const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
	const minutes = (text) => {
		const [, h, m, half] = text.match(/(\d+):(\d+)\s*([AP])M/i);
		return (h % 12) * 60 + +m + (/p/i.test(half) ? 720 : 0);
	};
	let status = $state(null);
	onMount(() => {
		const read = hours.match(
			/(\w+day)\s*[–-]\s*(\w+day)[\s|,]*(\d+:\d+\s*[AP]M)\s*[–-]\s*(\d+:\d+\s*[AP]M)/i
		);
		if (!read) return;
		const [first, last] = [DAYS.indexOf(read[1]), DAYS.indexOf(read[2])];
		if (first < 0 || last < first) return;
		const now = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Manila' }));
		const [day, time] = [now.getDay(), now.getHours() * 60 + now.getMinutes()];
		const works = (d) => d >= first && d <= last;
		const open = works(day) && time >= minutes(read[3]) && time < minutes(read[4]);
		if (open) status = { open, text: `The market office is open now, until ${read[4]}.` };
		else {
			const later = works(day) && time < minutes(read[3]);
			let next = (day + 1) % 7;
			while (!works(next)) next = (next + 1) % 7;
			const when = later ? 'today' : next === (day + 1) % 7 ? 'tomorrow' : `on ${DAYS[next]}`;
			status = { open, text: `The market office is closed now. It opens ${when} at ${read[3]}.` };
		}
	});
	const stalls = [
		[24, '#0674a8'],
		[212, '#fccb04'],
		[400, '#0674a8']
	];
</script>

<div>
	<p class="now" class:open={status?.open}>{status?.text ?? 'The public market of Tanauan'}</p>
	<svg viewBox="0 0 600 300" class={picked} aria-hidden="true">
		<path fill="#084c73" d="M0 18h600v252H0z" />
		<path fill="#2a83b1" d="M0 18h600v12H0zM0 270h600v30H0z" />
		<!-- Hanging lamps -->
		{#each [106, 294, 482] as x, i (x)}
			<g class="lamp" class:dark={i === 1}>
				<path fill="#dbe4f0" class="beam" d="M{x - 12} 62h24l56 60h-136z" />
				<path stroke="#9fb8ca" stroke-width="3" d="M{x} 30v20" />
				<path fill="#dbe4f0" d="M{x - 15} 62a15 14 0 0 1 30 0z" />
			</g>
		{/each}
		{#each stalls as [x, color], i (x)}
			<g class="stall" class:mine={i === 1} style:--i={i}>
				<path fill="#181d39" d="M{x + 8} 118h160v152H{x + 8}z" />
				<g class="seller">
					<circle cx={x + 88} cy="152" r="15" fill="#b9c6dc" />
					<path fill="#b9c6dc" d="M{x + 60} 208v-16a28 24 0 0 1 56 0v16z" />
				</g>
				{#each [0, 1, 2, 3, 4, 5, 6, 7] as s (s)}
					<path fill={s % 2 ? '#fff' : color} d="M{x + s * 22} 96h22v26a11 10 0 0 1-22 0z" />
				{/each}
				<path fill="#fff" d="M{x + 2} 206h172v64H{x + 2}z" />
				<path fill="#cdd6e6" d="M{x + 2} 206h172v9H{x + 2}z" />
				<g class="goods">
					{#each [0, 1, 2] as b (b)}
						<path fill="#7cc7ea" d="M{x + 12 + b * 54} 192h46l-5 16h-36z" />
						{#each [0, 1, 2] as f (f)}
							<circle
								cx={x + 23 + b * 54 + f * 12}
								cy={f === 1 ? 183 : 188}
								r="8"
								fill={['#fccb04', '#3f7d3a', '#c8442f'][(b + i) % 3]}
							/>
						{/each}
					{/each}
				</g>
				<circle cx={x + 88} cy="240" r="14" fill="#eef2f8" />
			</g>
		{/each}

		<g class="trouble path">
			<path fill="#b9c6dc" d="M196 226h58v48h-58zM258 240h44v34h-44zM206 186h42v40h-42z" />
			<path
				fill="none"
				stroke="#6db4d6"
				stroke-width="4"
				d="M196 250h58M225 226v48M258 257h44M206 206h42"
			/>
		</g>
		<g class="trouble trash">
			<path
				fill="#4a5170"
				d="M360 276c-6-30 10-38 16-52l-6-10h22l-6 10c10 14 22 22 14 52zM396 276c-4-22 6-30 11-40l-4-8h18l-4 8c8 10 16 18 10 40z"
			/>
			<path
				class="smell"
				d="M372 200c-8-8 8-12 0-22M392 196c-8-8 8-12 0-22M414 214c-8-8 8-12 0-22"
			/>
		</g>
		<g class="trouble water">
			<ellipse cx="300" cy="282" rx="112" ry="12" fill="#7cc7ea" />
			<path class="drop" d="M150 30c0 12-9 14-9 22a9 9 0 0 0 18 0c0-8-9-10-9-22z" />
			<path class="drop b" d="M390 30c0 12-9 14-9 22a9 9 0 0 0 18 0c0-8-9-10-9-22z" />
		</g>
		<g class="trouble stall-tag">
			<path fill="#fccb04" stroke="#181d39" stroke-width="4" d="M250 140h88v66h-88z" />
			<circle cx="294" cy="166" r="11" />
			<path d="M274 198a20 16 0 0 1 40 0zM322 150h6v22h-6zM322 178h6v6h-6z" />
		</g>
		<g class="trouble concern">
			<path fill="#fff" d="M196 128h196v58H308l-14 18-14-18h-84z" />
			<path stroke="#7cc7ea" stroke-width="6" d="M216 148h156M216 166h96" />
		</g>
	</svg>
	<h2>Something wrong at the market?</h2>
	<div class="troubles" role="group" aria-label="What is the problem?">
		{#each troubles as { id, name } (id)}
			<button aria-pressed={picked === id} onclick={() => (picked = id)}>{name}</button>
		{/each}
	</div>
	<p class="answer" aria-live="polite">
		{trouble.text} <a href="#visit">Tell the market office</a>
	</p>
</div>

<style>
	.now {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		margin-bottom: 0.9rem;
		font-weight: 600;
	}
	.now::before {
		flex: none;
		width: 0.7rem;
		height: 0.7rem;
		border-radius: 50%;
		background: #9fb8ca;
		content: '';
	}
	.open::before {
		background: #6fd08c;
	}
	svg {
		display: block;
		width: 100%;
	}
	g {
		transform-box: fill-box;
		transform-origin: 50% 100%;
		transition:
			opacity 0.35s,
			transform 0.7s cubic-bezier(0.3, 1.4, 0.5, 1);
	}
	.stall {
		animation: set 0.7s calc(var(--i) * 130ms) cubic-bezier(0.2, 0.8, 0.25, 1) backwards;
	}
	@keyframes set {
		from {
			opacity: 0;
			transform: translateY(2rem);
		}
	}
	.beam {
		opacity: 0.12;
		transition: opacity 0.2s;
	}
	/* One lamp flickers, then stays off */
	.light .dark .beam {
		opacity: 0;
		animation: flicker 1s steps(1);
	}
	@keyframes flicker {
		0%,
		30%,
		60% {
			opacity: 0.3;
		}
		15%,
		45%,
		75% {
			opacity: 0;
		}
	}
	.light .mine {
		opacity: 0.35;
	}
	.trouble {
		opacity: 0;
		transform: translateY(1.5rem) scale(0.85);
	}
	.path .path,
	.trash .trash,
	.water .water,
	.claim .stall-tag,
	.concern .concern {
		opacity: 1;
		transform: none;
	}
	.claim .mine .seller {
		opacity: 0;
	}
	.smell {
		fill: none;
		stroke: #b9c6dc;
		stroke-width: 4;
		stroke-linecap: round;
	}
	.drop {
		fill: #6cb6dc;
	}
	.water .drop {
		animation: fall 1.5s cubic-bezier(0.6, 0, 1, 0.6) 3 backwards;
	}
	.water .b {
		animation-delay: 0.6s;
	}
	@keyframes fall {
		to {
			opacity: 0;
			transform: translateY(210px);
		}
	}
	h2 {
		margin-top: 1.2rem;
		font-size: 1.1875rem;
		font-weight: 600;
	}
	.troubles {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		margin-top: 0.7rem;
	}
	button {
		padding: 0.5rem 0.85rem;
		border: 1px solid #9ccbe3;
		border-radius: 0.3rem;
		color: #fff;
		font-weight: 600;
		text-align: left;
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
	a:focus-visible {
		outline: 3px solid #fff;
		outline-offset: 3px;
	}
	.answer {
		min-height: 4.7rem;
		margin-top: 0.9rem;
		line-height: 1.55;
	}
	a {
		font-weight: 600;
		text-decoration: underline;
		text-underline-offset: 0.2em;
	}
	@media (prefers-reduced-motion: reduce) {
		svg *,
		button {
			animation: none !important;
			transition: none !important;
		}
	}
</style>
