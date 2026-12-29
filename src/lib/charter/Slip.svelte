<script>
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import { officeOf, pageOf } from './finder.js';
	import { time as ms } from './motion.js';
	import { printSlip } from './print.js';
	import { clear, openSlips, slipFor, stamp, tick } from './progress.svelte.js';

	let { service } = $props();

	const office = $derived(officeOf(service));
	const slip = $derived(slipFor(service.id));
	const stops = $derived(service.steps.length);
	const done = $derived(slip.stamps.length >= stops);
	const next = $derived(done ? -1 : slip.stamps.length);
	const marks = $derived(slip.papers.length + Math.min(slip.stamps.length, stops));
	const away = $derived(!decodeURIComponent(page.url.pathname).endsWith(`/${service.office}`));
	const longer = (full, short) => full && full.length > short.length + 8;

	let sheet;
	let copied = $state(false);
	let cheer = $state(false);

	function press(stop) {
		const before = done;
		stamp(service.id, stop);
		cheer = !before && slipFor(service.id).stamps.length >= stops;
		if (ms(1) && slip.stamps[stop])
			sheet.animate(
				[
					{ transform: 'none' },
					{ transform: 'translateY(3px) rotate(0.15deg)' },
					{ transform: 'none' }
				],
				{ duration: 180, delay: 130 }
			);
	}
	async function copy() {
		const link = new URL('/citizens-charter', location.origin);
		link.searchParams.set('service', service.id);
		try {
			await navigator.clipboard.writeText(link.href);
			copied = true;
			setTimeout(() => (copied = false), 2500);
		} catch {
			prompt('Copy this link', link.href);
		}
	}
	onMount(openSlips);
</script>

