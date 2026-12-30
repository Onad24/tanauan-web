<script>
	import { seen, words } from '$lib/offices/planning/reveal.js';
	import { roads } from './content.js';

	/** What happens after the call. The rescue van drives past each step. */
	let at = $state(0);
	let moving = $state(false);
	const road = $derived(roads[at]);
</script>

<section class="road" use:seen={() => (moving = true)}>
	<div class="top">
		<h2 use:words>What happens when you call</h2>
		<div class="kinds" role="group" aria-label="Kind of call">
			{#each roads as r, i (r.id)}
				<button aria-pressed={at === i} onclick={() => (at = i)}>{r.name}</button>
			{/each}
		</div>
	</div>
	{#key at}
		<div class="way" class:moving>
			<div class="lane" aria-hidden="true">
				<div class="van">
					<svg viewBox="0 0 120 64">
						<path fill="#fff" stroke="#181d39" stroke-width="2.5" d="M4 12h70l24 4 16 18v18H4z" />
						<path fill="var(--blue)" d="M5 34h108v7H5z" />
						<path fill="#181d39" d="M78 18h17l12 14H78z" />
						<path fill="#b3261e" d="M32 15h6v6h6v6h-6v6h-6v-6h-6v-6h6z" />
						<path class="light" fill="#fccb04" d="M62 5h14v8H62z" />
						<g class="wheel"><circle cx="28" cy="53" r="9.5" /><path d="M28 47v12M22 53h12" /></g>
						<g class="wheel"><circle cx="92" cy="53" r="9.5" /><path d="M92 47v12M86 53h12" /></g>
					</svg>
				</div>
			</div>
			<ol>
				{#each road.stops as stop, i (stop.title)}
					<li style:--i={i}>
						<h3>{stop.title}</h3>
						<p>{stop.text}</p>
						{#if stop.say}
							<ul>
								{#each stop.say as line (line)}<li>{line}</li>{/each}
							</ul>
						{/if}
						{#if stop.call}
							<a class="call" href="tel:{stop.call.replaceAll('-', '')}">Call {stop.call}</a>
						{/if}
					</li>
				{/each}
			</ol>
		</div>
	{/key}
	<a class="guide" href={road.guide.url} target="_blank" rel="noopener">Open {road.guide.name}</a>
</section>

<style>
	.road {
		--stop: 75%;
		overflow-x: clip;
		padding: clamp(3rem, 6vw, 5.5rem) clamp(1.25rem, 4.5vw, 5rem);
		background: var(--pale);
	}
	.top {
		display: flex;
		flex-wrap: wrap;
		align-items: end;
		justify-content: space-between;
		gap: 1.25rem 3rem;
	}
	h2 {
		font-size: clamp(1.8rem, 3.2vw, 3.1rem);
		font-weight: 600;
		line-height: 1.05;
		letter-spacing: -0.025em;
	}
	.kinds {
		display: flex;
		gap: 0.5rem;
	}
	.kinds button {
		padding: 0.6rem 1rem;
		border: 1px solid var(--line);
		border-radius: 0.4rem;
		background: #fff;
		font-size: 0.9375rem;
		cursor: pointer;
		transition:
			background 0.25s,
			color 0.25s,
			border-color 0.25s;
	}
	.kinds button:hover {
		border-color: #181d39;
	}
	.kinds [aria-pressed='true'] {
		border-color: #181d39;
		background: #181d39;
		color: #fff;
	}
	button:focus-visible,
	a:focus-visible {
		outline: 3px solid var(--blue);
		outline-offset: 2px;
	}
	.way {
		--time: 3.6s;
		margin-top: 2.25rem;
	}
	.lane {
		position: relative;
		height: 5.5rem;
		border-bottom: 1.1rem solid #181d39;
	}
	/* The dashes on the road */
	.lane::after {
		content: '';
		position: absolute;
		inset: calc(100% + 0.45rem) 0 auto;
		height: 0.2rem;
		background: repeating-linear-gradient(90deg, #fccb04 0 1.4rem, #fff0 1.4rem 2.8rem);
	}
	.van {
		position: absolute;
		bottom: -0.55rem;
		left: 0;
		width: 100%;
		transform: translateX(var(--stop));
	}
	.van svg {
		width: 8.5rem;
	}
	.wheel circle {
		fill: #181d39;
		stroke: #fff;
		stroke-width: 2.5;
	}
	.wheel path {
		stroke: #cdd6e6;
		stroke-width: 2;
	}
	ol {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		margin-top: 1.5rem;
	}
	ol > li {
		padding-right: clamp(1rem, 2.5vw, 2.5rem);
		line-height: 1.55;
	}
	h3 {
		margin-bottom: 0.35rem;
		font-size: 1.25rem;
		font-weight: 600;
	}
	ul {
		margin-top: 0.4rem;
		padding-left: 1.1rem;
		font-weight: 600;
		list-style: square;
	}
	ul li::marker {
		color: var(--blue);
	}
	.call {
		display: inline-block;
		margin-top: 0.9rem;
		padding: 0.7rem 1.1rem;
		border-radius: 0.4rem;
		background: #181d39;
		color: #fff;
		font-weight: 600;
		transition: background 0.25s;
	}
	.call:hover {
		background: var(--blue);
	}
	.guide {
		display: inline-block;
		margin-top: 1.75rem;
		color: var(--blue);
		font-weight: 600;
		text-decoration: underline;
		text-underline-offset: 0.2em;
	}
	@media (prefers-reduced-motion: no-preference) {
		.van {
			transform: translateX(-10rem);
		}
		ol > li {
			opacity: 0.25;
		}
		.moving .van {
			animation: drive var(--time) cubic-bezier(0.45, 0.05, 0.35, 1) forwards;
		}
		.moving ol > li {
			animation: reached 0.5s calc(var(--time) * (0.1 + var(--i) * 0.2)) forwards;
		}
		.moving .light {
			animation: blink 0.45s 8 alternate steps(2, jump-none);
		}
		.moving .wheel {
			transform-box: fill-box;
			transform-origin: center;
			animation: roll var(--time) cubic-bezier(0.45, 0.05, 0.35, 1) forwards;
		}
		@keyframes drive {
			to {
				transform: translateX(var(--stop));
			}
		}
		@keyframes reached {
			to {
				opacity: 1;
			}
		}
		@keyframes blink {
			to {
				fill: var(--blue);
			}
		}
		@keyframes roll {
			to {
				rotate: 1800deg;
			}
		}
	}
	@media (max-width: 899px) {
		ol {
			grid-template-columns: minmax(0, 1fr);
			gap: 1.4rem;
		}
		ol > li {
			padding: 0;
		}
		.road {
			--stop: 68%;
		}
		.lane {
			height: 4.25rem;
		}
		.van svg {
			width: 6.5rem;
		}
	}
</style>
