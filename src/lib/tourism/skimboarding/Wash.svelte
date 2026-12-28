<script>
	/**
	 * Full-bleed canvas where a wave washes one photo away and leaves the next.
	 * Call `set(from, to, t)`; t runs 0 to 1. A shot is
	 * { img: HTMLImageElement } or { color: [r, g, b] }, plus an optional camera:
	 * focus [x, y] of the subject, place [x, y] on screen, zoom [start, end], tilt in degrees.
	 * Photos need crossorigin="anonymous" because they are drawn with WebGL.
	 */
	import { onMount } from 'svelte';

	let { shots = [], angle = -14 } = $props();

	let canvas;
	let state = { from: 0, to: 0, t: 0, cam: [] };
	let dirty = true;

	export function set(from, to, t, cam = []) {
		state = { from, to, t, cam };
		dirty = true;
	}

	$effect(() => {
		shots;
		dirty = true;
	});

	const lerp = (a, b, k) => a + (b - a) * k;
	const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

	/** Where a photo sits so its subject lands on `place` and no edge ever shows. */
	function frameShot(shot, w, h, cam = 0) {
		const { naturalWidth: nw, naturalHeight: nh } = shot.img;
		const [fx, fy] = shot.focus ?? [0.5, 0.5];
		const [px, py] = (w < h ? shot.placeNarrow : shot.place) ?? [0.5, 0.5];
		const [z0, z1] = shot.zoom ?? [1, 1];
		const a = ((shot.tilt ?? 0) * Math.PI) / 180;
		const c = Math.abs(Math.cos(a));
		const s = Math.abs(Math.sin(a));
		const bw = w * c + h * s;
		const bh = w * s + h * c;
		const scale = Math.max(bw / nw, bh / nh) * lerp(z0, z1, cam);
		const iw = nw * scale;
		const ih = nh * scale;
		const tx = (px - 0.5) * w;
		const ty = (py - 0.5) * h;
		return {
			a,
			iw,
			ih,
			x: clamp(tx * Math.cos(a) + ty * Math.sin(a) - fx * iw, bw / 2 - iw, -bw / 2),
			y: clamp(-tx * Math.sin(a) + ty * Math.cos(a) - fy * ih, bh / 2 - ih, -bh / 2)
		};
	}

	const vertex = 'attribute vec2 a; void main() { gl_Position = vec4(a, 0., 1.); }';
	const fragment = `
		precision highp float;
		uniform vec2 size;
		uniform float ratio, time, t, angle;
		uniform sampler2D texA, texB;
		uniform vec4 boxA, boxB, colorA, colorB;
		uniform float tiltA, tiltB;

		vec2 hash2(vec2 p) {
			p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
			return fract(sin(p) * 43758.5453);
		}
		float noise(vec2 p) {
			vec2 i = floor(p), f = fract(p);
			f = f * f * (3. - 2. * f);
			return mix(
				mix(hash2(i).x, hash2(i + vec2(1, 0)).x, f.x),
				mix(hash2(i + vec2(0, 1)).x, hash2(i + vec2(1, 1)).x, f.x), f.y);
		}
		float fbm(vec2 p) {
			float v = 0., k = .5;
			for (int i = 0; i < 4; i++) { v += k * noise(p); p = p * 2.03 + 17.; k *= .5; }
			return v;
		}
		// Walls between bubbles: 1 on a wall, 0 in the middle of a bubble
		float web(vec2 p) {
			vec2 i = floor(p), f = fract(p);
			float d1 = 8., d2 = 8.;
			for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
				vec2 g = vec2(float(x), float(y));
				vec2 o = hash2(i + g);
				o = .5 + .42 * sin(time * .5 + 6.283 * o);
				float d = length(g + o - f);
				if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) d2 = d;
			}
			return 1. - clamp((d2 - d1) * 1.25, 0., 1.);
		}
		mat2 turn(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
		vec3 shot(sampler2D tex, vec4 box, vec4 color, float tilt, vec2 p) {
			if (color.a > .5) return color.rgb;
			return texture2D(tex, (turn(tilt) * p - box.xy) / box.zw).rgb;
		}

		void main() {
			vec2 p = vec2(gl_FragCoord.x, size.y * ratio - gl_FragCoord.y) / ratio - size * .5;
			vec3 before = shot(texA, boxA, colorA, tiltA, p);
			if (t <= 0.) { gl_FragColor = vec4(before, 1.); return; }

			float k = clamp(max(size.x, size.y) / 1400., .5, 1.2);
			vec2 q = turn(angle) * p;
			vec2 span = vec2(
				size.x * abs(cos(angle)) + size.y * abs(sin(angle)), 0.) * .5;
			float front = mix(-span.x - 170. * k, span.x + 760. * k, t);
			vec2 n = q / k;
			float lip = front + k * (
				sin(n.y * .0048 + time * .5) * 70.
				+ (fbm(vec2(n.y * .006, time * .16)) - .5) * 230.
				+ (fbm(vec2(n.y * .022, time * .3 + 9.)) - .5) * 58.);
			float d = (lip - q.x) / k; // distance behind the wave's lip

			// Foam pattern rides with the wave, trailing a little behind it
			vec2 m = vec2(n.x - front / k * .72, n.y);
			vec2 bend = vec2(fbm(m * .011), fbm(m * .011 + 31.)) - .5;

			// Dry side: soft shadow under the lip and thrown spray
			if (d < 0.) {
				vec3 c = before * (1. - .2 * exp(d / 11.));
				vec2 cell = vec2(q.x - front * .9, q.y) / k / 15.;
				vec2 id = floor(cell), o = hash2(id);
				float far = clamp(-d / 170., 0., 1.);
				float on = step(o.x * o.y * 1.5 + .04, .34 * pow(1. - far, 2.6));
				float r = mix(.07, .34, o.y * o.y) * (1. - far * .5);
				float drop = on * smoothstep(r, r * .35, length(fract(cell) - .3 - o * .4));
				gl_FragColor = vec4(mix(c, vec3(1.), drop * .92), 1.);
				return;
			}

			// Wet side: the next photo seen through a thin moving sheet of water
			float wet = exp(-d / 210.);
			vec3 after = shot(texB, boxB, colorB, tiltB, p + bend * 95. * wet * k);
			vec3 water = mix(vec3(.27, .70, .69), vec3(.66, .90, .88), fbm(m * .02));
			vec3 c = mix(after, water, .62 * exp(-d / 150.));

			// Solid at the lip, breaking into lace, then thin threads, then gone
			float lace = max(web(m * vec2(.021, .015) + bend * 3.2),
				web(m * vec2(.055, .042) + bend * 5.) * .93);
			float cover = .98 * exp(-d / 80.) + .42 * exp(-d / 330.)
				+ (fbm(m * .013 + 5.) - .5) * .5 * exp(-d / 420.);
			float foam = smoothstep(1.02 - cover, 1.2 - cover, lace);
			foam *= smoothstep(620., 380., d);
			float relief = fbm(m * .022 + bend * 3.) - fbm(m * .022 + bend * 3. + vec2(.14, .2));
			vec3 white = vec3(.93, .985, .98) + relief * .6;
			c = mix(c, clamp(white, 0., 1.), clamp(foam, 0., 1.) * mix(.72, 1., exp(-d / 130.)));
			// Bright rolled edge
			c = mix(c, vec3(1.), .85 * smoothstep(22., 0., d));
			gl_FragColor = vec4(c, 1.);
		}`;

	function createPainter() {
		const gl = canvas.getContext('webgl', { antialias: false, alpha: false });
		if (!gl) return null;
		const program = gl.createProgram();
		for (const [type, source] of [
			[gl.VERTEX_SHADER, vertex],
			[gl.FRAGMENT_SHADER, fragment]
		]) {
			const shader = gl.createShader(type);
			gl.shaderSource(shader, source);
			gl.compileShader(shader);
			if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
				console.error(gl.getShaderInfoLog(shader));
				return null;
			}
			gl.attachShader(program, shader);
		}
		gl.linkProgram(program);
		gl.useProgram(program);
		gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
		gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
		const a = gl.getAttribLocation(program, 'a');
		gl.enableVertexAttribArray(a);
		gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);

		const where = {};
		const u = (name) => (where[name] ??= gl.getUniformLocation(program, name));
		const textures = new Map();

		function texture(img) {
			if (textures.has(img)) return textures.get(img);
			const tex = gl.createTexture();
			gl.bindTexture(gl.TEXTURE_2D, tex);
			gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
			gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
			gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
			gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
			textures.set(img, tex);
			return tex;
		}
		function bind(slot, shot, cam, w, h) {
			const name = slot ? 'B' : 'A';
			gl.uniform1i(u('tex' + name), slot);
			gl.uniform4f(u('color' + name), ...(shot.color ?? [0, 0, 0]), shot.color ? 1 : 0);
			if (shot.color) return;
			const tex = texture(shot.img);
			gl.activeTexture(gl.TEXTURE0 + slot);
			gl.bindTexture(gl.TEXTURE_2D, tex);
			const f = frameShot(shot, w, h, cam);
			gl.uniform4f(u('box' + name), f.x, f.y, f.iw, f.ih);
			gl.uniform1f(u('tilt' + name), f.a);
		}
		const ready = (shot) => shot && (shot.color || (shot.img?.complete && shot.img.naturalWidth));

		return {
			/** False while the photos it needs are still loading. */
			draw(w, h, ratio, now) {
				let { from, to, t, cam } = state;
				if (t >= 1) [from, t] = [to, 0];
				if (!ready(shots[from])) return false;
				if (t > 0 && !ready(shots[to])) t = 0;
				gl.viewport(0, 0, canvas.width, canvas.height);
				gl.uniform2f(u('size'), w, h);
				gl.uniform1f(u('ratio'), ratio);
				gl.uniform1f(u('time'), (now / 1000) % 1000);
				gl.uniform1f(u('t'), t);
				gl.uniform1f(u('angle'), (-angle * Math.PI) / 180);
				bind(0, shots[from], cam[from], w, h);
				bind(1, t > 0 ? shots[to] : shots[from], t > 0 ? cam[to] : cam[from], w, h);
				gl.drawArrays(gl.TRIANGLES, 0, 3);
				return true;
			},
			destroy: () => gl.getExtension('WEBGL_lose_context')?.loseContext()
		};
	}

	/** Without WebGL the photos still change, just without the water. */
	function createPlainPainter() {
		const ctx = canvas.getContext('2d');
		if (!ctx) return null;
		return {
			draw(w, h, ratio) {
				const i = state.t < 0.5 ? state.from : state.to;
				const shot = shots[i];
				if (!shot || (shot.img && !shot.img.naturalWidth)) return false;
				ctx.setTransform(ratio, 0, 0, ratio, (w * ratio) / 2, (h * ratio) / 2);
				if (shot.color) {
					ctx.fillStyle = `rgb(${shot.color.map((v) => v * 255).join(' ')})`;
					ctx.fillRect(-w / 2, -h / 2, w, h);
				} else {
					const f = frameShot(shot, w, h, state.cam[i]);
					ctx.rotate(f.a);
					ctx.drawImage(shot.img, f.x, f.y, f.iw, f.ih);
				}
				return true;
			},
			destroy() {}
		};
	}

	onMount(() => {
		const painter = createPainter() ?? createPlainPainter();
		if (!painter) return;
		let w = 0;
		let h = 0;
		let ratio = 1;
		let frame = 0;
		let visible = false;

		const sizeWatch = new ResizeObserver(() => {
			w = canvas.clientWidth;
			h = canvas.clientHeight;
			ratio = Math.min(window.devicePixelRatio || 1, w < 800 ? 1.5 : 1.25);
			canvas.width = Math.round(w * ratio);
			canvas.height = Math.round(h * ratio);
			dirty = true;
		});
		sizeWatch.observe(canvas);

		function loop(now) {
			frame = visible ? requestAnimationFrame(loop) : 0;
			// Only a passing wave needs redrawing every frame
			const moving = state.t > 0 && state.t < 1;
			if (w && h && (dirty || moving) && painter.draw(w, h, ratio, now)) dirty = false;
		}
		const seen = new IntersectionObserver(([entry]) => {
			visible = entry.isIntersecting;
			if (visible && !frame) frame = requestAnimationFrame(loop);
		});
		seen.observe(canvas);

		return () => {
			visible = false;
			cancelAnimationFrame(frame);
			sizeWatch.disconnect();
			seen.disconnect();
			painter.destroy();
		};
	});
</script>

<canvas bind:this={canvas} aria-hidden="true"></canvas>

<style>
	canvas {
		display: block;
		width: 100%;
		height: 100%;
	}
</style>
