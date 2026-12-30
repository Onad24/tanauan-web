<script>
	import store from './scene/store.webp';
	import storeAvif from './scene/store.avif';
	import shutter from './scene/shutter.webp';
	import shutterAvif from './scene/shutter.avif';
	import front from './scene/front.webp';
	import frontAvif from './scene/front.avif';

	/**
	 * A small Tanauan store, rendered in layers. `open` (0 to 1) lifts the shutter, `sign` is
	 * painted on the board, and `extra` puts a tricycle, pedicab, paper or boxes on the pavement.
	 * `along` (0 to 1) drives the tricycle or pedicab forward.
	 */
	let { open = 1, sign = '', extra = '', along = 0 } = $props();

	const files = import.meta.glob('./scene/{tricycle,pedicab,paper,boxes}.{webp,avif}', {
		eager: true,
		query: '?url',
		import: 'default'
	});
	// Place and size of each piece, in percent of the store's picture
	const pieces = {
		tricycle: { left: 2, top: 52.99, width: 44.11, w: 794, h: 563 },
		pedicab: { left: 2, top: 53.74, width: 42.72, w: 769, h: 549 },
		paper: { left: 27.67, top: 51.64, width: 29.61, w: 533, h: 557 },
		boxes: { left: 40.61, top: 67.86, width: 36.89, w: 664, h: 352 }
	};
	const piece = $derived(pieces[extra]);
	const drives = $derived(extra === 'tricycle' || extra === 'pedicab');
	// Long names get smaller letters, so every name fits the board
	const wide = $derived(
		[...sign].reduce((sum, c) => sum + (/[MW@&]/.test(c) ? 0.7 : /[^a-z ]/.test(c) ? 0.5 : 0.41), 0)
	);
	const size = $derived(Math.min(9.4, 55 / Math.max(wide, 1)));
</script>

<div class="store" aria-hidden="true">
	<picture>
		<source type="image/avif" srcset={storeAvif} />
		<img src={store} alt="" width="1800" height="1338" fetchpriority="high" />
	</picture>
	<div class="opening">
		<picture style:transform="translateY({-open * 93}%)">
			<source type="image/avif" srcset={shutterAvif} />
			<img src={shutter} alt="" width="805" height="547" />
		</picture>
	</div>
	<p class="sign" style:font-size="{size}cqw">{sign}</p>
	<picture class="front">
		<source type="image/avif" srcset={frontAvif} />
		<img src={front} alt="" width="1800" height="745" />
	</picture>
	{#key extra}
		{#if piece}
			<div
				class="piece"
				class:drives
				style:left="{piece.left}%"
				style:top="{piece.top}%"
				style:width="{piece.width}%"
				style:transform={drives ? `translateX(${along * 72}%)` : null}
			>
				<picture>
					<source type="image/avif" srcset={files[`./scene/${extra}.avif`]} />
					<img src={files[`./scene/${extra}.webp`]} alt="" width={piece.w} height={piece.h} />
				</picture>
			</div>
		{/if}
	{/key}
</div>

<style>
	.store {
		position: relative;
		aspect-ratio: 1800 / 1338;
		container-type: inline-size;
	}
	.store > picture:first-child img {
		/* The pavement fades into the page */
		mask: linear-gradient(90deg, #0000, #000 9%);
	}
	img {
		display: block;
		width: 100%;
		height: auto;
	}
	.opening {
		position: absolute;
		top: 42%;
		left: 18.17%;
		width: 44.72%;
		height: 40.88%;
		overflow: hidden;
	}
	.opening picture {
		display: block;
		transition: transform 0.7s var(--out);
	}
	/* Shade under the awning stays still while the shutter moves */
	.opening::after {
		position: absolute;
		inset: 0;
		background: linear-gradient(rgb(20 40 28 / 0.34), transparent 42%);
		content: '';
	}
	.sign {
		position: absolute;
		top: 15.02%;
		left: 18.39%;
		display: grid;
		place-items: center;
		width: 62.48%;
		height: 13.94%;
		color: #f6cf55;
		font-family: var(--head);
		font-weight: 800;
		letter-spacing: 0.01em;
		line-height: 1;
		white-space: nowrap;
		text-shadow: 0 0.04em 0.05em rgb(0 0 0 / 0.55);
	}
	.front {
		position: absolute;
		top: 31.17%;
		left: 0;
		width: 100%;
	}
	.piece {
		position: absolute;
	}
	.drives {
		transition: transform 0.7s var(--out);
	}
	@media (prefers-reduced-motion: no-preference) {
		.piece picture {
			display: block;
			animation: arrive 0.45s var(--out) backwards;
		}
		.drives picture {
			animation-name: park;
		}
	}
	@keyframes arrive {
		from {
			opacity: 0;
			transform: translateY(4%) scale(0.97);
		}
	}
	@keyframes park {
		from {
			opacity: 0;
			transform: translateX(-28%);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.opening picture,
		.drives {
			transition: none;
		}
	}
</style>
