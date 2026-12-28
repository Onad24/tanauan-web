<script>
	import { onMount } from 'svelte';

	/** Paper confetti for the fiesta. A click or tap throws a handful from that spot. */
	let { on = true } = $props();
	let canvas;

	const COLORS = ['#f0167c', '#ffc61a', '#16c7f2', '#9bd42e', '#ffffff'];

	onMount(() => {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		const pen = canvas.getContext('2d');
		let papers = [];
		let width = 0;
		let height = 0;
		let scale = 1;
		let owed = 0;
		let last = performance.now();
		let frame;

		function resize() {
			scale = Math.min(window.devicePixelRatio || 1, 1.5);
			width = canvas.clientWidth;
			height = canvas.clientHeight;
			canvas.width = width * scale;
			canvas.height = height * scale;
		}
		function add(x, y, vx, vy) {
			papers.push({
				x,
				y,
				vx,
				vy,
				size: 6 + Math.random() * 7,
				turn: Math.random() * 6.3,
				spin: (Math.random() - 0.5) * 5,
				flip: Math.random() * 6.3,
				tumble: 3 + Math.random() * 5,
				color: COLORS[Math.floor(Math.random() * COLORS.length)]
			});
		}
		function draw(now) {
			frame = requestAnimationFrame(draw);
			const dt = Math.min(0.04, (now - last) / 1000);
			last = now;
			if (!on && !papers.length) return;
			owed += on ? dt * (width < 700 ? 9 : 22) : 0;
			for (; owed > 1; owed--) add(Math.random() * width, -20, (Math.random() - 0.5) * 60, 60);
			pen.setTransform(1, 0, 0, 1, 0, 0);
			pen.clearRect(0, 0, canvas.width, canvas.height);
			papers = papers.filter((paper) => {
				const drag = Math.exp(-1.6 * dt);
				paper.vx = paper.vx * drag + Math.sin(paper.flip * 0.4) * 60 * dt;
				paper.vy = 85 + (paper.vy - 85) * drag;
				paper.x += paper.vx * dt;
				paper.y += paper.vy * dt;
				paper.turn += paper.spin * dt;
				paper.flip += paper.tumble * dt;
				const c = Math.cos(paper.turn) * scale;
				const s = Math.sin(paper.turn) * scale;
				const face = Math.cos(paper.flip);
				pen.setTransform(c, s, -s * face, c * face, paper.x * scale, paper.y * scale);
				pen.fillStyle = paper.color;
				pen.fillRect(-paper.size / 2, -paper.size / 3, paper.size, paper.size * 0.66);
				return paper.y < height + 20;
			});
		}
		const tap = (e) => {
			if (!on || e.target.closest('button, a, input') || papers.length > 500) return;
			const box = canvas.getBoundingClientRect();
			for (let i = 0; i < 70; i++) {
				const angle = -Math.PI / 2 + (Math.random() - 0.5) * 2.2;
				const speed = 250 + Math.random() * 650;
				add(
					e.clientX - box.left,
					e.clientY - box.top,
					Math.cos(angle) * speed,
					Math.sin(angle) * speed
				);
			}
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
