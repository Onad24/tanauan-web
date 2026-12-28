/**
 * Draws the hero photos and lets one time of day turn into the next.
 * The brightest parts of the next photo arrive first, spreading from where its light comes from,
 * so dawn opens out of the sun and the night lights switch on before the sky goes dark.
 */
const VERTEX = `#version 300 es
in vec2 position;
out vec2 uv;
void main() {
	uv = position * 0.5 + 0.5;
	gl_Position = vec4(position, 0.0, 1.0);
}`;

const FRAGMENT = `#version 300 es
precision highp float;
in vec2 uv;
out vec4 color;
uniform sampler2D now, next;
uniform vec2 frame, nowSize, nextSize, pointer, source;
uniform vec3 glow;
uniform vec4 life; // sea and lights of the current photo, then of the next one
uniform float progress, time, byLight, travel;

float hash(vec2 p) {
	return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float drift(vec2 p) {
	vec2 i = floor(p), f = fract(p);
	f = f * f * (3.0 - 2.0 * f);
	return mix(
		mix(hash(i), hash(i + vec2(1, 0)), f.x),
		mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x),
		f.y
	);
}

// Same crop as CSS object-fit: cover, with a little spare edge for the camera movement
vec2 place(vec2 p, vec2 size, float zoom) {
	float a = frame.x / frame.y, b = size.x / size.y;
	vec2 fit = a > b ? vec2(1.0, b / a) : vec2(a / b, 1.0);
	// The ground is nearer than the horizon, so it moves more
	vec2 lean = pointer * mix(0.014, 0.003, p.y);
	return (p - 0.5) * fit / zoom + 0.5 + lean;
}

vec3 photo(sampler2D image, vec2 p, vec2 size, float zoom, vec2 alive) {
	vec2 q = place(p, size, zoom);
	float sea = alive.x * smoothstep(0.46, 0.52, q.y) * (1.0 - smoothstep(0.62, 0.665, q.y));
	q.x += sea * sin(q.y * 420.0 + time * 1.6) * 0.0011;
	q.y += sea * sin(q.x * 90.0 + q.y * 260.0 - time * 1.1) * 0.0009;
	vec3 c = texture(image, q).rgb;
	// Only small points of light twinkle: spots that are brighter than what surrounds them
	vec3 around = textureLod(image, q, 5.0).rgb;
	float spark = smoothstep(0.18, 0.5, max(c.r, c.g) - max(around.r, around.g));
	float beat = sin(time * 2.2 + 12.0 * drift(q * 45.0));
	return c * (1.0 + alive.y * spark * beat * 0.35);
}

void main() {
	vec3 a = photo(now, uv, nowSize, 1.05 + progress * travel, life.xy);
	if (progress <= 0.0) {
		color = vec4(a, 1.0);
		return;
	}
	float zoom = 1.05 + (1.0 - progress) * travel;
	vec3 b = photo(next, uv, nextSize, zoom, life.zw);
	vec3 soft = textureLod(next, place(uv, nextSize, zoom), 3.0).rgb;
	float light = dot(soft, vec3(0.3, 0.55, 0.15));
	vec2 reach = (uv - source) * vec2(min(frame.x / frame.y, 1.6), 1.0);
	float wait = mix(clamp(length(reach) / 1.5, 0.0, 1.0), 1.0 - clamp(light * 1.5, 0.0, 1.0), byLight);
	float edge = 0.2;
	float here = smoothstep(wait - edge, wait + edge, progress * (1.0 + 2.0 * edge) - edge);
	color = vec4(mix(a, b, here) + glow * here * (1.0 - here) * 1.5 * (0.25 + light), 1.0);
}`;

export function createDaylight(canvas) {
	const gl = canvas.getContext('webgl2', { antialias: false, alpha: false });
	if (!gl) return null;

	const program = gl.createProgram();
	for (const [type, source] of [
		[gl.VERTEX_SHADER, VERTEX],
		[gl.FRAGMENT_SHADER, FRAGMENT]
	]) {
		const shader = gl.createShader(type);
		gl.shaderSource(shader, source);
		gl.compileShader(shader);
		gl.attachShader(program, shader);
	}
	gl.linkProgram(program);
	if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
	gl.useProgram(program);

	gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
	gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
	const position = gl.getAttribLocation(program, 'position');
	gl.enableVertexAttribArray(position);
	gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

	const uniforms = {};
	const at = (name) => (uniforms[name] ??= gl.getUniformLocation(program, name));
	gl.uniform1i(at('now'), 0);
	gl.uniform1i(at('next'), 1);
	gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);

	const photos = [];

	return {
		add(index, image) {
			const texture = gl.createTexture();
			gl.bindTexture(gl.TEXTURE_2D, texture);
			gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
			gl.generateMipmap(gl.TEXTURE_2D);
			gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
			gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
			gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
			photos[index] = { texture, width: image.naturalWidth, height: image.naturalHeight };
		},
		has: (index) => Boolean(photos[index]),
		resize() {
			const scale = Math.min(window.devicePixelRatio || 1, 1.5);
			canvas.width = Math.round(canvas.clientWidth * scale);
			canvas.height = Math.round(canvas.clientHeight * scale);
			gl.viewport(0, 0, canvas.width, canvas.height);
		},
		draw(from, to, progress, pointer, time, scenes) {
			const a = photos[from];
			const b = photos[to] ?? a;
			gl.activeTexture(gl.TEXTURE0);
			gl.bindTexture(gl.TEXTURE_2D, a.texture);
			gl.activeTexture(gl.TEXTURE1);
			gl.bindTexture(gl.TEXTURE_2D, b.texture);
			gl.uniform2f(at('frame'), canvas.width, canvas.height);
			gl.uniform2f(at('nowSize'), a.width, a.height);
			gl.uniform2f(at('nextSize'), b.width, b.height);
			gl.uniform2f(at('pointer'), pointer.x, pointer.y);
			gl.uniform2f(at('source'), ...scenes[to].source);
			gl.uniform3f(at('glow'), ...scenes[to].glow);
			gl.uniform4f(at('life'), ...scenes[from].life, ...scenes[to].life);
			gl.uniform1f(at('byLight'), scenes[to].byLight);
			// Two photos of the same view stay still, so only their light changes
			gl.uniform1f(at('travel'), scenes[to].sameViewAs === scenes[from].id ? 0 : 0.14);
			gl.uniform1f(at('progress'), photos[to] ? progress : 0);
			gl.uniform1f(at('time'), time);
			gl.drawArrays(gl.TRIANGLES, 0, 3);
		},
		destroy: () => gl.getExtension('WEBGL_lose_context')?.loseContext()
	};
}
