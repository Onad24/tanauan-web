<script>
	/** Three beaches in one full-screen view. Picking one sends a wave across. */
	import { onMount } from 'svelte';
	import { gsap } from 'gsap';
	import Wash from './Wash.svelte';
	import { spots } from './data.js';
	import { prefersStill, stretch } from './motion.js';

	let active = $state(0);
	let wash = $state();
	let photos = $state([]);
	let shots = $state.raw([]);
	let tween;

	onMount(() => {
		shots = photos.map((img) => ({ img }));
		wash.set(0, 0, 0);
		return () => tween?.kill();
	});

	function pick(i) {
		if (i === active) return;
		const from = active;
		active = i;
		tween?.kill();
		if (prefersStill()) return wash.set(i, i, 0);
		const step = { t: 0 };
		tween = gsap.to(step, {
			t: 1,
			duration: 1.5,
			ease: 'sine.inOut',
			onUpdate: () => wash.set(from, i, step.t)
		});
	}
</script>

<section class="spots" aria-labelledby="spots-title">
	{#each spots as spot, i (spot.name)}
		<img
			crossorigin="anonymous"
			bind:this={photos[i]}
			class="photo"
			class:on={i === active}
			src={spot.img}
			alt=""
		/>
	{/each}
	<div class="water"><Wash bind:this={wash} {shots} angle={12} /></div>

	<div class="inner">
		<h2 id="spots-title" class="slant" use:stretch>Pick your beach</h2>
		<div class="bottom">
			<div class="names" role="group" aria-label="Beaches">
				{#each spots as spot, i (spot.name)}
					<button type="button" class="slant" aria-pressed={i === active} onclick={() => pick(i)}
						>{spot.name}</button
					>
				{/each}
			</div>
			<div class="facts" aria-live="polite">
				<p class="level">{spots[active].difficulty}</p>
				<p>{spots[active].description}</p>
				<dl>
					<div>
						<dt>Waves</dt>
						<dd>{spots[active].waveHeight}</dd>
					</div>
					<div>
						<dt>Best time</dt>
						<dd>{spots[active].bestTime}</dd>
					</div>
					<div>
						<dt>Sand</dt>
						<dd>{spots[active].sandType}</dd>
					</div>
					<div>
						<dt>On the beach</dt>
						<dd>{spots[active].facilities.join(', ')}</dd>
					</div>
				</dl>
			</div>
		</div>
	</div>
</section>

<style>
	.spots {
		position: relative;
		min-height: 100svh;
		display: flex;
		background: #07393f;
		color: #fff;
		overflow: hidden;
	}
	.photo {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		opacity: 0;
	}
	.photo.on {
		opacity: 1;
	}
	.water {
		position: absolute;
		inset: 0;
	}
	.inner {
		position: relative;
		width: 100%;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 5rem;
		padding: clamp(5rem, 12vh, 8rem) clamp(1.25rem, 4vw, 4rem) clamp(2rem, 6vh, 4rem);
		background: linear-gradient(
			rgb(3 45 52 / 0.5),
			rgb(3 45 52 / 0.12) 35%,
			rgb(3 45 52 / 0.88) 80%
		);
	}
	h2 {
		font-size: min(9vw, 7rem);
		line-height: 1;
		white-space: nowrap;
	}
	.bottom {
		display: grid;
		gap: 2rem clamp(2rem, 6vw, 6rem);
	}
	@media (min-width: 900px) {
		.bottom {
			grid-template-columns: 1fr 1fr;
			align-items: end;
		}
	}
	.names {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
	}
	button {
		--w: 62%;
		padding: 0.3rem 0;
		font-size: clamp(1.75rem, 4vw, 3.5rem);
		line-height: 1.1;
		color: rgb(255 255 255 / 0.72);
		transition:
			font-stretch 0.5s cubic-bezier(0.2, 0.8, 0.2, 1),
			color 0.2s;
	}
	button:hover {
		color: #fff;
		--w: 72%;
	}
	button[aria-pressed='true'] {
		--w: 105%;
		color: #ffc93c;
	}
	button:focus-visible {
		outline: 3px solid #fff;
		outline-offset: 4px;
	}
	.facts {
		max-width: 38rem;
		font-size: 1.05rem;
		line-height: 1.6;
	}
	@media (min-width: 900px) {
		.facts {
			min-height: 19rem;
		}
	}
	.level {
		font-weight: 700;
		color: #ffc93c;
	}
	dl {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 1rem 1.5rem;
		margin-top: 1.25rem;
	}
	dt {
		font-size: 0.95rem;
		color: rgb(255 255 255 / 0.78);
	}
	dd {
		font-weight: 600;
		line-height: 1.35;
	}
</style>
