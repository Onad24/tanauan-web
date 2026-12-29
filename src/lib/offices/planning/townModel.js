import {
	BoxGeometry,
	DataTexture,
	InstancedBufferAttribute,
	InstancedBufferGeometry,
	Mesh,
	NearestFilter,
	PerspectiveCamera,
	Plane,
	Raycaster,
	RGBAFormat,
	Scene,
	ShaderMaterial,
	Vector2,
	Vector3,
	WebGLRenderer
} from 'three';
import { AREA, BARANGAYS, COLUMNS, NOW, PLAN, ROWS } from './grid.js';

// Land uses in the order grid.js stores them; 0 is outside Tanauan
export const USES = [
	'outside',
	'farmland',
	'buffer',
	'homes',
	'shops',
	'public',
	'industry',
	'tourism',
	'water',
	'fishponds',
	'quarry',
	'streets'
];
export const COLORS = {
	outside: '#11152b',
	farmland: '#2f6d48',
	buffer: '#62a37c',
	homes: '#fccb04',
	shops: '#d9503f',
	public: '#2563eb',
	industry: '#9a5be0',
	tourism: '#f58a1f',
	water: '#4fc0ee',
	fishponds: '#93bccb',
	quarry: '#8f5f4a',
	streets: '#6f8a86'
};
// Heights only tell the land uses apart. They are not measured from real buildings.
const TALL = [0, 0, 0, 2.3, 7, 4.8, 4.4, 3, 0, 0, 0, 0];
const TOP = 13;
const BUILT = new Set([3, 4, 5, 6, 7]);

const KEYS = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ!#$%';
function unpack(text) {
	const cells = new Uint8Array(COLUMNS * ROWS);
	let at = 0;
	for (const [, count, key] of text.matchAll(/(\d*)(\D)/g)) {
		const next = at + (Number(count) || 1);
		cells.fill(KEYS.indexOf(key), at, next);
		at = next;
	}
	return cells;
}

const isPier = (x, y) => x >= 195 && y >= 70 && y <= 75;
const channels = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
const random = (n) => {
	const x = Math.sin(n * 12.9898) * 43758.5453;
	return x - Math.floor(x);
};

const SHARED = `
uniform sampler2D cells;
uniform float grown, risen;
const vec2 SIZE = vec2(${COLUMNS}.0, ${ROWS}.0);
// Change starts in the town centre and spreads outward
float reach(float amount, float delay) {
	return smoothstep(0.0, 1.0, clamp((amount * 1.7 - delay) / 0.7, 0.0, 1.0));
}
vec4 cell(vec2 at) {
	return texture(cells, (floor(at) + 0.5) / SIZE);
}
float heightOf(vec4 c) {
	return mix(c.r, c.g, reach(grown, c.b)) * ${TOP}.0 * reach(risen, c.b);
}`;

const VERTEX = `
in vec4 info; // column, row, land use now, land use planned
uniform float building, chosen, lift;
uniform vec3 palette[12];
out vec3 tint, place, side;
flat out float area, matchNow;
uniform float shown;
${SHARED}
void main() {
	vec4 c = cell(info.xy);
	area = floor(c.a * 255.0 + 0.5);
	float change = reach(grown, c.b);
	int now = int(info.z), plan = int(info.w);
	tint = mix(palette[now], palette[plan], change);
	matchNow = shown < 0.0 ? 1.0 : mix(float(now == int(shown)), float(plan == int(shown)), change);
	vec3 p = position;
	float top = building > 0.5 ? heightOf(c) - 0.05 : (now == 8 || now == 9 ? -0.5 : 0.0);
	float base = building > 0.5 ? -0.4 : -7.0;
	float inset = building > 0.5 ? 0.86 : 1.0;
	float raised = area == chosen ? lift * 5.0 : 0.0;
	place = vec3(info.x + 0.5 + p.x * inset, mix(base, top, p.y) + 0.0, info.y + 0.5 + p.z * inset);
	side = normal;
	vec3 world = place - vec3(SIZE.x * 0.5, 0.0, SIZE.y * 0.5);
	world.y += raised;
	gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.0);
}`;

