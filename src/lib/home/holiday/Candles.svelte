<script>
	import { onMount } from 'svelte';

	/**
	 * Candles on the ground, lit one after another. A click or tap lights one more.
	 * With `walking` they pass by slowly, like a procession.
	 */
	let { on = true, playing = true, walking = false } = $props();
	let canvas;

	onMount(() => {
		const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const pen = canvas.getContext('2d');
		let candles = [];
		let width = 0;
		let height = 0;
		let time = calm ? 60 : 0;
		let last = performance.now();
		let frame;

		// The soft light around a flame, drawn once and reused
		const light = document.createElement('canvas');
		light.width = light.height = 128;
		const lightPen = light.getContext('2d');
		const soft = lightPen.createRadialGradient(64, 64, 0, 64, 64, 64);
		soft.addColorStop(0, 'rgb(255 190 90 / 0.6)');
		soft.addColorStop(0.25, 'rgb(255 160 60 / 0.22)');
		soft.addColorStop(1, 'rgb(255 140 40 / 0)');
		lightPen.fillStyle = soft;
		lightPen.fillRect(0, 0, 128, 128);

		// `depth` is 0 for the far row and 1 for the nearest one
		const band = () => (width / height < 0.8 ? [0.555, 0.635] : [0.64, 0.765]);
		const add = (x, depth, lit) =>
			candles.push({ x, depth, lit, tall: 0.75 + Math.random() * 0.5, beat: Math.random() * 9 });

		function fill() {
			// Each candle takes the emptiest of a few random spots, so they spread evenly without rows
			const small = width / height < 0.8;
			const [top, bottom] = band();
			const deep = ((bottom - top) * height) / width;
			for (let i = 0; i < (small ? 34 : 105); i++) {
				let spot = null;
				for (let t = 0; t < 14; t++) {
					const x = Math.random();
					const depth = Math.random();
					const gap = Math.min(
						1,
						...candles.map((c) => Math.hypot(c.x - x, (c.depth - depth) * deep * 1.6))
					);
					if (!spot || gap > spot.gap) spot = { x, depth, gap };
				}
				add(spot.x, spot.depth, 0.6 + Math.abs(spot.x - 0.68) * 5 + Math.random() * 1.2);
			}
			candles.sort((a, b) => a.depth - b.depth);
		}
		function resize() {
			const scale = Math.min(window.devicePixelRatio || 1, 1.5);
			width = canvas.clientWidth;
			height = canvas.clientHeight;
			canvas.width = width * scale;
			canvas.height = height * scale;
			pen.setTransform(scale, 0, 0, scale, 0, 0);
			if (calm) paint();
		}
		function paint() {
			pen.clearRect(0, 0, width, height);
			const [top, bottom] = band();
			for (const candle of candles) {
				const age = time - candle.lit;
				if (age < 0) continue;
				const lit = Math.min(1, age / 0.9);
				const size = 0.45 + candle.depth * 0.75;
				const pace = walking ? time * (0.006 + candle.depth * 0.005) : 0;
				const x = (((candle.x + pace + 0.04) % 1.08) - 0.04) * width;
				const step = walking ? Math.sin(time * 2.4 + candle.beat) * 1.6 * size : 0;
				const y = (top + (bottom - top) * candle.depth) * height + step;
				const flicker =
					0.86 +
					0.09 * Math.sin(time * 5.1 + candle.beat) +
					0.05 * Math.sin(time * 11 + candle.beat * 3);
				const stick = 17 * size * candle.tall;
				pen.globalCompositeOperation = 'source-over';
				pen.globalAlpha = lit;
				pen.fillStyle = '#e8d3ab';
				pen.fillRect(x - 2 * size, y - stick, 4 * size, stick);
				pen.globalCompositeOperation = 'lighter';
				pen.globalAlpha = lit * flicker;
				const glow = 95 * size;
				pen.drawImage(light, x - glow / 2, y - stick - glow / 2 - 4 * size, glow, glow);
				pen.fillStyle = '#ffe9b0';
				pen.beginPath();
				const lean = Math.sin(time * 1.3 + candle.beat) * 1.2 * size;
				const tip = y - stick - 13 * size * flicker * (0.4 + 0.6 * lit);
				pen.moveTo(x + lean, tip);
				pen.quadraticCurveTo(x + 4.6 * size, y - stick - 3 * size, x, y - stick);
				pen.quadraticCurveTo(x - 4.6 * size, y - stick - 3 * size, x + lean, tip);
				pen.fill();
			}
			pen.globalAlpha = 1;
		}
		function draw(now) {
			frame = requestAnimationFrame(draw);
			const dt = Math.min(0.05, (now - last) / 1000);
			last = now;
			if (!on || !playing) return;
			time += dt;
			paint();
		}
		const tap = (e) => {
			if (!on || candles.length > 260 || e.target.closest('button, a, input')) return;
			const box = canvas.getBoundingClientRect();
			const [top, bottom] = band();
			const x = (e.clientX - box.left) / width;
			const depth = ((e.clientY - box.top) / height - top) / (bottom - top);
			const near = Math.min(1, Math.max(0, depth));
			const pace = walking ? time * (0.006 + near * 0.005) : 0;
			add((((x - pace) % 1.08) + 1.08) % 1.08, near, time);
			candles.sort((a, b) => a.depth - b.depth);
			if (calm || !playing) {
				time += 1;
				paint();
			}
		};
		width = canvas.clientWidth;
		height = canvas.clientHeight;
		fill();
		resize();
		const stage = canvas.parentElement;
		stage.addEventListener('click', tap);
		window.addEventListener('resize', resize);
		if (!calm) frame = requestAnimationFrame(draw);
		return () => {
			cancelAnimationFrame(frame);
			stage.removeEventListener('click', tap);
			window.removeEventListener('resize', resize);
		};
	});
</script>

<canvas
	bind:this={canvas}
	class="pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-700"
	class:opacity-0={!on}
	aria-hidden="true"
></canvas>
