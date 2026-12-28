<script>
	/**
	 * Full-bleed canvas where strips weave over one scene, like a banig, and settle as the next.
	 * Call `set(from, to, t)`; t runs 0 to 1. A scene is { panel: '#rrggbb', img } or, without an
	 * img, { panel, mat: true } for the finished mat, or just { panel } for a plain table.
	 */
	import { onMount } from 'svelte';

	let { scenes = [] } = $props();

	let canvas;
	let view = { from: 0, to: 0, t: 0 };
	let dirty = true;
	// Until the first frame the canvas would be black, so the color behind it shows instead
	let drawn = $state(false);

	export function set(from, to, t) {
		view = { from, to, t };
		dirty = true;
	}
	$effect(() => {
		scenes;
		dirty = true;
	});

	const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);

	const vertex = 'attribute vec2 a; void main() { gl_Position = vec4(a, 0., 1.); }';
	const fragment = `
		precision highp float;
		uniform vec2 size;
		uniform float ratio, t, cell;
		uniform vec4 area; // where the photo sits: x, y, width, height
		uniform sampler2D texA, texB;
		uniform vec4 boxA, boxB; // cover fit: offset, scale
		uniform vec3 panelA, panelB;
		uniform float kindA, kindB; // 0 plain, 1 photo, 2 mat

		float hash(float n) { return fract(sin(n * 91.345) * 47453.545); }

		vec3 straw(float n) { return mix(vec3(.93, .74, .38), vec3(.84, .60, .24), hash(n)); }
		// Dyed strips repeat outward from the middle, which draws the diamonds
		vec3 weftDye(float i) {
			float k = mod(abs(i + .5), 8.);
			if (k < 1.) return vec3(.77, .12, .16);
			if (k < 2.) return vec3(.95, .70, .16);
			if (k < 3.) return vec3(.77, .12, .16);
			if (k > 5. && k < 6.) return vec3(.07, .42, .27);
			return straw(i);
		}
		vec3 warpDye(float i) {
			float k = mod(abs(i + .5), 8.);
			if (k < 1.) return vec3(.07, .42, .27);
			if (k < 2.) return vec3(.95, .70, .16);
			if (k < 3.) return vec3(.07, .42, .27);
			if (k > 5. && k < 6.) return vec3(.55, .10, .36);
			return straw(i + 40.);
		}
		// One strip: fine fibers, rounded across, dipping under its neighbors at both ends
		vec3 strip(vec3 dye, float across, float along, float id, float flatness) {
			float fiber = .9 + .16 * hash(floor(across * 17.) + id * 31.);
			float round = .62 + .4 * pow(sin(3.1416 * clamp(across, .0, 1.)), .45);
			float dip = .66 + .36 * pow(sin(3.1416 * clamp(along, 0., 1.)), .55);
			return dye * mix(fiber * round * dip, 1., flatness);
		}
		mat2 turn = mat2(.7071, -.7071, .7071, .7071);

		vec3 woven(vec2 p) {
			vec2 q = turn * p / cell, i = floor(q), f = fract(q);
			return mod(i.x + i.y, 2.) < 1.
				? strip(weftDye(i.y), f.y, f.x, i.y, 0.)
				: strip(warpDye(i.x), f.x, f.y, i.x + 70., 0.);
		}
		vec3 scene(sampler2D tex, vec4 box, vec3 panel, float kind, vec2 px) {
			vec2 u = (px - area.xy) / area.zw;
			if (kind < .5 || u.x < 0. || u.y < 0. || u.x > 1. || u.y > 1.) return panel;
			if (kind > 1.5) return woven(px - area.xy - area.zw * .5);
			return texture2D(tex, box.xy + u * box.zw).rgb;
		}

		void main() {
			vec2 px = vec2(gl_FragCoord.x, size.y * ratio - gl_FragCoord.y) / ratio;
			vec3 before = scene(texA, boxA, panelA, kindA, px);
			if (t <= 0.) { gl_FragColor = vec4(before, 1.); return; }
			vec3 after = scene(texB, boxB, panelB, kindB, px);

			vec2 p = px - size * .5;
			vec2 q = turn * p / cell, i = floor(q), f = fract(q);
			float R = (size.x + size.y) * .36 / cell + 1.;

			// Strips arrive one by one from alternating sides
			float wd = mod(i.y, 2.) * 2. - 1., vd = mod(i.x, 2.) * 2. - 1.;
			float weftEnd = mix(-R, R, clamp((t - hash(i.y + 3.) * .2) / .5, 0., 1.));
			float warpEnd = mix(-R, R, clamp((t - .16 - hash(i.x + 9.) * .2) / .5, 0., 1.));
			float weftIn = step(q.x * wd, weftEnd), warpIn = step(q.y * vd, warpEnd);

			float settle = smoothstep(.72, 1., t);
			float show = smoothstep(.5, .92, t);
			vec3 weft = strip(mix(weftDye(i.y), after, show), f.y, f.x, i.y, settle);
			vec3 warp = strip(mix(warpDye(i.x), after, show), f.x, f.y, i.x + 70., settle);

			vec3 c = before * (1. - .25 * smoothstep(0., .4, t));
			if (mod(i.x + i.y, 2.) < 1.) c = weftIn > .5 ? weft : warpIn > .5 ? warp * .8 : c;
			else c = warpIn > .5 ? warp : weftIn > .5 ? weft * .8 : c;
			gl_FragColor = vec4(c, 1.);
		}`;

	/** The panel is on the left on wide screens and below the photo on narrow ones. */
	const photoArea = (w, h) => (w >= 900 ? [w * 0.4, 0, w * 0.6, h] : [0, 0, w, h * 0.46]);

	function glPainter() {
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
			if (!textures.has(img)) {
				const tex = gl.createTexture();
				gl.bindTexture(gl.TEXTURE_2D, tex);
				gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
				gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
				gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
				gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
				textures.set(img, tex);
			}
			return textures.get(img);
		}
		function bind(slot, s, area) {
			const name = 'AB'[slot];
			const loaded = s.img?.complete && s.img.naturalWidth;
			gl.uniform1i(u('tex' + name), slot);
			gl.uniform3f(u('panel' + name), ...rgb(s.panel));
			gl.uniform1f(u('kind' + name), loaded ? 1 : s.mat ? 2 : 0);
			if (!loaded) return !s.img;
			const tex = texture(s.img);
			gl.activeTexture(gl.TEXTURE0 + slot);
			gl.bindTexture(gl.TEXTURE_2D, tex);
			const fit = area[2] / area[3] / (s.img.naturalWidth / s.img.naturalHeight);
			const bw = Math.min(1, fit);
			const bh = Math.min(1, 1 / fit);
			const [fx, fy] = s.focus ?? [0.5, 0.5];
			gl.uniform4f(u('box' + name), (1 - bw) * fx, (1 - bh) * fy, bw, bh);
			return true;
		}
		return {
			/** False while a photo it needs is still loading, so it is drawn again. */
			draw(w, h, ratio) {
				let { from, to, t } = view;
				if (t >= 1) [from, t] = [to, 0];
				const area = photoArea(w, h);
				gl.viewport(0, 0, canvas.width, canvas.height);
				gl.uniform2f(u('size'), w, h);
				gl.uniform1f(u('ratio'), ratio);
				gl.uniform1f(u('t'), t);
				gl.uniform1f(u('cell'), Math.max(34, Math.min(w, h) / 13));
				gl.uniform4f(u('area'), ...area);
				const a = bind(0, scenes[from], area);
				const b = bind(1, scenes[t > 0 ? to : from], area);
				gl.drawArrays(gl.TRIANGLES, 0, 3);
				return a && b;
			},
			destroy: () => gl.getExtension('WEBGL_lose_context')?.loseContext()
		};
	}

	/** Without WebGL the scenes simply switch. */
	function plainPainter() {
		const ctx = canvas.getContext('2d');
		return {
			draw(w, h, ratio) {
				const s = scenes[view.t < 0.5 ? view.from : view.to];
				const [x, y, aw, ah] = photoArea(w, h);
				ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
				ctx.fillStyle = s.panel;
				ctx.fillRect(0, 0, w, h);
				if (!s.img) return true;
				if (!s.img.naturalWidth) return false;
				const k = Math.max(aw / s.img.naturalWidth, ah / s.img.naturalHeight);
				const [sw, sh] = [aw / k, ah / k];
				ctx.drawImage(
					s.img,
					(s.img.naturalWidth - sw) / 2,
					(s.img.naturalHeight - sh) / 2,
					sw,
					sh,
					x,
					y,
					aw,
					ah
				);
				return true;
			},
			destroy() {}
		};
	}

	onMount(() => {
		const painter = glPainter() ?? plainPainter();
		let w = 0;
		let h = 0;
		let ratio = 1;
		let frame = 0;
		let visible = false;
		const sizeWatch = new ResizeObserver(() => {
			w = canvas.clientWidth;
			h = canvas.clientHeight;
			ratio = Math.min(window.devicePixelRatio || 1, 1.5);
			canvas.width = Math.round(w * ratio);
			canvas.height = Math.round(h * ratio);
			dirty = true;
		});
		sizeWatch.observe(canvas);
		function loop() {
			frame = visible ? requestAnimationFrame(loop) : 0;
			if (dirty && w && h && scenes.length) {
				if (painter.draw(w, h, ratio)) dirty = false;
				drawn = true;
			}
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

<canvas bind:this={canvas} style:opacity={drawn ? 1 : 0} aria-hidden="true"></canvas>

<style>
	canvas {
		display: block;
		width: 100%;
		height: 100%;
	}
</style>
