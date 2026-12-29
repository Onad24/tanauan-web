import {
	Color,
	ExtrudeGeometry,
	Group,
	LinearFilter,
	LinearMipmapLinearFilter,
	Mesh,
	MeshBasicMaterial,
	NoColorSpace,
	PerspectiveCamera,
	Raycaster,
	Scene,
	ShaderMaterial,
	Shape,
	ShapeGeometry,
	TextureLoader,
	Vector2,
	Vector3,
	WebGLRenderer
} from 'three';
import { SHAPES, STEP } from './shapes.js';

const WIDE = 230;
const DEEP = 247;
const THICK = 5;
const FLAT = Math.PI / 2 - 0.001;
const TILT = 0.92;
const TURN = -0.32;

const VERTEX = `
varying vec2 spot;
varying vec3 side;
void main() {
	spot = vec2(position.x / ${WIDE}.0 + 0.5, position.y / ${DEEP}.0 + 0.5);
	side = normal;
	gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;
const FRAGMENT = `
uniform sampler2D before, after;
uniform float split, dim, glow;
varying vec2 spot;
varying vec3 side;
void main() {
	vec3 color;
	if (side.z > 0.5) {
		color = gl_FragCoord.x < split ? texture2D(before, spot).rgb : texture2D(after, spot).rgb;
		// Softer than the printed map, the large green areas most of all; the key matches
		float green = clamp((color.g - max(color.r, color.b)) * 3.0, 0.0, 1.0);
		color = mix(vec3(dot(color, vec3(0.3, 0.59, 0.11))), color, mix(0.84, 0.56, green));
		color = mix(color, vec3(0.93, 0.95, 0.98), mix(0.05, 0.14, green));
		color = mix(color, vec3(1.0), glow * 0.14);
	} else {
		color = vec3(0.094, 0.114, 0.224) * (1.0 + max(0.0, -side.y) * 0.9);
	}
	gl_FragColor = vec4(mix(color, vec3(0.9, 0.92, 0.95), dim * 0.55), 1.0);
}`;

/** The official land use maps on a cut-out of Tanauan. Every barangay is its own piece. */
export function createMapModel(canvas, pictures, { still = false, onHover, onPick, onFrame } = {}) {
	const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
	const scene = new Scene();
	const board = new Group();
	board.rotation.x = -Math.PI / 2;
	scene.add(board);

	const loader = new TextureLoader();
	const load = (url) =>
		loader.loadAsync(url).then((texture) => {
			texture.colorSpace = NoColorSpace;
			texture.minFilter = LinearMipmapLinearFilter;
			texture.magFilter = LinearFilter;
			texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
			return texture;
		});
	const shared = { before: { value: null }, after: { value: null }, split: { value: 0 } };

	const pieces = [];
	const shadeMaterial = new MeshBasicMaterial({ color: new Color('#c3cbdc') });
	shadeMaterial.color.convertLinearToSRGB();
	for (const [name, rings] of Object.entries(SHAPES)) {
		const shapes = rings.map((ring) => {
			let x = 0;
			let y = 0;
			const points = [];
			for (let i = 0; i < ring.length; i += 2) {
				x += ring[i];
				y += ring[i + 1];
				points.push(new Vector2(x / STEP - WIDE / 2, DEEP / 2 - y / STEP));
			}
			return new Shape(points);
		});
		const material = new ShaderMaterial({
			vertexShader: VERTEX,
			fragmentShader: FRAGMENT,
			uniforms: { ...shared, dim: { value: 0 }, glow: { value: 0 } }
		});
		const geometry = new ExtrudeGeometry(shapes, { depth: THICK, bevelEnabled: false });
		geometry.computeBoundingBox();
		const mesh = new Mesh(geometry, material);
		mesh.userData.name = name;
		const shade = new Mesh(new ShapeGeometry(shapes), shadeMaterial);
		shade.position.set(5, -7, -9);
		board.add(mesh, shade);
		const box = geometry.boundingBox;
		pieces.push({
			name,
			mesh,
			shade,
			material,
			middle: new Vector3((box.min.x + box.max.x) / 2, 0, -(box.min.y + box.max.y) / 2)
		});
	}

	const camera = new PerspectiveCamera(26, 1, 5, 2500);
	const start = { turn: TURN, tilt: TILT, zoom: 1, x: 0, z: 0 };
	const view = { ...start };
	const aim = { ...start };
	let splitAt = 0.5;
	let splitNow = 0.5;
	let chosen = '';
	let hovered = '';
	let width = 1;
	let height = 1;
	let frame = 0;
	let last = 0;
	let visible = true;
	let gone = false;

	const distance = () => {
		const half = Math.tan((camera.fov * Math.PI) / 360);
		return Math.max(
			(WIDE * 1.12) / (2 * half * (width / height)),
			(DEEP * (0.72 + 0.34 * Math.sin(view.tilt))) / (2 * half)
		);
	};
	function place() {
		const away = distance() / view.zoom;
		camera.aspect = width / height;
		camera.position.set(
			view.x + Math.sin(view.turn) * Math.cos(view.tilt) * away,
			Math.sin(view.tilt) * away,
			view.z + Math.cos(view.turn) * Math.cos(view.tilt) * away
		);
		camera.up.set(-Math.sin(view.turn), 1, -Math.cos(view.turn));
		camera.lookAt(view.x, 0, view.z);
		camera.updateProjectionMatrix();
		camera.updateMatrixWorld();
	}

	function draw(time) {
		frame = 0;
		if (gone || !visible || !shared.before.value) return;
		const step = Math.min(0.05, (time - last) / 1000 || 0.016);
		last = time;
		let moving = false;
		const ease = (from, to, speed = 5) => {
			if (still || Math.abs(to - from) < 0.0006) return to;
			moving = true;
			return from + (to - from) * (1 - Math.exp(-speed * step));
		};
		for (const key of Object.keys(view)) view[key] = ease(view[key], aim[key]);
		splitNow = ease(splitNow, splitAt, 12);
		for (const piece of pieces) {
			const on = piece.name === chosen;
			piece.mesh.position.z = ease(piece.mesh.position.z, on ? 9 : 0, 8);
			const { dim, glow } = piece.material.uniforms;
			dim.value = ease(dim.value, chosen && !on ? 1 : 0, 8);
			glow.value = piece.name === hovered && !on ? 1 : 0;
		}
		place();
		shared.split.value = splitNow * canvas.width;
		renderer.render(scene, camera);
		onFrame?.(view);
		if (moving) wake();
	}
	function wake() {
		if (!frame && !gone) frame = requestAnimationFrame(draw);
	}

	const ready = Promise.all(pictures.map(load)).then(([before, after]) => {
		if (gone) return;
		shared.before.value = before;
		shared.after.value = after;
		wake();
	});

	const ray = new Raycaster();
	const spot = new Vector2();
	function nameAt(event) {
		const box = canvas.getBoundingClientRect();
		spot.set(
			((event.clientX - box.left) / box.width) * 2 - 1,
			1 - ((event.clientY - box.top) / box.height) * 2
		);
		ray.setFromCamera(spot, camera);
		return ray.intersectObjects(pieces.map((p) => p.mesh))[0]?.object.userData.name ?? '';
	}
	const clamp = (n, low, high) => Math.min(high, Math.max(low, n));
	const close = () => aim.zoom > 1.05;
	function setZoom(zoom) {
		aim.zoom = clamp(zoom, 1, 5);
		if (!close()) aim.x = aim.z = 0;
		// While zoomed in, a finger moves the map. Otherwise it still scrolls the page.
		canvas.style.touchAction = close() ? 'none' : 'pan-y';
		wake();
	}

	const fingers = new Map();
	let moved = false;
	let spread = 0;
	const gap = () => {
		const [a, b] = [...fingers.values()];
		return Math.hypot(a.x - b.x, a.y - b.y);
	};
	const down = (event) => {
		if (!fingers.size) moved = false;
		fingers.set(event.pointerId, { x: event.clientX, y: event.clientY });
		if (fingers.size === 2) spread = gap();
	};
	const move = (event) => {
		const finger = fingers.get(event.pointerId);
		if (!finger) {
			if (event.pointerType === 'touch') return;
			const name = event.target === canvas ? nameAt(event) : '';
			if (name !== hovered) {
				hovered = name;
				wake();
			}
			onHover?.(name, event);
			return;
		}
		const dx = event.clientX - finger.x;
		const dy = event.clientY - finger.y;
		if (!moved && Math.hypot(dx, dy) < 5) return;
		moved = true;
		finger.x = event.clientX;
		finger.y = event.clientY;
		if (fingers.size === 2) {
			const now = gap();
			setZoom(aim.zoom * (now / spread));
			spread = now;
			return;
		}
		if (close()) {
			const half = Math.tan((camera.fov * Math.PI) / 360);
			const unit = (2 * half * (distance() / view.zoom)) / height;
			const [s, c] = [Math.sin(view.turn), Math.cos(view.turn)];
			const right = -dx * unit;
			const back = (-dy * unit) / Math.max(0.5, Math.sin(view.tilt));
			aim.x = clamp(aim.x + right * c + back * s, -WIDE / 2, WIDE / 2);
			aim.z = clamp(aim.z - right * s + back * c, -DEEP / 2, DEEP / 2);
		} else {
			aim.turn -= dx * 0.006;
			if (event.pointerType !== 'touch') aim.tilt = clamp(aim.tilt + dy * 0.004, 0.45, FLAT);
		}
		wake();
	};
	const up = (event) => {
		if (!fingers.delete(event.pointerId)) return;
		if (!moved && event.type === 'pointerup') onPick?.(nameAt(event));
	};
	const leave = () => {
		hovered = '';
		onHover?.('');
		wake();
	};
	canvas.addEventListener('pointerdown', down);
	canvas.addEventListener('pointerleave', leave);
	window.addEventListener('pointermove', move);
	window.addEventListener('pointerup', up);
	window.addEventListener('pointercancel', up);

	const sizes = new ResizeObserver(() => {
		width = canvas.clientWidth || 1;
		height = canvas.clientHeight || 1;
		renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
		renderer.setSize(width, height, false);
		wake();
	});
	sizes.observe(canvas);
	const sight = new IntersectionObserver(([entry]) => {
		visible = entry.isIntersecting;
		if (visible) wake();
	});
	sight.observe(canvas);

	return {
		ready,
		names: pieces.map((p) => p.name),
		/** 0 shows only the plan, 1 shows only the 2024 map */
		split(at, now = false) {
			splitAt = at;
			if (now) splitNow = at;
			wake();
		},
		choose(name) {
			chosen = name;
			const piece = pieces.find((p) => p.name === name);
			if (piece) {
				setZoom(2.4);
				aim.x = piece.middle.x;
				aim.z = piece.middle.z;
			} else setZoom(1);
			wake();
		},
		zoomBy(times) {
			setZoom(aim.zoom * times);
		},
		turnBy(amount) {
			aim.turn += amount;
			wake();
		},
		flat(on) {
			aim.tilt = on ? FLAT : TILT;
			aim.turn = on ? 0 : TURN;
			wake();
		},
		destroy() {
			gone = true;
			cancelAnimationFrame(frame);
			sizes.disconnect();
			sight.disconnect();
			canvas.removeEventListener('pointerdown', down);
			canvas.removeEventListener('pointerleave', leave);
			window.removeEventListener('pointermove', move);
			window.removeEventListener('pointerup', up);
			window.removeEventListener('pointercancel', up);
			for (const piece of pieces) {
				piece.mesh.geometry.dispose();
				piece.shade.geometry.dispose();
				piece.material.dispose();
			}
			shadeMaterial.dispose();
			shared.before.value?.dispose();
			shared.after.value?.dispose();
			renderer.dispose();
		}
	};
}
