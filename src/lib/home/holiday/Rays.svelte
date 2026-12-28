<script>
	/** Eight rays of light turning slowly behind the flag, one for each province on its sun. */
	let { on = true, playing = true } = $props();
</script>

<div class="rays" class:off={!on} class:still={!playing} aria-hidden="true"><div></div></div>

<style>
	.rays {
		position: absolute;
		left: 65%;
		top: 20%;
		width: 0;
		height: 0;
		transition: opacity 0.8s;
		animation: open 2.4s 0.2s cubic-bezier(0.16, 1, 0.3, 1) backwards;
	}
	.rays div {
		position: absolute;
		inset: -75vmax;
		border-radius: 50%;
		background: repeating-conic-gradient(
			from -6deg,
			rgb(255 214 92 / 0.5) 0deg 12deg,
			transparent 15deg 42deg,
			rgb(255 214 92 / 0.5) 45deg
		);
		mask-image: radial-gradient(closest-side, #000 4%, rgb(0 0 0 / 0.45) 35%, transparent 85%);
		mix-blend-mode: screen;
		animation: turn 160s linear infinite;
	}
	.off {
		opacity: 0;
	}
	.still div {
		animation-play-state: paused;
	}
	@keyframes turn {
		to {
			transform: rotate(360deg);
		}
	}
	@keyframes open {
		from {
			opacity: 0;
			transform: scale(0.3) rotate(-30deg);
		}
	}
	@media (max-aspect-ratio: 4/5) {
		.rays {
			left: 48%;
			top: 35%;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.rays,
		.rays div {
			animation: none;
		}
	}
</style>
