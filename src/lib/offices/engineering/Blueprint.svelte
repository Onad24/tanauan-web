<script>
	import { engineering } from './content.js';

	/** A drawing that draws itself. Tap a part of it, or its name, to see what it needs. */
	let { chosen, pick } = $props();
	const programs = engineering.needs[0].programs;
	const program = $derived(programs.find((p) => p.id === chosen));

	function tap(event) {
		const part = event.target.closest('[data-part]');
		if (part) pick(part.dataset.part);
	}
</script>

<div class="desk">
	<!-- The names under the drawing do the same for the keyboard and screen readers -->
	<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
	<svg viewBox="0 0 640 430" aria-hidden="true" onclick={tap}>
		<defs>
			<pattern id="squares" width="20" height="20" patternUnits="userSpaceOnUse">
				<path d="M20 0H0v20" fill="none" stroke="#2c3668" />
			</pattern>
		</defs>
		<path fill="url(#squares)" d="M0 0h640v430H0z" />
		<g class="line quiet">
			<path pathLength="1" d="M10 350h620" />
			<path pathLength="1" d="M210 384h230M210 378v12M440 378v12" />
			<path pathLength="1" d="M182 206h-22M160 206v144M154 206h12" />
		</g>
		<g class="line" class:on={chosen === 'dig'} data-part="dig">
			<path class="hit" d="M30 340h130v80H30z" />
			<path pathLength="1" d="M36 350l14 46h84l14-46" />
			<path pathLength="1" d="M58 372h60M54 384h72" />
		</g>
		<g class="line" class:on={chosen === 'build'} data-part="build">
			<path class="hit" d="M210 206h230v144H210z" />
			<path pathLength="1" d="M210 350V206h230v144" />
			<path pathLength="1" d="M232 236h56v48h-56zM260 236v48M232 260h56" />
			<path pathLength="1" d="M362 236h56v48h-56zM390 236v48M362 260h56" />
		</g>
		<g class="line" class:on={chosen === 'repair'} data-part="repair">
			<path class="hit" d="M184 206l141-92 141 92z" />
			<path pathLength="1" d="M184 206l141-92 141 92z" />
			<path pathLength="1" d="M232 188h186M260 170h130M288 151h74" />
		</g>
		<g class="line" class:on={chosen === 'occupancy'} data-part="occupancy">
			<path class="hit" d="M300 256h50v94h-50z" />
			<path pathLength="1" d="M302 350v-92h46v92" />
			<path pathLength="1" d="M338 304v8M292 350h66" />
		</g>
		<g class="line" class:on={chosen === 'fence'} data-part="fence">
			<path class="hit" d="M94 296h92v54H94z" />
			<path
				pathLength="1"
				d="M98 350v-46l7-8 7 8v46M120 350v-46l7-8 7 8v46M142 350v-46l7-8 7 8v46M164 350v-46l7-8 7 8v46"
			/>
			<path pathLength="1" d="M92 314h94M92 334h94" />
		</g>
		<g class="line" class:on={chosen === 'electric'} data-part="electric">
			<path class="hit" d="M30 70h64v280H30zM60 80l150 100v20L60 110z" />
			<path pathLength="1" d="M60 350V78M66 350V78M36 92h54M36 92v-9M90 92v-9" />
			<path class="wire" pathLength="1" d="M90 84c30 70 74 96 122 104" />
		</g>
		<g class="line" class:on={chosen === 'sign'} data-part="sign">
			<path class="hit" d="M506 180h120v170H506z" />
			<path pathLength="1" d="M530 350V264M602 350V264" />
			<path pathLength="1" d="M510 192h112v72H510z" />
			<path pathLength="1" d="M526 214h80M526 230h80M526 246h46" />
		</g>
		<g class="line" class:on={chosen === 'water'} data-part="water">
			<path class="hit" d="M444 290h60v60h136v60H444z" />
			<path pathLength="1" d="M632 392H476v-78h-20v12" />
			<path pathLength="1" d="M466 314v-12h20M476 302v-8" />
			<circle pathLength="1" cx="560" cy="392" r="13" />
			<path pathLength="1" d="M560 392l7-6" />
			<path class="drop" pathLength="1" d="M456 334c-8 12 8 12 0 0" />
		</g>
	</svg>
	<div class="plate">
		<p aria-live="polite">
			{#key chosen}<strong>{program.title}</strong>{/key}
			<a href="#help">See what to bring</a>
		</p>
	</div>
	<div class="parts" role="group" aria-label="What are you working on?">
		{#each programs as p (p.id)}
			<button aria-pressed={chosen === p.id} onclick={() => pick(p.id)}>{p.label}</button>
		{/each}
	</div>
</div>

<style>
	svg {
		display: block;
		width: 100%;
		border: 1px solid #3a4478;
	}
	.line {
		fill: none;
		stroke: #b9c6ee;
		stroke-width: 2.4;
		stroke-linecap: round;
		stroke-linejoin: round;
		cursor: pointer;
		transition: stroke 0.25s;
	}
	.quiet {
		stroke: #6d7ab5;
		stroke-width: 1.4;
		cursor: auto;
	}
	.line > :not(.hit) {
		stroke-dasharray: 1;
		animation: draw 1.8s cubic-bezier(0.5, 0, 0.2, 1) backwards;
	}
	.line:nth-of-type(2) > * {
		animation-delay: 0.2s;
	}
	.line:nth-of-type(n + 4) > * {
		animation-delay: 0.6s;
	}
	.line:nth-of-type(n + 7) > * {
		animation-delay: 1s;
	}
	@keyframes draw {
		from {
			stroke-dashoffset: 1;
		}
		to {
			stroke-dashoffset: 0;
		}
	}
	.hit {
		fill: #fff0;
		stroke: none;
		transition: fill 0.25s;
	}
	.line:hover {
		stroke: #fff;
	}
	.on,
	.on:hover {
		stroke: #fccb04;
		stroke-width: 3.2;
	}
	.on .hit {
		fill: #fccb0421;
	}
	.plate {
		display: flex;
		justify-content: flex-end;
		margin-top: -1px;
	}
	.plate p {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		justify-content: space-between;
		gap: 0.25rem 1.5rem;
		width: 100%;
		padding: 0.7rem 1rem;
		border: 1px solid #3a4478;
	}
	strong {
		font-family: 'Saira', 'Inter', sans-serif;
		font-size: 1.25rem;
		font-weight: 600;
		animation: write 0.5s cubic-bezier(0.2, 0.8, 0.25, 1);
	}
	@keyframes write {
		from {
			clip-path: inset(0 100% 0 0);
		}
		to {
			clip-path: inset(0);
		}
	}
	a {
		color: #fccb04;
		font-weight: 600;
		text-decoration: underline;
		text-underline-offset: 0.25em;
	}
	.parts {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		margin-top: 1rem;
	}
	button {
		padding: 0.45rem 0.8rem;
		border: 1px solid #7f8cc4;
		border-radius: 0.3rem;
		color: #fff;
		font-weight: 600;
		cursor: pointer;
		transition:
			background 0.2s,
			color 0.2s;
	}
	button:hover {
		background: #2c3668;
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
	@media (prefers-reduced-motion: reduce) {
		.line > :not(.hit),
		strong {
			animation: none;
		}
		.line,
		.hit,
		button {
			transition: none;
		}
	}
</style>
