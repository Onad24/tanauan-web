<script>
	/** The official festival logo, cut into its own parts so it can assemble itself once on arrival. */
	import wave from './logo/wave.webp';
	import figure from './logo/figure.webp';
	import leaves from './logo/leaves.webp';
	import crown from './logo/crown.webp';
	import name from './logo/name.webp';
</script>

<div class="logo" role="img" aria-label="Pasaka Festival logo">
	<img class="wave" src={wave} alt="" />
	<img class="leaves left" src={leaves} alt="" />
	<img class="leaves right" src={leaves} alt="" />
	<img class="crown" src={crown} alt="" />
	<img class="figure" src={figure} alt="" />
	<img class="name" src={name} alt="" />
</div>

<style>
	.logo {
		position: relative;
		aspect-ratio: 462 / 540;
	}
	img {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		max-width: none;
	}
	.left {
		clip-path: inset(0 50% 0 0);
	}
	.right {
		clip-path: inset(0 0 0 50%);
	}
	@media (prefers-reduced-motion: no-preference) {
		.wave {
			animation: wash 1s 0.2s cubic-bezier(0.3, 0.7, 0.2, 1) both;
		}
		.figure {
			animation: rise 1.4s 0.75s cubic-bezier(0.3, 0.1, 0.2, 1) both;
		}
		.leaves {
			transform-origin: 50% 66%;
			animation: sprout 0.9s 1.55s cubic-bezier(0.2, 1.5, 0.4, 1) both;
		}
		.leaves.right {
			--turn: 38deg;
			animation-delay: 1.65s;
		}
		.crown {
			transform-origin: 50.4% 17.3%;
			animation: shine 1.1s 1.8s cubic-bezier(0.2, 1.3, 0.4, 1) both;
		}
		.name {
			animation: write 0.9s 2.35s cubic-bezier(0.4, 0.1, 0.3, 1) both;
		}
	}
	@keyframes wash {
		from {
			clip-path: inset(0 100% 0 0);
			transform: translateX(-8%);
		}
		to {
			clip-path: inset(0 0 0 0);
		}
	}
	@keyframes rise {
		from {
			clip-path: inset(88% 0 0 0);
		}
		to {
			clip-path: inset(0 0 0 0);
		}
	}
	@keyframes sprout {
		from {
			transform: scale(0) rotate(var(--turn, -38deg));
		}
	}
	@keyframes shine {
		from {
			transform: scale(0) rotate(-170deg);
		}
	}
	@keyframes write {
		from {
			clip-path: inset(0 68% 0 32%);
		}
		to {
			clip-path: inset(0 0 0 0);
		}
	}
</style>
