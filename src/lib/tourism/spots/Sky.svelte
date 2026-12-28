<script>
	/**
	 * The camera over Tanauan. Neighbouring drone photos show the same ground, so each is bent
	 * onto the next while the camera moves between them. Call `set({ s, zoom, turn })`:
	 * s = 2.4 is 40% of the way from the third photo to the fourth. `share` is how much of the
	 * height the photo fills; a phone leaves the rest to the words. `top` is how many pixels to
	 * leave for the menu bar.
	 */
	import { onMount } from 'svelte';
	import { frames, pins, photo } from './data.js';

	let { onfail, onpin } = $props();

	let canvas;
	let labels = $state([]);
	let view = { s: 0, zoom: 1, turn: 0, share: 1, top: 0 };
	let dirty = true;
	// Until the first frame the canvas would be black, so the photo behind it shows instead
	let drawn = $state(false);

	export function set(next) {
		view = { ...next };
		dirty = true;
	}

	const RATIO = 16 / 9;
	const smooth = (a, b, x) => {
		const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
		return t * t * (3 - 2 * t);
	};

	// 3 by 3 matrices, row by row
	const times = (a, b) =>
		a.map((_, i) => {
			const r = i - (i % 3);
			const c = i % 3;
			return a[r] * b[c] + a[r + 1] * b[c + 3] + a[r + 2] * b[c + 6];
		});
	const through = (m, [x, y]) => {
		const w = m[6] * x + m[7] * y + m[8];
		return [(m[0] * x + m[1] * y + m[2]) / w, (m[3] * x + m[4] * y + m[5]) / w];
	};
	// The one perspective change that carries four points to four others
	function bend(from, to) {
		const rows = from.flatMap(([x, y], i) => {
			const [u, v] = to[i];
			return [
				[x, y, 1, 0, 0, 0, -u * x, -u * y, u],
				[0, 0, 0, x, y, 1, -v * x, -v * y, v]
			];
		});
		for (let i = 0; i < 8; i++) {
			let best = i;
			for (let j = i; j < 8; j++) if (Math.abs(rows[j][i]) > Math.abs(rows[best][i])) best = j;
			[rows[i], rows[best]] = [rows[best], rows[i]];
			for (let j = 0; j < 8; j++) {
				if (j === i) continue;
				const f = rows[j][i] / rows[i][i];
				for (let k = i; k < 9; k++) rows[j][k] -= f * rows[i][k];
			}
		}
		return [...rows.map((r, i) => r[8] / r[i]), 1];
	}
	// Head for one small thing: center it first, then turn and close in on it
	function dive({ from, to, zoom }, t, u) {
		const middle = (q) => [0, 1].map((k) => q.reduce((sum, p) => sum + p[k], 0) / 4);
		const a = middle(from);
		const b = middle(to);
		const heading = (q) => Math.atan2((q[1][1] - q[0][1]) / RATIO, q[1][0] - q[0][0]);
		const angle = (heading(to) - heading(from)) * smooth(0.25, 0.85, t);
		const size = zoom ** t;
		const go = zoom > 1 ? 1 - (1 - u) ** 3 : u;
		const cos = Math.cos(angle) * size;
		const sin = Math.sin(angle) * size;
		return from.map(([px, py]) => {
			const x = px - a[0];
			const y = (py - a[1]) / RATIO;
			return [
				a[0] + (b[0] - a[0]) * go + x * cos - y * sin,
				a[1] + (b[1] - a[1]) * go + (x * sin + y * cos) * RATIO
			];
		});
	}
	const zoomed = ([x, y], z) => [z, 0, x * (1 - z), 0, z, y * (1 - z), 0, 0, 1];
	const SAME = [1, 0, 0, 0, 1, 0, 0, 0, 1];

	const vertex = `#version 300 es
		in vec2 a; void main() { gl_Position = vec4(a, 0., 1.); }`;
	const fragment = `#version 300 es
		precision highp float;
		uniform vec2 size;
		uniform sampler2D texA, texB;
		uniform mat3 toA, toB;   // from the screen to each photo
		uniform float blend, away, cloud, drift, lift, seam;
		uniform vec3 tint;
		out vec4 color;

		float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.545); }
		float noise(vec2 p) {
			vec2 i = floor(p), f = fract(p);
			f = f * f * (3. - 2. * f);
			return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
		}
		float puff(vec2 p) {
			float v = 0., k = .5;
			for (int i = 0; i < 5; i++) { v += noise(p) * k; p = mat2(1.6, 1.2, -1.2, 1.6) * p; k *= .5; }
			return v;
		}
		// How far inside the photo, negative outside
		float inside(vec2 p) { vec2 d = min(p, 1. - p); return min(d.x, d.y); }

		void main() {
			vec2 at = vec2(gl_FragCoord.x, size.y + lift - gl_FragCoord.y) / size;
			vec3 a = toA * vec3(at, 1.), b = toB * vec3(at, 1.);
			vec2 ua = a.xy / a.z, ub = b.xy / b.z;
			vec3 ca = texture(texA, clamp(ua, 0., 1.)).rgb;
			float k = 0.;
			if (away > 0.) {
				float ia = a.z > 0. ? inside(ua) : -1., ib = b.z > 0. ? inside(ub) : -1.;
				float soft = .5 * (1. - away) + .0001;
				k = blend * smoothstep(0., soft, ib);
				// Past the edge of the first photo, only the second has anything to show
				float edge = seam * min(away * 3., 1.) + .0001;
				k = max(k, smoothstep(edge, 0., ia) * step(0., ib));
			}
			vec3 c = mix(ca, texture(texB, clamp(ub, 0., 1.)).rgb, k);
			if (cloud > 0.) {
				vec2 p = (at - .5) * vec2(size.x / size.y, 1.) / (1. + drift * 1.6);
				float near = puff(p * 2.6 + 7.) * .62 + puff(p * 6.5 + drift + 30.) * .38;
				float cover = smoothstep(.72 - cloud * .8, 1. - cloud * .8, near);
				float shade = .8 + .3 * puff(p * 3.4 + 3.);
				c = mix(c, tint * shade, cover);
			}
			color = vec4(c, 1.);
		}`;

	onMount(() => {
		const gl = canvas.getContext('webgl2', { alpha: false, antialias: false });
		if (!gl) return onfail();
		const program = gl.createProgram();
		for (const [type, source] of [
			[gl.VERTEX_SHADER, vertex],
			[gl.FRAGMENT_SHADER, fragment]
		]) {
			const shader = gl.createShader(type);
			gl.shaderSource(shader, source);
			gl.compileShader(shader);
			gl.attachShader(program, shader);
		}
		gl.linkProgram(program);
		if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
			console.error(gl.getProgramInfoLog(program));
			return onfail();
		}
		gl.useProgram(program);
		gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
		gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
		const a = gl.getAttribLocation(program, 'a');
		gl.enableVertexAttribArray(a);
		gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
		const at = Object.fromEntries(
			[
				'size',
				'texA',
				'texB',
				'toA',
				'toB',
				'blend',
				'away',
				'cloud',
				'drift',
				'tint',
				'lift',
				'seam'
			].map((n) => [n, gl.getUniformLocation(program, n)])
		);
		gl.uniform1i(at.texB, 1);

		// Small copies first so the whole flight works at once, then the sharp ones in order
		let gone = false;
		const textures = [];
		async function load(i, name) {
			const img = new Image();
			img.src = photo(name);
			try {
				await img.decode();
				const bitmap = await createImageBitmap(img);
				if (gone) return;
				const texture = gl.createTexture();
				gl.activeTexture(gl.TEXTURE2);
				gl.bindTexture(gl.TEXTURE_2D, texture);
				gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bitmap);
				bitmap.close();
				gl.generateMipmap(gl.TEXTURE_2D);
				gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
				gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
				gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
				if (textures[i]) gl.deleteTexture(textures[i]);
				textures[i] = texture;
				dirty = true;
			} catch {
				// Keep whatever copy is there already
			}
		}
		(async () => {
			await load(0, frames[0].name);
			await Promise.all(frames.map((f, i) => i && load(i, `${f.name}-small`)));
			for (let i = 1; i < frames.length && !gone; i++) await load(i, frames[i].name);
		})();

		function draw() {
			const wide = canvas.clientWidth;
			const all = canvas.clientHeight;
			const high = Math.round(all * view.share - view.top);
			const ratio = Math.min(devicePixelRatio, 2, 2200 / wide);
			const w = Math.round(wide * ratio);
			const h = Math.round(all * ratio);
			const tallest = Math.round(high * ratio);
			const below = h - tallest - Math.round(view.top * ratio);
			if (canvas.width !== w || canvas.height !== h) {
				canvas.width = w;
				canvas.height = h;
			}
			const i = Math.min(frames.length - 1, Math.floor(view.s));
			const t = view.s - i;
			const step = frames[i].next ?? {};
			// With a wisp, arrive while still inside the cloud
			const reach = step.wisp ? Math.min(1, t / 0.8) : t;
			const f = frames[i];
			const n = t > 0 ? frames[i + 1] : f;
			if (!textures[i] || !textures[t > 0 ? i + 1 : i]) return false;

			// Even speed for the eye: each moment multiplies the size by the same amount
			const z = step.zoom ?? 1;
			const u = Math.abs(z - 1) < 0.01 ? reach : (z ** reach - 1) / (z - 1);
			const follow = step.late && z > 1 ? 1 - (1 - u) ** 3 : u;
			const focus = f.focus.map((v, k) => v + (n.focus[k] - v) * follow);

			// Screen to photo: fill the screen around the focus, then zoom and tilt about it
			const full = Math.max(wide, high * RATIO);
			const tall = full / RATIO;
			const mid = [
				focus[0] + ((0.5 - focus[0]) * wide) / full,
				focus[1] + ((0.5 - focus[1]) * high) / tall
			];
			const cos = Math.cos(view.turn) / view.zoom;
			const sin = Math.sin(view.turn) / view.zoom;
			const sx = wide / full;
			const sy = high / tall;
			const camera = [
				cos * sx,
				(-sin * sy) / RATIO,
				mid[0] - (cos * sx) / 2 + (sin * sy) / RATIO / 2,
				sin * sx * RATIO,
				cos * sy,
				mid[1] - (sin * sx * RATIO) / 2 - (cos * sy) / 2,
				0,
				0,
				1
			];

			let toA = SAME;
			let toB = SAME;
			let fromA = SAME;
			let fromB = SAME;
			let blend = 0;
			let cloud = 0;
			if (t > 0 && step.cloud) {
				toA = zoomed(focus, 1 / (1 + t * 0.7));
				toB = zoomed(focus, 1 / (1.45 - t * 0.45));
				blend = t < 0.5 ? 0 : 1;
				cloud = 1 - Math.abs(t - 0.5) * 2;
			} else if (t > 0) {
				const now = step.late
					? dive(step, reach, u)
					: step.from.map((p, k) => p.map((v, c) => v + (step.to[k][c] - v) * u));
				toA = bend(now, step.from);
				toB = bend(now, step.to);
				fromA = bend(step.from, now);
				fromB = bend(step.to, now);
				blend = step.late
					? z > 1
						? smooth(0.6, 0.76, t)
						: smooth(0.12, 0.6, t)
					: smooth(0.2, 0.8, t);
				// A wisp of cloud where two very different views meet
				if (step.wisp) cloud = 0.75 * (1 - smooth(0.05, 0.27, Math.abs(t - 0.72)));
			}

			gl.viewport(0, 0, w, h);
			gl.clearColor(0.043, 0.2, 0.275, 1);
			gl.clear(gl.COLOR_BUFFER_BIT);
			gl.viewport(0, below, w, tallest);
			gl.uniform1f(at.lift, below);
			gl.activeTexture(gl.TEXTURE0);
			gl.bindTexture(gl.TEXTURE_2D, textures[i]);
			gl.activeTexture(gl.TEXTURE1);
			gl.bindTexture(gl.TEXTURE_2D, textures[t > 0 ? i + 1 : i]);
			gl.uniform2f(at.size, w, tallest);
			gl.uniformMatrix3fv(at.toA, true, times(toA, camera));
			gl.uniformMatrix3fv(at.toB, true, times(toB, camera));
			gl.uniform1f(at.blend, blend);
			gl.uniform1f(at.away, step.cloud ? (blend ? 1 : 0) : t);
			gl.uniform1f(at.cloud, cloud);
			gl.uniform1f(at.drift, t);
			gl.uniform1f(at.seam, step.wisp ? 0 : 0.3);
			gl.uniform3fv(at.tint, step.cloud ?? step.wisp ?? [1, 1, 1]);
			gl.drawArrays(gl.TRIANGLES, 0, 3);

			// Keep each label on its building
			const [ca, cb, cx, cc, cd, cy] = camera;
			const det = ca * cd - cb * cc;
			labels = pins.map((pin) => {
				const p = pin.at[i];
				const q = t > 0 ? pin.at[i + 1] : p;
				const steady = t === 0 || (!step.cloud && !step.late);
				const from = p && through(fromA, p);
				const to = q && (t > 0 ? through(fromB, q) : from);
				const spot = steady && from && to && from.map((v, k) => v + (to[k] - v) * u);
				if (!spot) return { ...pin, shown: false, x: -999, y: 0 };
				const dx = spot[0] - cx;
				const dy = spot[1] - cy;
				const x = ((cd * dx - cb * dy) / det) * wide;
				const y = ((ca * dy - cc * dx) / det) * high + view.top;
				return {
					...pin,
					x,
					y,
					shown: x > 20 && x < wide - 130 && y > 150 && y < view.top + high - 20
				};
			});
			return true;
		}

		let frame;
		const loop = () => {
			if (dirty && draw()) {
				dirty = false;
				drawn = true;
			}
			frame = requestAnimationFrame(loop);
		};
		loop();
		const resize = new ResizeObserver(() => (dirty = true));
		resize.observe(canvas);
		const lost = (e) => {
			e.preventDefault();
			onfail();
		};
		canvas.addEventListener('webglcontextlost', lost);
		return () => {
			gone = true;
			cancelAnimationFrame(frame);
			resize.disconnect();
			canvas.removeEventListener('webglcontextlost', lost);
			gl.getExtension('WEBGL_lose_context')?.loseContext();
		};
	});
