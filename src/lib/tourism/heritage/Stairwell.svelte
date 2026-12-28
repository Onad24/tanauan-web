<script>
	/**
	 * The inside of a round stone tower, drawn on a canvas. `set(s, side)` puts the viewer at
	 * height s (0 is the first window, 1 the second, and so on; past the last is open sky).
	 * `side` runs from -1 to 1 and places the window left or right of center on wide screens.
	 */
	import { onMount } from 'svelte';

	let { images = [], onfail } = $props();

	let canvas;
	let view = { s: -0.45, side: 1 };
	let dirty = true;
	// Until the first frame the canvas would be black, so the color behind it shows instead
	let drawn = $state(false);

	export function set(s, side) {
		view = { s, side };
		dirty = true;
	}

	const vertex = 'attribute vec2 a; void main() { gl_Position = vec4(a, 0., 1.); }';
	const fragment = `
		precision highp float;
		uniform vec2 size;     // canvas, in pixels
		uniform vec2 middle;   // where straight ahead lands, in pixels from top left
		uniform float focal;   // pixels per unit at distance 1
		uniform float s, count;
		uniform sampler2D tex0, tex1;
		uniform vec3 pic0, pic1; // width over height (0 when closed), focus, unused

		const float TURN = 1.75;  // angle between windows
		const float RISE = 1.5;   // height between windows
		const float BACK = .45;   // the viewer stands this far behind the center
		const float HALF = .34;   // half the width of a window

		float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.545); }
		float noise(vec2 p) {
			vec2 i = floor(p), f = fract(p);
			f = f * f * (3. - 2. * f);
			return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
		}
		float fbm(vec2 p) { return noise(p) * .55 + noise(p * 2.7) * .3 + noise(p * 7.1) * .15; }

		// Distance to the edge of an arched opening, negative inside
		float arch(vec2 p) {
			return p.y > .25 ? length(vec2(p.x, p.y - .25)) - HALF : max(abs(p.x) - HALF, -.5 - p.y);
		}
		// Coursed blocks: brightness, with mortar between
		float blocks(vec2 p, float px) {
			p += (vec2(noise(p * 11.), noise(p * 11. + 40.)) - .5) * .014;
			float row = floor(p.y / .135);
			vec2 q = vec2(p.x / .33 + hash(vec2(row, 3.)), p.y / .135);
			vec2 id = floor(q), f = fract(q);
			vec2 edge = min(f, 1. - f) * vec2(.33, .135);
			float d = min(edge.x, edge.y);
			float tone = .84 + .26 * hash(id + 5.);
			// Coral stone: pitted and grainy
			float pits = smoothstep(.55, .95, noise(p * 60.)) * .3 + smoothstep(.5, 1., fbm(p * 21. + 9.)) * .3;
			float grain = .86 + .3 * noise(p * 130.);
			return tone * grain * (1. - pits) * mix(.55, 1., smoothstep(.0015, .0045 + px, d)) * mix(.88, 1., smoothstep(0., .016, d));
		}
		vec3 sky(float y) {
			return mix(vec3(.98, .78, .50), mix(vec3(.56, .66, .78), vec3(.13, .24, .43), smoothstep(.35, 1.1, y)), smoothstep(-.1, .45, y));
		}
		vec3 capiz(vec2 p, float px) {
			vec2 q = p / .113, f = fract(q), id = floor(q);
			float d = min(min(f.x, 1. - f.x), min(f.y, 1. - f.y)) * .113;
			float shell = .78 + .16 * hash(id) + .1 * fbm(p * 26. + id * 7.);
			vec3 c = vec3(1., .86, .62) * shell * (.72 + .4 * smoothstep(-.6, .6, p.y));
			c = mix(vec3(.17, .10, .06), c, smoothstep(.008, .011 + px, d));
			return mix(vec3(.13, .075, .045), c, smoothstep(.014, .018 + px, abs(p.x)));
		}

		void main() {
			vec2 at = vec2(gl_FragCoord.x, size.y - gl_FragCoord.y);
			vec2 r = (at - middle) / focal;
			r.y = -r.y;
			float yaw = s * TURN, eye = s * RISE;

			// Where this line of sight meets the round wall
			float a = r.x * r.x + 1.;
			float t = (BACK + sqrt(BACK * BACK - a * (BACK * BACK - 1.))) / a;
			vec2 hit = vec2(t * r.x, t - BACK);
			float angle = yaw + atan(hit.x, hit.y);
			float y = eye + t * r.y;
			float px = t / focal;

			float top = (count - 1.) * RISE + 1.12;
			if (y > top) {
				gl_FragColor = vec4(sky(r.y + .28), 1.);
				return;
			}

			float first = clamp(floor(s), 0., count - 2.);
			vec3 light = vec3(0.);
			vec3 opening = vec3(-1.);
			float frame = 1.;
			vec2 ring = vec2(0.);
			for (int n = 0; n < 2; n++) {
				float k = first + float(n);
				float turn = angle - k * TURN;
				if (abs(turn) > 1.5) continue;
				vec2 p = vec2(sin(turn), y - k * RISE);
				float d = arch(p);
				vec3 pic = n == 0 ? pic0 : pic1;
				// Late sun comes through and warms the stones around it
				float reach = exp(-max(d, 0.) * 2.6);
				light += (pic.x > 0. ? vec3(1., .80, .56) : vec3(1., .74, .42)) * reach * 1.15 * smoothstep(1.5, .9, abs(turn));
				if (d > 0.) {
					if (d < frame) { frame = d; ring = p; }
					continue;
				}

				// Through the thickness of the wall
				float c = cos(yaw - k * TURN), z = sin(yaw - k * TURN);
				vec3 o = vec3(-BACK * z, eye - k * RISE, -BACK * c);
				vec3 dir = vec3(r.x * c + z, r.y, c - r.x * z);
				if (dir.z < .02) continue;
				vec3 out1 = o + dir * (1.24 - o.z) / dir.z;
				float gone = arch(out1.xy);
				if (gone < 0.) {
					if (pic.x <= 0.) opening = capiz(out1.xy, px);
					else {
						vec3 far = o + dir * (2.3 - o.z) / dir.z;
						vec2 uv = vec2(pic.y + far.x / (1.95 * pic.x), .5 - (far.y + .02) / 1.95);
						uv = 1. - abs(1. - mod(uv, 2.));
						opening = (n == 0 ? texture2D(tex0, uv) : texture2D(tex1, uv)).rgb;
					}
					opening *= mix(.55, 1., smoothstep(0., .05, -gone));
				} else {
					float along = out1.y > .25 ? atan(out1.x, out1.y - .25) * HALF : out1.y < -.5 && abs(out1.x) < HALF ? out1.x + .085 : out1.y;
					float cut = abs(fract(along / .17) - .5) * .17;
					float grain = (.7 + .34 * fbm(vec2(along, gone) * 42.) + .12 * fbm(vec2(along, gone) * 160.))
						* mix(.7, 1., smoothstep(.0, .004 + px, .085 - cut));
					opening = vec3(.90, .77, .60) * grain * mix(.95, .45, smoothstep(0., .4, gone));
				}
			}
			if (opening.x >= 0.) { gl_FragColor = vec4(opening, 1.); return; }

			vec2 w = vec2(angle, y);
			float stone = blocks(w, px) * (.72 + .5 * fbm(w * vec2(5., 9.)));
			// A smooth ring of cut stones around each window
			if (frame < .085) {
				float along = ring.y > .25 ? atan(ring.x, ring.y - .25) * .4 : ring.y;
				float cut = abs(fract(along / .17) - .5) * .17;
				stone = (.86 + .16 * noise(w * 120.) + .14 * noise(w * 24.)) * mix(.5, 1., smoothstep(0., .008, min(frame, .085 - frame)));
				stone *= mix(.62, 1., smoothstep(.0, .003 + px, .085 - cut));
			}

			// The stair winds up just under the windows
			float step = .175;
			float slope = RISE / TURN;
			float n = floor(angle / step);
			float tread = n * step * slope - .60;
			float under = angle * slope - .60 - .30;
			float shade = 1.;
			if (y < tread && y > under) {
				float drop = tread - y;
				stone = (.8 + .2 * noise(w * 120.) + .16 * fbm(w * 14.)) * mix(1.35, .72, smoothstep(.0, .035, drop));
				stone *= mix(.6, 1., smoothstep(.0, .012, abs(fract(angle / step) - .5) * -step + step * .5));
			} else if (y <= under) shade = mix(.35, 1., smoothstep(0., .55, under - y));

			vec3 cool = vec3(.20, .25, .34);
			vec3 c = vec3(.80, .80, .80) * stone * shade * (cool + light * .62);
			c *= mix(1., .45, smoothstep(.55, 1.5, abs(hit.x) + .25 * abs(r.y)));
			// Dark at the door, brighter near the open top
			c *= smoothstep(-.5, 0., s);
			c += vec3(.12, .13, .13) * stone * smoothstep(1.6, 0., top - y);
			gl_FragColor = vec4(c, 1.);
		}`;

	function painter() {
		const gl =
			canvas.getContext('webgl2', { antialias: false, alpha: false }) ??
			canvas.getContext('webgl', { antialias: false, alpha: false });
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
		if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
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
				if ('texStorage2D' in gl) {
					gl.generateMipmap(gl.TEXTURE_2D);
					gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
				} else gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
				textures.set(img, tex);
			}
			return textures.get(img);
		}

		return {
			/** False while a photo it needs is still loading, so it is drawn again. */
			draw(w, h, ratio) {
				const { s, side } = view;
				const wide = w >= 900;
				let ready = true;
				const first = Math.max(0, Math.min(images.length - 2, Math.floor(s)));
				[0, 1].forEach((slot) => {
					const { img, focus } = images[first + slot];
					gl.uniform1i(u('tex' + slot), slot);
					const loaded = img?.complete && img.naturalWidth;
					if (img && !loaded) ready = false;
					gl.uniform3f(
						u('pic' + slot),
						loaded ? img.naturalWidth / img.naturalHeight : 0,
						focus ?? 0.5,
						0
					);
					if (!loaded) return;
					gl.activeTexture(gl.TEXTURE0 + slot);
					gl.bindTexture(gl.TEXTURE_2D, texture(img));
				});
				gl.viewport(0, 0, canvas.width, canvas.height);
				gl.uniform2f(u('size'), w * ratio, h * ratio);
				const x = wide ? 0.5 + 0.22 * side : 0.5;
				gl.uniform2f(u('middle'), x * w * ratio, (wide ? 0.55 : 0.32) * h * ratio);
				const focal = wide ? Math.min(0.98 * h, 0.86 * w) : 0.5 * h;
				gl.uniform1f(u('focal'), focal * ratio);
				gl.uniform1f(u('s'), s);
				gl.uniform1f(u('count'), images.length);
				gl.drawArrays(gl.TRIANGLES, 0, 3);
				return ready;
			},
			destroy: () => gl.getExtension('WEBGL_lose_context')?.loseContext()
		};
	}

	onMount(() => {
		const paint = painter();
		if (!paint) return onfail?.();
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
			if (dirty && w && h && images.length > 1) {
				if (paint.draw(w, h, ratio)) dirty = false;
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
			paint.destroy();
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
