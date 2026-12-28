<script>
	/** The four basic moves. The drawn board performs whichever one is open. */
	import { gsap } from 'gsap';
	import { techniques } from './data.js';
	import { prefersStill, stretch } from './motion.js';

	let active = $state(0);
	let board;

	// What the board does, matching each description
	const acts = [
		(b) =>
			gsap
				.timeline()
				.fromTo(
					b,
					{ y: -340, rotation: -28 },
					{ y: 0, rotation: 0, duration: 0.7, ease: 'power3.in' }
				)
				.to(b, { scaleY: 0.96, scaleX: 1.05, duration: 0.1, yoyo: true, repeat: 1 }),
		(b) => gsap.fromTo(b, { rotation: 0 }, { rotation: 180, duration: 1.3, ease: 'power2.inOut' }),
		(b) => gsap.fromTo(b, { rotation: 0 }, { rotation: -180, duration: 1.3, ease: 'power2.inOut' }),
		(b) =>
			gsap
				.timeline()
				.fromTo(b, { rotation: 0 }, { rotation: 360, duration: 1.1, ease: 'power2.inOut' })
				.fromTo(
					b,
					{ scale: 1 },
					{ scale: 1.16, duration: 0.55, yoyo: true, repeat: 1, ease: 'sine.out' },
					0
				)
	];

	function open(i) {
		active = i;
		if (prefersStill()) return;
		gsap.killTweensOf(board);
		gsap.set(board, { clearProps: 'transform' });
		acts[i](board);
	}
</script>

<section class="moves" aria-labelledby="moves-title">
	<div class="head">
		<h2 id="moves-title" class="slant" use:stretch>Learn the moves</h2>
		<p>Four moves that take you from your first slide to your first trick.</p>
	</div>
	<div class="body">
		<div class="scene" aria-hidden="true">
			{#each techniques as t, i (t.name)}
				<img src={t.img} alt="" class:on={i === active} loading="lazy" />
			{/each}
			<div class="board" bind:this={board}>
				<svg viewBox="0 0 200 480">
					<path
						d="M100 6C152 52 190 142 188 248c-2 104-26 178-58 212-14 14-46 14-60 0-32-34-56-108-58-212C10 142 48 52 100 6Z"
						fill="#ffc93c"
						stroke="#07393f"
						stroke-width="7"
					/>
					<path d="M100 60c34 40 58 108 57 186H43c-1-78 23-146 57-186Z" fill="#e2383f" />
					<path d="M43 262h114c-1 18-3 34-6 50H49c-3-16-5-32-6-50Z" fill="#fff" />
					<path d="M56 392h88M62 412h76M70 432h60" stroke="#07393f" stroke-width="8" />
				</svg>
			</div>
		</div>
		<ul>
			{#each techniques as t, i (t.name)}
				<li>
					<button
						type="button"
						aria-expanded={i === active}
						aria-controls="move-{i}"
						onclick={() => open(i)}
					>
						<span class="slant name">{t.name}</span>
						<span class="level">{t.level}</span>
					</button>
					<div id="move-{i}" class="panel" class:on={i === active} inert={i !== active}>
						<div>
							<p>{t.description}</p>
							<ul class="tips">
								{#each t.tips as tip (tip)}<li>{tip}</li>{/each}
							</ul>
						</div>
					</div>
				</li>
			{/each}
		</ul>
	</div>
</section>

<style>
	.moves {
		background: #ffc93c;
		color: #07393f;
		padding: clamp(5rem, 14vh, 9rem) clamp(1.25rem, 4vw, 4rem);
		overflow: hidden;
	}
	h2 {
		font-size: min(9vw, 8.5rem);
		line-height: 1;
		white-space: nowrap;
	}
	.head p {
		margin-top: 1rem;
		font-size: 1.2rem;
		max-width: 34rem;
	}
	.body {
		display: grid;
		gap: 3rem clamp(2rem, 6vw, 7rem);
		margin-top: clamp(2.5rem, 7vh, 5rem);
	}
	@media (min-width: 900px) {
		.body {
			grid-template-columns: 1fr 1fr;
			align-items: center;
		}
	}
	.scene {
		position: relative;
		aspect-ratio: 5 / 4;
		margin-right: 20%;
	}
	img {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		clip-path: polygon(12% 0, 0 0, 0 100%, 0 100%);
		opacity: 0;
		transition:
			clip-path 0.8s cubic-bezier(0.7, 0, 0.2, 1),
			opacity 0s 0.8s;
	}
	img.on {
		z-index: 1;
		opacity: 1;
		clip-path: polygon(12% 0, 100% 0, 88% 100%, 0 100%);
		transition:
			clip-path 0.8s cubic-bezier(0.7, 0, 0.2, 1),
			opacity 0s;
	}
	.board {
		position: absolute;
		z-index: 2;
		right: -13%;
		bottom: -9%;
		width: 27%;
	}
	.board svg {
		display: block;
		width: 100%;
		transform: rotate(14deg);
	}
	.body > ul > li {
		border-top: 2px solid #07393f;
	}
	.body > ul > li:last-child {
		border-bottom: 2px solid #07393f;
	}
	button {
		width: 100%;
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		justify-content: space-between;
		gap: 0 1.5rem;
		padding: 1rem 0;
		text-align: left;
	}
	button:focus-visible {
		outline: 3px solid #07393f;
		outline-offset: 3px;
	}
	.name {
		--w: 60%;
		font-size: clamp(2rem, 3.8vw, 3.5rem);
		line-height: 1;
		transition: font-stretch 0.5s cubic-bezier(0.2, 0.8, 0.2, 1);
	}
	button:hover .name {
		--w: 72%;
	}
	button[aria-expanded='true'] .name {
		--w: 100%;
	}
	.level {
		font-weight: 600;
	}
	.panel {
		display: grid;
		grid-template-rows: 0fr;
		transition: grid-template-rows 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
	}
	.panel.on {
		grid-template-rows: 1fr;
	}
	.panel > div {
		overflow: hidden;
		font-size: 1.08rem;
		line-height: 1.6;
		max-width: 38rem;
	}
	.tips {
		list-style: disc;
		padding: 0.75rem 0 1.5rem 1.2rem;
	}
	@media (prefers-reduced-motion: reduce) {
		img,
		img.on,
		.name,
		.panel {
			transition: none;
		}
	}
</style>
