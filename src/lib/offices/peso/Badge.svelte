<script>
	import { peso } from './content.js';

	/** An ID badge on a lanyard. Choosing who you are flips it to what the office can do for you. */
	let { role, choose, pick } = $props();
	const need = $derived(peso.needs.find((n) => n.id === role));
	let turned = $state(false); // no flip on arrival
</script>

<div class="desk">
	<div class="roles" role="group" aria-label="Who are you?">
		<h2>I am</h2>
		{#each peso.needs as n (n.id)}
			<button
				aria-pressed={role === n.id}
				onclick={() => {
					turned = true;
					choose(n.id);
				}}>{n.name.replace(/^./, (c) => c.toLowerCase())}</button
			>
		{/each}
	</div>
	<div class="hang">
		{#key role}
			<div class="swing">
				<div class="strap" aria-hidden="true"></div>
				<div class="clip" aria-hidden="true"></div>
				<div class="badge" class:turned>
					<svg viewBox="0 0 160 150" aria-hidden="true">
						<path fill="#eef2f8" d="M0 0h160v150H0z" />
						<path
							fill={role === 'employer' ? '#181d39' : role === 'business' ? '#fff' : '#0674a8'}
							d="M22 150c0-36 22-48 58-48s58 12 58 48z"
						/>
						<path fill="#c98f63" d="M68 82h24v24q-12 10-24 0z" />
						<path fill="#1d1a22" d="M50 62c-4-44 64-44 60 0l-3 12H53z" />
						<ellipse cx="80" cy="66" rx="25" ry="29" fill="#d9a077" />
						<path fill="#1d1a22" d="M55 58c2-26 48-26 50 0-14 0-22-5-28-12-4 7-12 12-22 12z" />
						<path
							fill="none"
							stroke="#1d1a22"
							stroke-width="2.5"
							stroke-linecap="round"
							d="M69 67v2M91 67v2M72 80q8 6 16 0"
						/>
						<g class="wear">
							{#if role === 'student'}
								<path fill="#181d39" d="M80 10l44 17-44 17-44-17z" />
								<path fill="#181d39" d="M58 34v12q22 10 44 0V34l-22 9z" />
								<path fill="none" stroke="#fccb04" stroke-width="3" d="M116 30v22" />
								<path fill="#fccb04" d="M112 51h8l2 13h-12z" />
							{:else if role === 'seeker'}
								<path fill="#fccb04" d="M53 44c0-40 54-40 54 0z" />
								<path fill="#e0b200" d="M46 42h68v7H46zM75 13h10v29H75z" />
							{:else if role === 'business'}
								<path fill="#0674a8" d="M52 112h56v38H52z" />
								<path
									fill="none"
									stroke="#0674a8"
									stroke-width="6"
									d="M56 114l8-12M104 114l-8-12"
								/>
								<path fill="#fccb04" d="M66 126h28v14H66z" />
							{:else if role === 'abroad'}
								<path fill="#fccb04" d="M112 108h40v42h-40z" />
								<path fill="none" stroke="#181d39" stroke-width="4" d="M124 108v-9h16v9" />
								<path fill="#e0b200" d="M120 108h5v42h-5zM139 108h5v42h-5z" />
							{:else}
								<path fill="#fff" d="M64 102l16 20 16-20 6 3-14 36H72L58 105z" />
								<path fill="#fccb04" d="M75 114h10l-2 8 5 24-8 4-8-4 5-24z" />
							{/if}
						</g>
					</svg>
					<div class="text">
						<h3>{need.name}</h3>
						<ul>
							{#each need.programs as program (program.id)}
								<li>
									<button onclick={() => pick(role, program.id)}>{program.label}</button>
								</li>
							{/each}
						</ul>
					</div>
				</div>
			</div>
		{/key}
	</div>
</div>

<style>
	.desk {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 20rem);
		align-items: center;
		gap: 2rem clamp(1.5rem, 4vw, 4rem);
	}
	h2 {
		margin-bottom: 0.5rem;
		font-size: 1.375rem;
		font-weight: 600;
	}
	.roles button {
		position: relative;
		display: block;
		width: 100%;
		padding: 0.8rem 0;
		border-bottom: 1px solid #46518c;
		color: #d3daf0;
		font-family: 'Saira', 'Inter', sans-serif;
		font-size: 1.25rem;
		font-weight: 600;
		text-align: left;
		cursor: pointer;
		transition:
			padding 0.35s cubic-bezier(0.2, 0.8, 0.25, 1),
			color 0.25s;
	}
	.roles button::after {
		content: '';
		position: absolute;
		inset: auto 0 -1px;
		height: 3px;
		background: #fccb04;
		transform: scaleX(0);
		transform-origin: 0 50%;
		transition: transform 0.45s cubic-bezier(0.2, 0.8, 0.25, 1);
	}
	.roles button:hover {
		padding-left: 0.6rem;
		color: #fff;
	}
	.roles [aria-pressed='true'] {
		color: #fccb04;
	}
	.roles [aria-pressed='true']::after {
		transform: none;
	}
	button:focus-visible {
		outline: 3px solid #fff;
		outline-offset: 3px;
	}
	.hang {
		height: 34rem;
		perspective: 70rem;
	}
	.swing {
		display: flex;
		flex-direction: column;
		align-items: center;
		transform-origin: 50% -9rem;
		transform-style: preserve-3d;
		animation: swing 2.6s ease-out;
	}
	@keyframes swing {
		0% {
			transform: rotate(-7deg);
		}
		18% {
			transform: rotate(5deg);
		}
		38% {
			transform: rotate(-3deg);
		}
		58% {
			transform: rotate(1.6deg);
		}
		78% {
			transform: rotate(-0.7deg);
		}
	}
	.strap {
		width: 1.6rem;
		height: 12rem;
		margin-top: -9rem;
		background: linear-gradient(90deg, #055a83, #0674a8 30% 70%, #055a83);
		/* Fades out before it reaches the site menu */
		mask-image: linear-gradient(#0000 58%, #000 76%);
	}
	.clip {
		width: 2.6rem;
		height: 0.9rem;
		border-radius: 0.2rem;
		background: #cdd6e6;
	}
	.badge {
		width: 100%;
		overflow: hidden;
		border-top: 1.1rem solid #fccb04;
		border-radius: 0.7rem;
		background: #fff;
		color: #181d39;
	}
	.turned {
		animation: flip 0.7s cubic-bezier(0.2, 0.8, 0.25, 1);
	}
	@keyframes flip {
		from {
			transform: rotateY(-180deg);
		}
	}
	svg {
		display: block;
		width: 100%;
		height: 10rem;
		background: #eef2f8;
	}
	.wear {
		transform-box: fill-box;
		transform-origin: 50% 100%;
		animation: wear 0.55s 0.45s cubic-bezier(0.3, 1.6, 0.5, 1) backwards;
	}
	@keyframes wear {
		from {
			opacity: 0;
			transform: translateY(-2rem);
		}
	}
	.text {
		padding: 0.9rem 1.15rem 0.6rem;
	}
	h3 {
		font-size: 1.25rem;
		font-weight: 600;
	}
	ul {
		margin-top: 0.4rem;
	}
	li {
		border-top: 1px solid #dbe4f0;
	}
	li button {
		width: 100%;
		padding: 0.45rem 0;
		color: #0674a8;
		font-weight: 600;
		text-align: left;
		cursor: pointer;
		transition:
			padding 0.25s,
			color 0.25s;
	}
	li button:hover {
		padding-left: 0.5rem;
		color: #181d39;
	}
	li button:focus-visible {
		outline-color: #0674a8;
	}
	@media (prefers-reduced-motion: reduce) {
		.swing,
		.turned,
		.wear {
			animation: none;
		}
		button,
		.roles button::after {
			transition: none;
		}
	}
	@media (max-width: 1099px) {
		.desk {
			grid-template-columns: minmax(0, 1fr);
			justify-items: center;
		}
		.roles {
			width: 100%;
		}
		.hang {
			width: min(100%, 20rem);
			height: 29rem;
		}
		.strap {
			height: 3rem;
			margin-top: 0;
			mask-image: linear-gradient(#0000, #000 40%);
		}
		.swing {
			transform-origin: 50% 0;
		}
	}
	@media (max-width: 599px) {
		.desk {
			gap: 0.75rem;
		}
		.roles {
			display: flex;
			flex-wrap: wrap;
			gap: 0.5rem;
		}
		h2 {
			width: 100%;
			margin: 0;
		}
		.roles button {
			width: auto;
			padding: 0.5rem 0.85rem;
			border: 1px solid #7f8cc4;
			border-radius: 0.4rem;
			font-size: 1rem;
		}
		.roles button:hover {
			padding-left: 0.85rem;
		}
		.roles button::after {
			display: none;
		}
		.roles [aria-pressed='true'] {
			border-color: #fccb04;
			background: #fccb04;
			color: #181d39;
		}
	}
</style>