</script>

<canvas bind:this={canvas} style:opacity={drawn ? 1 : 0} aria-hidden="true"></canvas>
{#each labels as l (l.id)}
	<button
		type="button"
		class:shown={l.shown}
		style:transform="translate({l.x}px, {l.y}px)"
		onclick={() => onpin(l.id)}><span>{l.label}</span></button
	>
{/each}

<style>
	canvas {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
	}
	button {
		position: absolute;
		top: 0;
		left: 0;
		width: 0;
		height: 0;
		visibility: hidden;
		opacity: 0;
		transition:
			opacity 0.25s,
			visibility 0.25s;
	}
	button.shown {
		visibility: visible;
		opacity: 1;
	}
	/* A flag planted on the roof */
	span {
		position: absolute;
		bottom: 2.4rem;
		left: 0;
		padding: 0.35rem 0.8rem;
		background: #fff;
		color: #0b3346;
		font-size: 0.95rem;
		font-weight: 700;
		white-space: nowrap;
	}
	span::after {
		content: '';
		position: absolute;
		top: 100%;
		left: 0;
		width: 2px;
		height: 2.4rem;
		background: #fff;
	}
	button:hover span {
		background: #ffd23f;
	}
	button:focus-visible span {
		outline: 3px solid #ffd23f;
		outline-offset: 3px;
	}
</style>