<div class="slip" bind:this={sheet}>
	<div class="progress" aria-hidden="true">
		<i style:transform="scaleX({marks / (service.papers.length + stops)})"></i>
	</div>
	<header>
		<div>
			<p class="office">{office.name}</p>
			<h2>{service.name}</h2>
		</div>
		<dl>
			<div>
				<dt>Time</dt>
				<dd>{service.time}</dd>
			</div>
			<div>
				<dt>Fee</dt>
				<dd>{service.fee}</dd>
			</div>
		</dl>
		{#if done}
			<span class="finished" aria-hidden="true">
				All done
				{#if cheer}
					{#each { length: 18 } as _, i (i)}<i
							style:--a="{i * 20}deg"
							style:--d="{3.5 + (i % 3) * 1.4}rem"
						></i>{/each}
				{/if}
			</span>
		{/if}
	</header>
	{#if service.about}<p class="about">{service.about}</p>{/if}
	{#if longer(service.fullTime, service.time)}<p class="exact">
			<b>Time</b>
			{service.fullTime}
		</p>{/if}
	{#if longer(service.fullFee, service.fee)}<p class="exact"><b>Fee</b> {service.fullFee}</p>{/if}

	<div class="columns" class:one={!service.papers.length}>
		{#if service.papers.length}
			<section>
				<h3>
					What to bring
					<span aria-live="polite">{slip.papers.length} of {service.papers.length} ready</span>
				</h3>
				<ul>
					{#each service.papers as paper, i (i)}
						<li>
							<label>
								<input
									type="checkbox"
									checked={slip.papers.includes(i)}
									onchange={() => tick(service.id, i)}
								/>
								<span class="box" aria-hidden="true"
									><svg viewBox="0 0 24 24"><path d="M5 12.5l4.6 4.6L19 7.5" /></svg></span
								>
								<span class="what">
									{paper.text}
									{#if paper.from}<small>{paper.from}</small>{/if}
								</span>
							</label>
						</li>
					{/each}
				</ul>
			</section>
		{/if}

		<section>
			<h3>
				Your route
				<span aria-live="polite"
					>{done ? 'All stops done' : `${slip.stamps.length} of ${stops} stops done`}</span
				>
			</h3>
			<ol>
				{#each service.steps as step, i (i)}
					{@const date = slip.stamps[i]}
					<li class:stamped={date} class:next={i === next}>
						<button aria-pressed={Boolean(date)} onclick={() => press(i)}>
							<span class="ring" aria-hidden="true">
								{#if date}<span class="ink"><b>Done</b>{date}</span>{:else}{i + 1}{/if}
							</span>
							<span class="stop">
								<strong>{step.you}</strong>
								{#if step.at}<span class="at">At the {step.at}</span>{/if}
								{#if step.office}<span>The office: {step.office}</span>{/if}
								{#if step.time || step.fee}
									<span class="cost">{[step.time, step.fee].filter(Boolean).join(', ')}</span>
								{/if}
								{#if step.by}<span>Ask for {step.by}</span>{/if}
								{#if i === next}<span class="hint">Tap when done</span>{/if}
							</span>
						</button>
					</li>
				{/each}
			</ol>
		</section>
	</div>

	<footer>
		<p><b>Go to</b> {office.place}</p>
		{#if service.who}<p><b>Who can apply</b> {service.who}</p>{/if}
		{#if service.by}<p><b>In charge</b> {service.by}</p>{/if}
		<p><b>In the charter</b> {service.title}{service.kind ? `. ${service.kind}` : ''}</p>
		{#if service.note}<p><b>Note</b> {service.note}</p>{/if}
		<div class="actions">
			<button class="print" onclick={() => printSlip(service, office, slip)}>Print my slip</button>
			<button onclick={copy}>{copied ? 'Link copied' : 'Copy the link'}</button>
			{#if marks}<button onclick={() => clear(service.id)}>Start over</button>{/if}
			{#if away}<a href={pageOf(service)}>Open the office's charter</a>{/if}
		</div>
	</footer>
</div>

<style>
	.slip {
		--edge: 0.45rem;
		position: relative;
		container-type: inline-size;
		padding: 1.35rem 1.6rem 1.9rem;
		background: #fff;
		color: #181d39;
		font-size: 0.875rem;
		line-height: 1.45;
		/* The torn edge of a paper slip */
		mask:
			linear-gradient(#000 0 0) top / 100% calc(100% - var(--edge) + 1px) no-repeat,
			conic-gradient(from -45deg at 50% 100%, #000 90deg, #0000 0) bottom / calc(var(--edge) * 2)
				var(--edge) repeat-x;
	}
	.progress {
		position: absolute;
		top: 0;
		right: 0;
		left: 0;
		height: 0.25rem;
		background: #e0e5ef;
	}
	.progress i {
		display: block;
		height: 100%;
		background: #fccb04;
		transform-origin: 0 0;
		transition: transform 0.5s cubic-bezier(0.3, 1.2, 0.4, 1);
	}
	:is(h2, h3, dd) {
		font-family: 'Saira', 'Inter', sans-serif;
		font-weight: 600;
	}
	header {
		position: relative;
		display: flex;
		flex-wrap: wrap;
		align-items: flex-end;
		justify-content: space-between;
		gap: 0.75rem 2rem;
	}
	header > div {
		flex: 1 1 15rem;
	}
	.office {
		color: #075f8a;
		font-weight: 600;
	}
	h2 {
		font-size: 1.5rem;
		line-height: 1.12;
		letter-spacing: -0.01em;
	}
	dl {
		display: flex;
		gap: 1.5rem;
	}
	dl div {
		max-width: 11rem;
		padding-left: 0.75rem;
		border-left: 3px solid #fccb04;
	}
	dt {
		color: #4c5677;
		font-size: 0.813rem;
	}
	dd {
		font-size: 1.0625rem;
		line-height: 1.2;
	}
	.about {
		max-width: 80ch;
		margin-top: 0.7rem;
	}
	.exact {
		max-width: 80ch;
		margin-top: 0.25rem;
		color: #4c5677;
	}
	b {
		margin-right: 0.3rem;
		color: #181d39;
		font-weight: 600;
	}

	.columns {
		display: grid;
		gap: 1.25rem 2rem;
		margin-top: 1rem;
	}
	@container (min-width: 32rem) {
		.columns:not(.one) {
			grid-template-columns: 1fr 1.15fr;
		}
	}
	h3 {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 1rem;
		padding-bottom: 0.4rem;
		border-bottom: 1px solid #c5cde0;
		font-size: 1.0625rem;
	}
	h3 span {
		font:
			400 0.813rem 'Inter',
			sans-serif;
	}
	label {
		display: grid;
		grid-template-columns: auto 1fr;
		gap: 0.65rem;
		padding: 0.4rem 0.4rem;
		margin-inline: -0.4rem;
		border-radius: 0.3rem;
		cursor: pointer;
		transition: background 0.2s;
	}
	label:hover {
		background: #eef1f7;
	}
	ul {
		padding-top: 0.25rem;
	}
	input {
		position: absolute;
		opacity: 0;
	}
	.box {
		display: grid;
		width: 1.2rem;
		height: 1.2rem;
		place-items: center;
		border: 1.5px solid #181d39;
		border-radius: 0.25rem;
		transition:
			background 0.2s,
			transform 0.35s cubic-bezier(0.3, 2, 0.5, 1);
	}
	.box svg {
		width: 1rem;
		fill: none;
		stroke: #181d39;
		stroke-dasharray: 24;
		stroke-dashoffset: 24;
		stroke-linecap: round;
		stroke-linejoin: round;
		stroke-width: 3.5;
		transition: stroke-dashoffset 0.25s;
	}
	input:checked + .box {
		background: #fccb04;
		transform: rotate(-6deg) scale(1.08);
	}
	input:checked + .box path {
		stroke-dashoffset: 0;
	}
	input:focus-visible + .box {
		outline: 3px solid #0674a8;
		outline-offset: 2px;
	}
	.what {
		transition: color 0.25s;
	}
	input:checked ~ .what,
	small {
		color: #56607f;
	}
	small {
		display: block;
		font-size: 0.813rem;
	}

	ol {
		padding-top: 0.35rem;
	}
	ol li {
		position: relative;
	}
	/* The path between two stops fills in as they are stamped */
	ol li:not(:last-child)::before,
	ol li:not(:last-child)::after {
		position: absolute;
		top: 2.95rem;
		bottom: -0.3rem;
		left: 1.6rem;
		border-left: 2px dashed #b4bed6;
		content: '';
	}
	ol li:not(:last-child)::after {
		border-left: 2px solid #0674a8;
		transform: scaleY(0);
		transform-origin: 0 0;
		transition: transform 0.4s 0.15s ease-out;
	}
	ol li.stamped:not(:last-child)::after {
		transform: none;
	}
	ol button {
		display: grid;
		width: calc(100% + 0.8rem);
		grid-template-columns: 2.6rem 1fr;
		align-items: start;
		gap: 0.75rem;
		padding: 0.35rem 0.4rem;
		margin-inline: -0.4rem;
		border-radius: 0.3rem;
		text-align: left;
		transition: background 0.2s;
	}
	ol li {
		padding-left: 0;
	}
	ol button:hover {
		background: #eef1f7;
	}
	.ring {
		position: relative;
		z-index: 1;
		display: grid;
		width: 2.6rem;
		height: 2.6rem;
		place-items: center;
		border: 2px dashed #9aa5c4;
		border-radius: 50%;
		background: #fff;
		color: #4c5677;
		font:
			600 1.05rem 'Saira',
			sans-serif;
		transition: transform 0.3s cubic-bezier(0.3, 1.8, 0.5, 1);
	}
	ol button:hover .ring {
		transform: scale(1.07);
	}
	.next .ring {
		border: 2px solid #181d39;
		background: #fccb04;
		color: #181d39;
	}
	/* A soft ring calls to the next stop */
	.next .ring::after {
		position: absolute;
		inset: -2px;
		border: 2px solid #e0ae00;
		border-radius: 50%;
		content: '';
		animation: call 2.2s infinite ease-out;
	}
	@keyframes call {
		70%,
		100% {
			opacity: 0;
			transform: scale(1.55);
		}
	}
	.stamped .ring {
		border-color: transparent;
	}
	.ink {
		--tilt: -11deg;
		position: relative;
		display: grid;
		width: 2.7rem;
		height: 2.7rem;
		align-content: center;
		justify-items: center;
		border: 2px solid #0674a8;
		border-radius: 50%;
		color: #0674a8;
		font:
			500 0.563rem/1.15 'Inter',
			sans-serif;
		white-space: nowrap;
		animation: press 0.34s cubic-bezier(0.2, 0.9, 0.3, 1.2) both;
		transform: rotate(var(--tilt));
	}
	.ink::after {
		position: absolute;
		inset: -2px;
		border: 3px solid #0674a8;
		border-radius: 50%;
		content: '';
		opacity: 0;
		animation: splash 0.5s 0.16s ease-out;
	}
	.ink b {
		margin: 0;
		color: inherit;
		font:
			600 0.75rem/1.1 'Saira',
			sans-serif;
	}
	@keyframes splash {
		from {
			opacity: 0.7;
		}
		to {
			opacity: 0;
			transform: scale(1.9);
		}
	}
	@keyframes press {
		from {
			opacity: 0;
			transform: rotate(calc(var(--tilt) * 2.4)) scale(2.4);
		}
		60% {
			opacity: 1;
			transform: rotate(var(--tilt)) scale(0.9);
		}
		to {
			transform: rotate(var(--tilt)) scale(1);
		}
	}
	.stop {
		display: grid;
		gap: 0.1rem;
		padding-top: 0.2rem;
	}
	.stop strong {
		font-weight: 600;
	}
	.at {
		justify-self: start;
		padding: 0 0.45rem;
		border-radius: 0.2rem;
		background: #e3edf6;
		color: #064f74;
		font-weight: 600;
	}
	.cost {
		font-weight: 600;
	}
	.hint {
		color: #075f8a;
		text-decoration: underline;
		text-underline-offset: 0.2em;
	}

	.finished {
		--tilt: 7deg;
		position: absolute;
		top: -0.35rem;
		right: -0.35rem;
		padding: 0.1rem 0.7rem;
		border: 3px solid #0674a8;
		border-radius: 0.35rem;
		background: rgb(255 255 255 / 0.92);
		color: #0674a8;
		font:
			600 1.25rem/1.3 'Saira',
			sans-serif;
		animation: press 0.4s 0.25s cubic-bezier(0.2, 0.9, 0.3, 1.2) both;
		transform: rotate(var(--tilt));
	}
	/* Paper bits in the colors of the seal */
	.finished i {
		position: absolute;
		top: 50%;
		left: 50%;
		width: 0.4rem;
		height: 0.65rem;
		background: #fccb04;
		animation: burst 1.1s 0.45s cubic-bezier(0.1, 0.7, 0.3, 1) both;
	}
	.finished i:nth-of-type(3n) {
		background: #0674a8;
	}
	.finished i:nth-of-type(3n + 1) {
		background: #c02b3a;
	}
	@keyframes burst {
		from {
			opacity: 1;
			transform: rotate(var(--a)) translateY(0);
		}
		70% {
			opacity: 1;
		}
		to {
			opacity: 0;
			transform: rotate(var(--a)) translateY(var(--d)) rotate(260deg);
		}
	}

	footer {
		display: grid;
		gap: 0.2rem;
		margin-top: 1.1rem;
		padding-top: 0.8rem;
		border-top: 1px solid #c5cde0;
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.25rem 1.2rem;
		margin-top: 0.5rem;
	}
	.actions > * {
		display: inline-flex;
		min-height: 2.5rem;
		align-items: center;
		font-weight: 600;
		text-decoration: underline;
		text-underline-offset: 0.25em;
	}
	.actions .print {
		padding: 0 1rem;
		border-radius: 0.35rem;
		background: #181d39;
		color: #fff;
		text-decoration: none;
		transition: background 0.2s;
	}
	.actions .print:hover {
		background: #0674a8;
	}
	.actions .print:active {
		transform: translateY(2px);
	}
	:is(button, a):focus-visible {
		outline: 3px solid #0674a8;
		outline-offset: 2px;
	}
	@media (max-width: 599px) {
		.slip {
			padding-inline: 1.1rem;
		}
		.finished {
			top: -0.6rem;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.slip :global(*),
		.slip :global(*)::before,
		.slip :global(*)::after {
			animation: none;
			transition: none;
		}
		.finished i {
			display: none;
		}
	}
</style>
