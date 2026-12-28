<script>
	import { onMount } from 'svelte';
	import Parol from './Parol.svelte';

	/** `lanterns`: { x, drop, size } in percent of the width, percent of the height and pixels. */
	let { playing = true } = $props();

	const lanterns = [
		{ x: 69.5, drop: 19, size: 92, colors: ['#1f9d63', '#f4b740'], phone: null },
		{
			x: 89,
			drop: 33,
			size: 128,
			colors: ['#e2352b', '#f4b740'],
			phone: { x: 87, drop: 37, size: 62 }
		},
		{
			x: 96.5,
			drop: 17,
			size: 78,
			colors: ['#2c7fd1', '#ffe2a0'],
			phone: { x: 11, drop: 40, size: 48 }
		}
	];
	let strings = [];

	// Each lantern is a small pendulum: a light wind, the mouse and scrolling all push it
	onMount(() => {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		const swing = lanterns.map(() => ({ angle: 0, speed: 0 }));
		let push = 0;
		let mouse = null;
		let lastScroll = window.scrollY;
		let last = performance.now();
		let frame;

		const move = (e) => {
			if (e.pointerType !== 'mouse') return;
			if (mouse) push = Math.max(-60, Math.min(60, e.clientX - mouse.x));
			mouse = { x: e.clientX, y: e.clientY };
		};
		function draw(now) {
			frame = requestAnimationFrame(draw);
			const dt = Math.min(0.033, (now - last) / 1000);
			last = now;
			if (!playing || window.scrollY > window.innerHeight * 3.2) return;
			const scrolled = window.scrollY - lastScroll;
			lastScroll = window.scrollY;
			swing.forEach((lantern, i) => {
				const node = strings[i];
				if (!node?.offsetParent) return;
				const box = node.getBoundingClientRect();
				const near = mouse
					? Math.exp(
							-(((mouse.x - box.x - box.width / 2) / 260) ** 2) -
								((mouse.y - box.bottom) / 320) ** 2
						)
					: 0;
				const wind = Math.sin(now / 1700 + i * 2.1) * 0.35 + Math.sin(now / 740 + i) * 0.12;
				lantern.speed +=
					(-lantern.angle * (9 + i * 1.7) +
						wind * 9 -
						push * near * 9 +
						scrolled * 0.25 * (i % 2 ? 1 : -1)) *
					dt;
				lantern.speed *= 1 - 0.9 * dt;
				lantern.angle = Math.max(-28, Math.min(28, lantern.angle + lantern.speed * dt * 4));
				node.style.transform = `rotate(${lantern.angle.toFixed(2)}deg)`;
			});
			push *= 0.86;
		}
		window.addEventListener('pointermove', move, { passive: true });
		frame = requestAnimationFrame(draw);
		return () => {
			cancelAnimationFrame(frame);
			window.removeEventListener('pointermove', move);
		};
	});
</script>

<div class="lanterns" aria-hidden="true">
	{#each lanterns as { x, drop, size, colors, phone }, i (x)}
		<div
			bind:this={strings[i]}
			class="string"
			class:wide-only={!phone}
			style:--x="{x}%"
			style:--drop="{drop}svh"
			style:--wide-size="{size}px"
			style:--phone-x="{phone?.x}%"
			style:--phone-drop="{phone?.drop}svh"
			style:--phone-size="{phone?.size}px"
		>
			<div class="lantern" style:--halo={colors[0]}><Parol {colors} delay={i * 0.35} /></div>
		</div>
	{/each}
</div>

<style>
	.lanterns {
		position: absolute;
		inset: 0;
		overflow: hidden;
		pointer-events: none;
	}
	.string {
		--size: var(--wide-size);
		position: absolute;
		top: -1rem;
		left: var(--x);
		width: 1px;
		height: calc(var(--drop) + 1rem);
		background: rgb(255 241 204 / 0.65);
		transform-origin: top;
	}
	.lantern {
		position: absolute;
		top: 100%;
		left: calc(var(--size) / -2);
		width: var(--size);
	}
	.lantern::before {
		content: '';
		position: absolute;
		top: calc(var(--size) * -0.6);
		left: calc(var(--size) * -0.6);
		width: calc(var(--size) * 2.2);
		height: calc(var(--size) * 2.2);
		background: radial-gradient(
			closest-side,
			color-mix(in srgb, var(--halo) 45%, rgb(255 200 110)),
			transparent
		);
		opacity: 0.42;
	}
	.lantern :global(svg) {
		position: relative;
	}
	@media (max-width: 1023px) {
		.string {
			--size: var(--phone-size);
			left: var(--phone-x);
			height: calc(var(--phone-drop) + 1rem);
		}
		.wide-only {
			display: none;
		}
	}
</style>
