<script>
	/** Four places on a street. Each opens the service it needs. */
	let { chosen, pick } = $props();
	const spots = [
		['permit', 'A food store', 'Sanitary permit'],
		['health-card', 'A food worker', 'Health card'],
		['chlorine', 'A well or pump', 'Chlorine for water'],
		['complaint', 'A dirty drain', 'Report it']
	];
</script>

<div class="wrap">
	<h2>What do you need help with?</h2>
	<div class="street" role="group" aria-label="Services">
		{#each spots as [id, name, service], i (id)}
			<button class={id} class:on={chosen === id} style:--i={i} onclick={() => pick(id)}>
				<svg viewBox="0 0 200 210" aria-hidden="true">
					{#if id === 'permit'}
						<path fill="#1a73a3" d="M22 62h156v132H22z" />
						<path fill="#fccb04" opacity=".22" d="M34 76h132v58H34z" />
						<path fill="#063a58" d="M34 134h132v6H34z" />
						<g class="goods">
							<circle cx="56" cy="124" r="10" fill="#fccb04" />
							<circle cx="76" cy="124" r="10" fill="#fccb04" />
							<circle cx="66" cy="110" r="10" fill="#e0b200" />
							<path fill="#fff" d="M100 98h16v36h-16zM121 106h16v28h-16z" />
							<path fill="#7cc7ea" d="M100 108h16v12h-16zM121 114h16v10h-16z" />
						</g>
						<path fill="#7cc7ea" d="M28 140h144v54H28z" />
						<g class="awning">
							{#each { length: 6 } as _, k (k)}
								<path
									fill={k % 2 ? '#0674a8' : '#fff'}
									d="M{12 + k * 29.4} 46h29.4v26a14.7 12 0 0 1-29.4 0z"
								/>
							{/each}
						</g>
					{:else if id === 'health-card'}
						<path fill="#fff" d="M58 194v-46q0-32 42-32t42 32v46z" />
						<path fill="#7cc7ea" d="M76 128h48v66H76z" />
						<path fill="#7cc7ea" d="M76 118h7v14h-7zM117 118h7v14h-7z" />
						<circle cx="100" cy="86" r="26" fill="#c98f63" />
						<path fill="#fff" d="M73 80q0-30 27-30t27 30z" />
						<path fill="#cdd6e6" d="M70 77h60v7H70z" />
						<g class="card">
							<rect x="118" y="126" width="58" height="40" rx="4" fill="#fccb04" />
							<circle cx="132" cy="141" r="7" fill="#181d39" />
							<path fill="#181d39" d="M145 136h24v4h-24zM145 145h18v4h-18zM125 154h44v4h-44z" />
						</g>
					{:else if id === 'chlorine'}
						<path fill="#4a9cc6" d="M62 188h76v8H62z" />
						<path fill="#7cc7ea" d="M86 84h28v106H86z" />
						<path fill="#055a83" d="M80 76h40v12H80z" />
						<path fill="#7cc7ea" d="M112 104h34v12h-10v12h-14v-12h-10z" />
						<path
							class="handle"
							d="M100 78 46 58"
							stroke="#fff"
							stroke-width="8"
							stroke-linecap="round"
						/>
						<path class="water" d="M129 128v30" stroke="#8fd0ee" stroke-width="7" />
						<path fill="#fff" d="M108 158h44l-6 36h-32z" />
						<path fill="#8fd0ee" d="M108 158h44l-1 7h-42z" />
					{:else}
						<path fill="#4a9cc6" d="M0 150h200v46H0z" />
						<path fill="#063a58" d="M18 156h164l-14 40H32z" />
						<path fill="#59682f" d="M25 176h150l-7 20H32z" />
						<path fill="#fff" d="m58 160 20 6-7 20-20-7z" />
						<path fill="#7cc7ea" d="M100 164h26v13h-26z" />
						<circle cx="146" cy="172" r="10" fill="#9ccbe3" />
						<path
							class="smell"
							d="M66 138q-9-13 0-25t0-25M102 134q-9-13 0-25t0-25M138 138q-9-13 0-25t0-25"
							fill="none"
							stroke="#8f9b55"
							stroke-width="5"
							stroke-linecap="round"
						/>
					{/if}
					<path class="ground" d="M0 197h200" />
				</svg>
				<span><b>{name}</b>{service}</span>
			</button>
		{/each}
	</div>
</div>

<style>
	h2 {
		font-size: 1.375rem;
		font-weight: 600;
	}
	.street {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		margin-top: 1rem;
	}
	button {
		display: flex;
		flex-direction: column;
		text-align: left;
		cursor: pointer;
		animation: rise 0.7s calc(0.3s + var(--i) * 0.11s) cubic-bezier(0.2, 0.8, 0.25, 1) backwards;
	}
	@keyframes rise {
		from {
			opacity: 0;
			transform: translateY(2.5rem);
		}
	}
	svg {
		display: block;
		width: 100%;
		overflow: visible;
	}
	.ground {
		stroke: #9ccbe3;
		stroke-width: 3;
		transition: stroke 0.3s;
	}
	.on .ground,
	button:hover .ground {
		stroke: #fccb04;
	}
	span {
		flex: 1;
		padding: 0.75rem 0.5rem 0.75rem 0.65rem;
		border-radius: 0 0 0.4rem 0.4rem;
		color: #d3e7f2;
		font-size: 0.9375rem;
		line-height: 1.4;
		transition: background 0.25s;
	}
	b {
		display: block;
		color: #fff;
		font-weight: 600;
	}
	.on span,
	button:hover span {
		background: #084c73;
	}
	button:focus-visible {
		outline: 3px solid #fff;
		outline-offset: 3px;
	}
	/* Each place comes alive when it is pointed at */
	.awning,
	.card,
	.handle {
		transition: transform 0.45s cubic-bezier(0.3, 1.6, 0.5, 1);
	}
	.awning {
		transform-origin: 100px 46px;
	}
	button:hover .awning,
	.on .awning {
		transform: scaleY(1.18);
	}
	button:hover .card,
	.on .card {
		transform: translate(-10px, -22px) rotate(-6deg);
	}
	.handle {
		transform-origin: 100px 78px;
	}
	button:hover .handle {
		animation: pump 0.8s infinite alternate ease-in-out;
	}
	.on .handle {
		transform: rotate(-24deg);
	}
	@keyframes pump {
		to {
			transform: rotate(-38deg);
		}
	}
	.water {
		stroke-dasharray: 9 7;
		animation: pour 0.7s linear infinite;
	}
	@keyframes pour {
		from {
			stroke-dashoffset: 16;
		}
	}
	.smell {
		stroke-dasharray: 14 9;
		animation: drift 1.6s linear infinite;
	}
	@keyframes drift {
		to {
			stroke-dashoffset: -23;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		button,
		.water,
		.smell,
		button:hover .handle {
			animation: none;
		}
		.awning,
		.card,
		.handle,
		span,
		.ground {
			transition: none;
		}
	}
	@media (max-width: 599px) {
		.street {
			grid-template-columns: repeat(2, minmax(0, 1fr));
			row-gap: 1rem;
		}
	}
</style>
