<script>
	/** A small shop on a Tanauan street. What you ask the office for happens to the shop. */
	let { chosen, pick } = $props();
	const stories = [
		['new', 'I am opening a business'],
		['renew', 'I am renewing my permit'],
		['move', 'I am moving it'],
		['owner', 'It has a new owner'],
		['close', 'I am closing it'],
		['ride', 'I drive a tricycle or motorcycle'],
		['pedal', 'I drive a pedicab or e-trike'],
		['copy', 'I need a certified copy'],
		['certificate', 'I need another certificate']
	];
	const papers = $derived(['copy', 'certificate'].includes(chosen));
</script>

<div>
	<svg viewBox="0 0 600 316" class={chosen} class:papers aria-hidden="true">
		<g fill="#2a3260">
			<path d="M20 118h92v164H20zM492 96h88v186h-88z" />
			<path fill="#232a54" d="M112 150h62v132h-62zM430 138h62v144h-62z" />
		</g>
		<path fill="#3a4478" d="M0 282h600v34H0z" />
		<path stroke="#8b95b5" stroke-width="3" stroke-dasharray="26 20" d="M0 300h600" />
		<path class="lot" d="M190 280V106h220v174" />

		<g class="shop">
			<path fill="#fff" d="M190 100h220v182H190z" />
			<path fill="#dbe4f0" d="M390 100h20v182h-20z" />
			<!-- Inside, seen when the shutter is up -->
			<path fill="#181d39" d="M206 164h116v118H206z" />
			<g class="goods">
				<path fill="#2c3668" d="M206 164h116v118H206z" />
				<path stroke="#8b95b5" stroke-width="3" d="M212 200h104M212 232h104" />
				<g fill="#fccb04"><path d="M220 182h12v17h-12zM264 214h16v17h-16z" /></g>
				<g fill="#fff"><path d="M238 187h12v12h-12zM290 184h16v15h-16zM222 219h14v12h-14z" /></g>
				<g fill="#0674a8"><path d="M258 180h22v19h-22zM242 216h15v15h-15zM290 218h18v13h-18z" /></g>
				<path fill="#cdd6e6" d="M206 252h116v30H206z" />
			</g>
			<svg x="206" y="164" width="116" height="118" viewBox="0 0 116 118">
				<g class="shutter">
					<path fill="#b9c6dc" d="M0 0h116v118H0z" />
					<path
						stroke="#8b95b5"
						stroke-width="3"
						d="M0 13h116M0 27h116M0 41h116M0 55h116M0 69h116M0 83h116M0 97h116M0 111h116"
					/>
				</g>
			</svg>
			<!-- The permit hangs on the wall -->
			<g class="permit">
				<path fill="#fff" stroke="#181d39" stroke-width="3" d="M338 176h40v52h-40z" />
				<path stroke="#8b95b5" stroke-width="3" d="M345 188h26M345 197h26" />
				<circle cx="358" cy="213" r="7" fill="#0674a8" />
			</g>
			{#each [0, 1, 2, 3, 4, 5, 6, 7] as i (i)}
				<path fill={i % 2 ? '#fff' : '#0674a8'} d="M{180 + i * 30} 134h30v18a15 13 0 0 1-30 0z" />
			{/each}
			<path fill="#055a83" d="M190 122h220l10 12H180z" />
			<g class="sign">
				<path fill="#fccb04" d="M226 66h148v38H226z" />
				<path fill="none" stroke="#181d39" stroke-width="5" d="M246 85h70M328 85h26" />
			</g>
			<g class="sign fresh">
				<path fill="#fff" d="M226 66h148v38H226z" />
				<path fill="none" stroke="#0674a8" stroke-width="5" d="M246 85h34M292 85h62" />
			</g>
			<g class="closed">
				<path fill="#181d39" stroke="#fccb04" stroke-width="3" d="M232 204h64v30h-64z" />
				<path stroke="#fccb04" stroke-width="4" d="M244 219h40" />
			</g>
		</g>

		<g class="tricycle">
			<circle cx="66" cy="282" r="17" /><circle cx="160" cy="282" r="17" />
			<circle cx="112" cy="286" r="13" />
			<path fill="#0674a8" stroke="none" d="M34 214h82l10 60H34z" />
			<path fill="#181d39" stroke="none" d="M44 226h46v22H44z" />
			<path fill="#fccb04" stroke="none" d="M26 204h108l12 12H26z" />
			<path d="M118 268h26l-10-34M144 268l16 14M134 234h18M106 246h22" />
		</g>
		<g class="pedicab">
			<circle cx="60" cy="280" r="20" /><circle cx="160" cy="280" r="20" />
			<path fill="#fccb04" stroke="none" d="M30 206h68v10H30z" />
			<path fill="#0674a8" stroke="none" d="M34 238h54v28H34z" />
			<path d="M38 214v26M90 214v26M88 264l30 14 24-34M118 278h42l-18-34M108 246h20M134 236h16" />
			<path d="M118 278l-6-28" />
		</g>
		<g class="sheet two">
			<path fill="#b9c6dc" d="M264 92h104v136H264z" />
		</g>
		<g class="sheet">
			<path fill="#fff" d="M248 76h104v136H248z" />
			<path stroke="#8b95b5" stroke-width="5" d="M264 98h72M264 116h72M264 134h44" />
			<circle cx="322" cy="176" r="19" fill="none" stroke="#0674a8" stroke-width="5" />
			<path fill="none" stroke="#0674a8" stroke-width="5" d="M313 176l7 7 12-13" />
		</g>
	</svg>
	<div class="stories" role="group" aria-label="What do you need from the office?">
		{#each stories as [id, text] (id)}
			<button aria-pressed={chosen === id} onclick={() => pick(id)}>{text}</button>
		{/each}
	</div>
</div>

<style>
	svg {
		display: block;
		width: 100%;
	}
	svg svg {
		width: auto;
	}
	.lot {
		fill: none;
		stroke: #7f8cc4;
		stroke-width: 3;
		stroke-dasharray: 10 8;
	}
	g {
		transform-box: fill-box;
		transform-origin: 50% 100%;
		transition:
			opacity 0.35s,
			transform 0.8s cubic-bezier(0.3, 1.15, 0.4, 1);
	}
	/* Moving: the shop leaves its lot and lands farther along the street */
	.move .shop {
		transform: translateX(-164px);
	}
	.shutter {
		transform-origin: 50% 0;
		transform: scaleY(0.07);
		transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
		animation: open 1.1s 0.5s cubic-bezier(0.5, 0, 0.2, 1) backwards;
	}
	@keyframes open {
		from {
			transform: none;
		}
	}
	.close .shutter {
		transform: none;
	}
	.closed {
		transform-origin: 50% 0;
	}
	svg:not(.close) .closed {
		opacity: 0;
		transform: translateY(-1.5rem);
	}
	.close .closed {
		transition-delay: 0.6s;
	}
	.close .permit {
		opacity: 0;
		transform: translateY(3rem) rotate(12deg);
	}
	.new .permit {
		animation: hang 0.8s 1.2s cubic-bezier(0.3, 1.5, 0.5, 1) backwards;
	}
	@keyframes hang {
		from {
			opacity: 0;
			transform: translateY(-3rem) scale(1.8);
		}
	}
	/* Renewing: the old permit turns over to the new one */
	.renew .permit {
		transform-origin: 50% 50%;
		animation: turn 1s 0.2s cubic-bezier(0.4, 0, 0.2, 1);
	}
	@keyframes turn {
		50% {
			transform: scale(1.9) rotateY(180deg);
		}
		to {
			transform: rotateY(360deg);
		}
	}
	.sign {
		transform-origin: 50% 50%;
	}
	svg:not(.owner) .fresh,
	.owner .sign:not(.fresh) {
		opacity: 0;
		transform: scaleY(0);
	}
	.owner .fresh {
		transition-delay: 0.3s;
	}
	.tricycle,
	.pedicab {
		fill: #181d39;
		stroke: #fff;
		stroke-width: 6;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	svg:not(.ride) .tricycle,
	svg:not(.pedal) .pedicab {
		opacity: 0;
		transform: translateX(-14rem);
	}
	.ride .shop,
	.pedal .shop {
		transform: translateX(28px);
	}
	.papers .shop {
		opacity: 0.25;
	}
	svg:not(.papers) .sheet {
		opacity: 0;
		transform: translateY(5rem) scale(0.7);
	}
	.papers .two {
		transition-delay: 0.12s;
	}
	.stories {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		margin-top: 1rem;
	}
	button {
		padding: 0.5rem 0.85rem;
		border: 1px solid #7f8cc4;
		border-radius: 0.3rem;
		color: #fff;
		font-weight: 600;
		text-align: left;
		cursor: pointer;
		transition:
			background 0.2s,
			color 0.2s;
	}
	button:hover {
		background: #2c3668;
	}
	[aria-pressed='true'],
	[aria-pressed='true']:hover {
		border-color: #fccb04;
		background: #fccb04;
		color: #181d39;
	}
	button:focus-visible {
		outline: 3px solid #fff;
		outline-offset: 3px;
	}
	@media (prefers-reduced-motion: reduce) {
		svg *,
		button {
			animation: none !important;
			transition: none !important;
		}
	}
</style>
