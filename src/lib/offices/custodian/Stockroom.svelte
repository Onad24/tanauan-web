<script>
	import Picks from '../Picks.svelte';

	/** One laptop and its property tag, shown in each service of the office */
	let { chosen, pick } = $props();
	const scenes = {
		borrow: [
			'It goes out and comes back',
			'You sign a slip, use it, then return it for inspection.'
		],
		issue: [
			'It gets a tag and a receipt',
			'The item is tagged, and the employee who uses it signs.'
		],
		report: ['It is reported right away', 'The office inspects it and looks into what happened.'],
		clear: ['It is turned over', 'Everything you signed for goes back before you are cleared.']
	};
	const options = [
		['borrow', 'Borrow property'],
		['issue', 'Receive an item'],
		['report', 'Report a loss or damage'],
		['clear', 'Get cleared']
	];
	const [title, text] = $derived(scenes[chosen] ?? scenes.borrow);
</script>

<svg viewBox="0 0 600 250" class={chosen} aria-hidden="true">
	<path fill="#2a83b1" d="M0 212h600v38H0z" />

	<!-- The stockroom -->
	<path fill="#2a83b1" d="M34 34h220v178H34z" />
	<path fill="#063a58" d="M44 44h200v72H44zM44 126h200v86H44z" />
	<path fill="#9fb8ca" d="M34 114h220v12H34z" />
	<path fill="#c9a26b" d="M58 74h46v40H58z" />
	<path fill="#b38c56" d="M58 74h46v9H58z" />
	<path fill="#dbe4f0" d="M190 64h36v50h-36z" />
	<path fill="#7cc7ea" d="M190 74h36v8h-36zM190 92h36v8h-36z" />
	<path fill="#c9a26b" d="M58 164h58v48H58z" />
	<path fill="#b38c56" d="M58 164h58v10H58z" />
	<path fill="none" stroke="#dbe4f0" stroke-width="6" d="M196 158v54M196 188h30v24" />

	<!-- The person who uses it, at a desk -->
	<circle cx="506" cy="96" r="21" fill="#d8a679" />
	<path fill="#063a58" d="M484 94a22 22 0 0144 0c-10-8-30-9-44 0z" />
	<path fill="#7cc7ea" d="M466 172c0-34 16-48 40-48s40 14 40 48z" />
	<path fill="#dbe4f0" d="M380 164h186v10H380zM392 174h10v38h-10zM544 174h10v38h-10z" />

	<!-- The way back, only when something is borrowed -->
	<path class="way" d="M416 60C376 18 300 14 262 52" />
	<path class="way tip" d="M262 34v19h19" />

	<g class="item">
		<g class="laptop">
			<path fill="#eef2f8" d="M8 0h54a4 4 0 014 4v34H4V4a4 4 0 014-4z" />
			<path fill="#7cc7ea" d="M10 6h50v27H10z" />
			<path fill="#b9c4dc" d="M-4 38h78v6H-4z" />
			<path class="crack" d="M30 6l7 9-9 6 8 12" />
		</g>
		<g class="tag">
			<path stroke="#fff" stroke-width="2" fill="none" d="M8 4L-4-10" />
			<path fill="#fccb04" d="M-2-34h-48v28h48l9-14z" />
			<path
				stroke="#181d39"
				stroke-width="3"
				d="M-10-27v14M-16-27v14M-22-27v14M-31-27v14M-37-27v14"
			/>
			<circle cx="-1" cy="-20" r="2.5" fill="#181d39" />
		</g>
	</g>

	<g class="ok">
		<circle cx="548" cy="70" r="17" fill="#fff" />
		<path fill="none" stroke="#7cc7ea" stroke-width="5" d="M540 70l6 7 11-14" />
	</g>
</svg>
<div class="words" aria-live="polite">
	{#key chosen}<h2>{title}</h2>
		<p>{text}</p>{/key}
</div>
<Picks {options} {chosen} {pick} />

<style>
	svg {
		display: block;
		width: 100%;
		background: #084c73;
	}
	.item {
		transform: translate(398px, 120px);
		transition: transform 0.9s cubic-bezier(0.6, 0, 0.2, 1);
	}
	.clear .item {
		transform: translate(112px, 70px);
	}
	.tag {
		opacity: 0;
		transform: translateY(-26px) rotate(14deg);
		transform-box: fill-box;
		transform-origin: 100% 100%;
		transition:
			opacity 0.3s 0.35s,
			transform 0.6s 0.35s cubic-bezier(0.3, 1.6, 0.5, 1);
	}
	:is(.issue, .report, .clear) .tag {
		opacity: 1;
		transform: none;
	}
	.way {
		fill: none;
		stroke: #fccb04;
		stroke-width: 4;
		stroke-dasharray: 220;
		stroke-dashoffset: 220;
		opacity: 0;
		transition:
			stroke-dashoffset 0.8s 0.2s ease,
			opacity 0.2s;
	}
	.borrow .way {
		stroke-dashoffset: 0;
		opacity: 1;
	}
	.borrow .tip {
		transition-delay: 0.8s;
	}
	.crack {
		fill: none;
		stroke: #fff;
		stroke-width: 3;
		stroke-dasharray: 50;
		stroke-dashoffset: 50;
		transition: stroke-dashoffset 0.4s 0.25s;
	}
	.report .crack {
		stroke-dashoffset: 0;
	}
	.report .laptop {
		transform: rotate(-7deg) translateY(3px);
	}
	.laptop {
		transform-box: fill-box;
		transform-origin: 0 100%;
		transition: transform 0.4s 0.2s;
	}
	.ok {
		opacity: 0;
		transform: scale(0.4);
		transform-box: fill-box;
		transform-origin: center;
		transition:
			opacity 0.25s,
			transform 0.5s cubic-bezier(0.3, 1.6, 0.5, 1);
	}
	.clear .ok {
		opacity: 1;
		transform: none;
		transition-delay: 0.8s;
	}
	.words {
		min-height: 4.4rem;
		margin-top: 1rem;
	}
	h2 {
		font-size: 1.25rem;
		font-weight: 600;
		line-height: 1.25;
		animation: in 0.4s;
	}
	p {
		margin-top: 0.25rem;
		color: #d3e7f2;
		line-height: 1.5;
		animation: in 0.4s;
	}
	@keyframes in {
		from {
			opacity: 0;
			transform: translateY(0.5rem);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.item,
		.tag,
		.way,
		.crack,
		.laptop,
		.ok {
			transition: none;
		}
		h2,
		p {
			animation: none;
		}
	}
</style>
