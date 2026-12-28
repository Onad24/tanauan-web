<script>
	import { onMount } from 'svelte';

	/** Fireworks over the plaza. A click or tap on the sky sends one up there. */
	let { on = true } = $props();
	let canvas;

	const COLORS = ['255 214 120', '255 120 92', '140 226 190', '150 196 255', '255 244 220'];

	onMount(() => {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		const pen = canvas.getContext('2d');
		let rockets = [];
		let sparks = [];
		let glows = [];
		let nextLaunch = 0.6;
		let width = 0;
		let height = 0;
		let last = performance.now();
		let frame;

		function resize() {
			const scale = Math.min(window.devicePixelRatio || 1, 1.5);
			width = canvas.clientWidth;
			height = canvas.clientHeight;
			canvas.width = width * scale;
			canvas.height = height * scale;
			pen.setTransform(scale, 0, 0, scale, 0, 0);
		}
		function launch(
			x = width * (0.12 + Math.random() * 0.8),
			y = height * (0.1 + Math.random() * 0.24)
		) {
			const from = height * 0.62;
			const rise = Math.max(80, from - y);
			rockets.push({
				x: x + (Math.random() - 0.5) * 40,
				y: from,
				top: y,
				aim: x,
				speed: rise * 1.25
			});
		}
		function burst({ x, y }) {
			const color = COLORS[Math.floor(Math.random() * COLORS.length)];
			const second =
				Math.random() < 0.4 ? COLORS[Math.floor(Math.random() * COLORS.length)] : color;
			const power = Math.min(width, height) * (0.36 + Math.random() * 0.2);
			const count = width < 700 ? 90 : 170;
			glows.push({ x, y, color, size: power * 1.3, age: 0 });
			for (let i = 0; i < count; i++) {
				const angle = Math.random() * Math.PI * 2;
				const flat = Math.sqrt(1 - (Math.random() * 2 - 1) ** 2); // a ball seen from the front
				const speed = power * (0.35 + 0.65 * flat) * 1.9;
				const life = 1.9 + Math.random() * 1.1;
				sparks.push({
					x,
					y,
					vx: Math.cos(angle) * speed,
					vy: Math.sin(angle) * speed,
					life,
					age: 0,
					color: i % 3 ? color : second
				});
			}
		}
		function draw(now) {
			frame = requestAnimationFrame(draw);
			const dt = Math.min(0.04, (now - last) / 1000);
			last = now;
			if (on) {
				nextLaunch -= dt;
				if (nextLaunch < 0) {
					launch();
					nextLaunch = 0.8 + Math.random() * 0.9; // calm enough for eyes sensitive to flashes
				}
			}
			if (!rockets.length && !sparks.length && !glows.length) {
				pen.clearRect(0, 0, width, height);
				return;
			}
			pen.clearRect(0, 0, width, height);
			pen.globalCompositeOperation = 'lighter';
			pen.lineCap = 'round';
			rockets = rockets.filter((rocket) => {
				const slow = Math.max(0.12, (rocket.y - rocket.top) / (height * 0.5));
				rocket.y -= rocket.speed * Math.min(1, slow + 0.15) * dt * 1.6;
				rocket.x += (rocket.aim - rocket.x) * dt * 2;
				pen.strokeStyle = 'rgb(255 226 170 / 0.8)';
				pen.lineWidth = 2;
				pen.beginPath();
				pen.moveTo(rocket.x, rocket.y);
				pen.lineTo(rocket.x, rocket.y + 14);
				pen.stroke();
				if (rocket.y > rocket.top + 4) return true;
				burst(rocket);
				return false;
			});
			// Each burst lights the sky around it for a moment
			glows = glows.filter((glow) => {
				glow.age += dt;
				const left = 1 - glow.age / 0.9;
				if (left <= 0) return false;
				const light = pen.createRadialGradient(glow.x, glow.y, 0, glow.x, glow.y, glow.size);
				light.addColorStop(0, `rgb(${glow.color} / ${(left * 0.3).toFixed(3)})`);
				light.addColorStop(1, `rgb(${glow.color} / 0)`);
				pen.fillStyle = light;
				pen.fillRect(glow.x - glow.size, glow.y - glow.size, glow.size * 2, glow.size * 2);
				return true;
			});
			sparks = sparks.filter((spark) => {
				spark.age += dt;
				if (spark.age > spark.life) return false;
				const drag = Math.exp(-2.3 * dt);
				spark.vx *= drag;
				spark.vy = spark.vy * drag + 46 * dt;
				spark.x += spark.vx * dt;
				spark.y += spark.vy * dt;
				const left = 1 - spark.age / spark.life;
				pen.strokeStyle = `rgb(${spark.color} / ${Math.min(1, left * 1.35).toFixed(3)})`;
				pen.lineWidth = 1.2 + left * 2;
				pen.beginPath();
				pen.moveTo(spark.x, spark.y);
				pen.lineTo(spark.x - spark.vx * 0.09, spark.y - spark.vy * 0.09);
				pen.stroke();
				return true;
			});
		}
		const tap = (e) => {
			if (!on || e.target.closest('button, a, input')) return;
			const box = canvas.getBoundingClientRect();
			const y = e.clientY - box.top;
			if (y > 0 && y < height * 0.6 && rockets.length < 4) launch(e.clientX - box.left, y);
		};
		resize();
		const stage = canvas.parentElement;
		stage.addEventListener('click', tap);
		window.addEventListener('resize', resize);
		frame = requestAnimationFrame(draw);
		return () => {
			cancelAnimationFrame(frame);
			stage.removeEventListener('click', tap);
			window.removeEventListener('resize', resize);
		};
	});
</script>

<canvas
	bind:this={canvas}
	class="pointer-events-none absolute inset-0 h-full w-full"
	aria-hidden="true"
></canvas>