const FRAGMENT = `
precision highp float;
in vec3 tint, place, side;
flat in float area, matchNow;
out vec4 result;
uniform float building, chosen, hovered, lift, shown;
${SHARED}
void main() {
	vec3 color = tint;
	float light = side.y > 0.5 ? 1.0 : (side.z > 0.5 ? 0.76 : (side.x > 0.5 ? 0.62 : 0.55));
	// Late afternoon sun from the north-west, so shade falls toward the viewer
	float shade = 0.0;
	if (side.y > 0.5 || side.z > 0.5 || side.x > 0.5) {
		for (int k = 1; k <= 8; k++) {
			float far = float(k) * 0.75;
			vec2 at = place.xz + vec2(-0.72, -0.69) * far;
			if (heightOf(cell(at)) > place.y + far * 0.62 + 0.15) shade = 1.0;
		}
	}
	if (building < 0.5 && side.y > 0.5) {
		vec2 inside = fract(place.xz);
		float right = floor(cell(place.xz + vec2(1.0, 0.0)).a * 255.0 + 0.5);
		float below = floor(cell(place.xz + vec2(0.0, 1.0)).a * 255.0 + 0.5);
		if ((right != area && inside.x > 0.62) || (below != area && inside.y > 0.62)) color = mix(color, vec3(0.66, 0.84, 0.74), 0.45);
	}
	if (building < 0.5 && side.y < 0.5 && place.y < -0.6) color = vec3(0.17, 0.21, 0.4);
	color *= light * (1.0 - shade * 0.34);
	if (building > 0.5 && side.y < 0.5) color *= 0.8 + 0.2 * smoothstep(0.0, 2.0, place.y);
	if (area == hovered && area != chosen) color = mix(color, vec3(1.0), building > 0.5 ? 0.12 : 0.16);
	if (area == chosen) color = mix(color, vec3(1.0), building > 0.5 ? 0.0 : 0.1 * lift);
	else color = mix(color, vec3(0.12, 0.15, 0.3), 0.66 * lift);
	color = mix(mix(color, vec3(0.17, 0.21, 0.4), 0.84), color, matchNow);
	result = vec4(color, 1.0);
}`;

/**
 * A model of Tanauan like the ones planners keep on a table: one block for each 44 metre square.
 * It draws only while something is changing.
 */
