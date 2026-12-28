<script>
	/** The tower bell. It swings when clicked and rings, only ever on the visitor's request. */
	import { onMount } from 'svelte';
	import { gsap } from 'gsap';

	let bell;
	let clapper;
	let audio;

	/** Bell partials: a low hum, then the strike note and the bright, short-lived ones above it. */
	const partials = [
		[0.5, 0.5, 6],
		[1, 0.6, 4.2],
		[1.19, 0.4, 3.2],
		[1.5, 0.22, 2.4],
		[2, 0.35, 1.9],
		[2.74, 0.16, 1.1],
		[4.07, 0.1, 0.6]
	];
	function strike(delay) {
		const at = audio.currentTime + delay;
		for (const [ratio, level, seconds] of partials) {
			const tone = audio.createOscillator();
			const volume = audio.createGain();
			tone.frequency.value = 294 * ratio;
			volume.gain.setValueAtTime(0, at);
			volume.gain.linearRampToValueAtTime(level * 0.16, at + 0.006);
			volume.gain.exponentialRampToValueAtTime(0.0001, at + seconds);
			tone.connect(volume).connect(audio.destination);
			tone.start(at);
			tone.stop(at + seconds);
		}
	}
	export function ring() {
		audio ??= new AudioContext();
		audio.resume().catch(() => {});
		strike(0.28);
		strike(1.5);
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		gsap.killTweensOf([bell, clapper]);
		const swing = { keyframes: [], ease: 'sine.inOut' };
		[17, -15, 12, -9, 6, -4, 2, 0].forEach((rotation) =>
			swing.keyframes.push({ rotation, duration: 0.6, ease: 'sine.inOut' })
		);
		gsap.to(bell, { ...swing, svgOrigin: '200 34' });
		gsap.to(clapper, {
			svgOrigin: '200 150',
			keyframes: [-14, 16, -12, 9, -6, 3, 0].map((rotation) => ({
				rotation,
				duration: 0.62,
				ease: 'sine.inOut'
			}))
		});
	}
	onMount(() => () => {
		gsap.killTweensOf([bell, clapper]);
		audio?.close();
	});
</script>

<svg viewBox="0 0 400 430" aria-hidden="true">
	<defs>
		<linearGradient id="bronze" x1="0" x2="1">
			<stop offset="0" stop-color="#3b2410" />
			<stop offset=".2" stop-color="#8a5a26" />
			<stop offset=".36" stop-color="#e2b065" />
			<stop offset=".5" stop-color="#a8702f" />
			<stop offset=".8" stop-color="#5a3715" />
			<stop offset="1" stop-color="#2b190a" />
		</linearGradient>
		<linearGradient id="beam" x1="0" x2="0" y1="0" y2="1">
			<stop offset="0" stop-color="#5b4230" />
			<stop offset="1" stop-color="#271a11" />
		</linearGradient>
	</defs>
	<g bind:this={bell}>
		<g bind:this={clapper}>
			<path d="M196 150h8v222h-8z" fill="#1d120a" />
			<circle cx="200" cy="384" r="21" fill="#2b1a0d" />
		</g>
		<path d="M168 40h64v44h-64z" fill="url(#bronze)" />
		<path
			d="M200 74c46 0 66 26 72 74 8 74 16 128 62 170v24c0 12-60 24-134 24S66 354 66 342v-24c46-42 54-96 62-170 6-48 26-74 72-74z"
			fill="url(#bronze)"
		/>
		<g fill="none" stroke="#2b190a" stroke-opacity=".6" stroke-width="3">
			<path d="M127 158c40 12 106 12 146 0M125 170c40 12 110 12 150 0" />
			<path d="M96 284c54 18 154 18 208 0M88 296c58 20 166 20 224 0" />
		</g>
		<path
			d="M66 334c40 22 228 22 268 0v10c0 11-60 22-134 22S66 355 66 344z"
			fill="#24150a"
			opacity=".5"
		/>
	</g>
	<path d="M0 8h400v36H0z" fill="url(#beam)" />
</svg>

<style>
	svg {
		display: block;
		width: 100%;
		height: auto;
		overflow: visible;
	}
</style>