export function createTownModel(canvas, { still = false, onLabel, onHover, onPick } = {}) {
	const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
	const now = unpack(NOW);
	const plan = unpack(PLAN);
	const area = unpack(AREA);
	// The pier is too thin for these squares and would break into loose blocks
	for (let i = 0; i < area.length; i++)
		if (isPier(i % COLUMNS, Math.floor(i / COLUMNS))) area[i] = 0;
	const total = COLUMNS * ROWS;

	const bytes = new Uint8Array(total * 4);
	const centers = BARANGAYS.map(() => [0, 0, 0]);
	const ground = [];
	const blocks = [];
	for (let i = 0; i < total; i++) {
		if (!area[i]) continue;
		const x = i % COLUMNS;
		const y = Math.floor(i / COLUMNS);
		const vary = 0.72 + random(i) * 0.56;
		bytes[i * 4] = (TALL[now[i]] * vary * 255) / TOP;
		bytes[i * 4 + 1] = (TALL[plan[i]] * vary * 255) / TOP;
		// The town centre sits near column 185, row 65
		const far = Math.hypot(x - 185, y - 65) / 260;
		bytes[i * 4 + 2] = Math.min(1, far * 0.9 + random(i + 9) * 0.1) * 255;
		bytes[i * 4 + 3] = area[i];
		const c = centers[area[i] - 1];
		c[0] += x;
		c[1] += y;
		c[2]++;
		// Under a building the ground stays street coloured
		const floor = (use) => (BUILT.has(use) ? 11 : use);
		ground.push(x, y, floor(now[i]), floor(plan[i]));
		if (BUILT.has(now[i]) || BUILT.has(plan[i])) {
			blocks.push(
				x,
				y,
				BUILT.has(now[i]) ? now[i] : plan[i],
				BUILT.has(plan[i]) ? plan[i] : now[i]
			);
		}
	}
	for (const c of centers) {
		c[0] = c[0] / c[2] - COLUMNS / 2;
		c[1] = c[1] / c[2] - ROWS / 2;
	}
	const cells = new DataTexture(bytes, COLUMNS, ROWS, RGBAFormat);
	cells.minFilter = cells.magFilter = NearestFilter;
	cells.needsUpdate = true;

	const uniforms = {
		cells: { value: cells },
		grown: { value: 0 },
		risen: { value: still ? 1 : 0 },
		chosen: { value: -1 },
		hovered: { value: -1 },
		lift: { value: 0 },
		shown: { value: -1 },
		palette: { value: USES.flatMap((use) => channels(COLORS[use])) }
	};
	const box = new BoxGeometry(1, 1, 1).translate(0, 0.5, 0);
	const scene = new Scene();
	const materials = [];
	const parts = [ground, blocks].map((list, building) => {
		const geometry = new InstancedBufferGeometry();
		// Skip the underside: nobody sees it
		const index = [...box.index.array];
		geometry.setIndex([...index.slice(0, 18), ...index.slice(24)]);
		geometry.setAttribute('position', box.attributes.position);
		geometry.setAttribute('normal', box.attributes.normal);
		geometry.setAttribute('info', new InstancedBufferAttribute(new Float32Array(list), 4));
		geometry.instanceCount = list.length / 4;
		const material = new ShaderMaterial({
			glslVersion: '300 es',
			vertexShader: VERTEX,
			fragmentShader: FRAGMENT,
			uniforms: { ...uniforms, building: { value: building } }
		});
		materials.push(material);
		const mesh = new Mesh(geometry, material);
		mesh.frustumCulled = false;
		scene.add(mesh);
		return geometry;
	});

	const camera = new PerspectiveCamera(24, 1, 10, 3000);
	const view = { turn: still ? -0.3 : -0.75, tilt: 0.86, near: 1 };
	const aim = { turn: -0.3, tilt: 0.86, near: 1, grown: 0, lift: 0, risen: 1 };
	let width = 1;
	let height = 1;
	let frame = 0;
	let last = 0;
	let visible = true;
	let gone = false;

	function place() {
		const wide = width > height * 1.05 && width >= 900;
		// On wide screens the words sit on the left, so the model moves right
		const room = wide ? 0.64 : 1;
		const half = Math.tan((camera.fov * Math.PI) / 360);
		const across = (COLUMNS * 1.07) / (2 * half * (width / height) * room);
		const down = (ROWS * (wide ? 0.88 : 1)) / (2 * half * (wide ? 0.92 : 1));
		const away = Math.max(across, down) * view.near + 60;
		camera.aspect = width / height;
		camera.setViewOffset(
			width,
			height,
			wide ? -width * 0.19 : 0,
			wide ? height * 0.0 : 0,
			width,
			height
		);
		camera.position.set(
			Math.sin(view.turn) * Math.cos(view.tilt) * away,
			Math.sin(view.tilt) * away,
			Math.cos(view.turn) * Math.cos(view.tilt) * away
		);
		camera.lookAt(0, 0, 0);
		camera.updateMatrixWorld();
	}

	const point = new Vector3();
	function draw(time) {
		frame = 0;
		if (gone || !visible) return;
		const step = Math.min(0.05, (time - last) / 1000 || 0.016);
		last = time;
		let moving = false;
		const follow = (from, key, to, speed) => {
			const gap = to - from[key];
			if (still || Math.abs(gap) < 0.0008) from[key] = to;
			else {
				from[key] += gap * (1 - Math.exp(-speed * step));
				moving = true;
			}
		};
		const travel = (uniform, to, seconds) => {
			const gap = to - uniform.value;
			const size = step / seconds;
			if (still || Math.abs(gap) <= size) uniform.value = to;
			else {
				uniform.value += Math.sign(gap) * size;
				moving = true;
			}
		};
		follow(view, 'turn', aim.turn, 3.2);
		follow(view, 'tilt', aim.tilt, 3.2);
		follow(uniforms.lift, 'value', aim.lift, 7);
		travel(uniforms.risen, aim.risen, 1.6);
		travel(uniforms.grown, aim.grown, 2.6);
		place();
		renderer.render(scene, camera);
		const chosen = uniforms.chosen.value;
		if (chosen > 0 && onLabel) {
			const [x, z] = centers[chosen - 1];
			point.set(x, 5 * uniforms.lift.value + 6, z).project(camera);
			onLabel(((point.x + 1) / 2) * width, ((1 - point.y) / 2) * height);
		}
		if (moving) wake();
	}
	function wake() {
		if (!frame && !gone) frame = requestAnimationFrame(draw);
	}

	const ray = new Raycaster();
	const table = new Plane(new Vector3(0, 1, 0), 0);
	const spot = new Vector2();
	function areaAt(event) {
		const box = canvas.getBoundingClientRect();
		spot.set(
			((event.clientX - box.left) / box.width) * 2 - 1,
			1 - ((event.clientY - box.top) / box.height) * 2
		);
		ray.setFromCamera(spot, camera);
		if (!ray.ray.intersectPlane(table, point)) return 0;
		const x = Math.floor(point.x + COLUMNS / 2);
		const y = Math.floor(point.z + ROWS / 2);
		return x < 0 || y < 0 || x >= COLUMNS || y >= ROWS ? 0 : area[y * COLUMNS + x];
	}

	let held = null;
	const down = (event) => {
		held = { x: event.clientX, turn: aim.turn, moved: false };
	};
	const move = (event) => {
		if (held) {
			const by = event.clientX - held.x;
			if (Math.abs(by) > 5) held.moved = true;
			if (held.moved) aim.turn = held.turn - by * 0.006;
			wake();
			return;
		}
		if (event.pointerType === 'touch') return;
		const found = areaAt(event);
		if (found !== uniforms.hovered.value) {
			uniforms.hovered.value = found || -1;
			onHover?.(found ? BARANGAYS[found - 1] : '', event);
			wake();
		} else if (found) onHover?.(BARANGAYS[found - 1], event);
	};
	const up = (event) => {
		if (held && !held.moved && event.type === 'pointerup') {
			const found = areaAt(event);
			onPick?.(found ? BARANGAYS[found - 1] : '');
		}
		held = null;
	};
	const leave = () => {
		uniforms.hovered.value = -1;
		onHover?.('');
		wake();
	};
	canvas.addEventListener('pointerdown', down);
	canvas.addEventListener('pointermove', move);
	canvas.addEventListener('pointerleave', leave);
	window.addEventListener('pointerup', up);
	window.addEventListener('pointercancel', up);

	function resize() {
		width = canvas.clientWidth || 1;
		height = canvas.clientHeight || 1;
		renderer.setPixelRatio(Math.min(window.devicePixelRatio, width < 700 ? 1.75 : 2));
		renderer.setSize(width, height, false);
		wake();
	}
	const sizes = new ResizeObserver(resize);
	sizes.observe(canvas);
	const sight = new IntersectionObserver(([entry]) => {
		visible = entry.isIntersecting;
		if (visible) wake();
	});
	sight.observe(canvas);

	return {
		/** 0 shows the 2024 map, 1 shows the proposed map */
		showPlan(on) {
			aim.grown = on ? 1 : 0;
			wake();
		},
		choose(name) {
			const index = BARANGAYS.indexOf(name) + 1;
			if (index) uniforms.chosen.value = index;
			aim.lift = index ? 1 : 0;
			wake();
		},
		/** Keeps one land use bright and dims the rest */
		highlight(use) {
			uniforms.shown.value = use ? USES.indexOf(use) : -1;
			wake();
		},
		turnBy(amount) {
			aim.turn += amount;
			wake();
		},
		/** Land uses that gain clear ground in a barangay between the two maps */
		gains(name) {
			const index = BARANGAYS.indexOf(name) + 1;
			const count = new Array(USES.length).fill(0);
			for (let i = 0; i < total; i++) {
				if (area[i] !== index) continue;
				count[plan[i]]++;
				count[now[i]]--;
			}
			return [3, 4, 5, 6, 7].filter((use) => count[use] >= 6).map((use) => USES[use]);
		},
		destroy() {
			gone = true;
			cancelAnimationFrame(frame);
			sizes.disconnect();
			sight.disconnect();
			canvas.removeEventListener('pointerdown', down);
			canvas.removeEventListener('pointermove', move);
			canvas.removeEventListener('pointerleave', leave);
			window.removeEventListener('pointerup', up);
			window.removeEventListener('pointercancel', up);
			parts.forEach((geometry) => geometry.dispose());
			materials.forEach((material) => material.dispose());
			cells.dispose();
			box.dispose();
			renderer.dispose();
		}
	};
}
