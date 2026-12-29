<script>
	import { facts } from '$lib/charter/facts.js';

	const soon = [
		'Business Permit Application (PDF)',
		'Request for Assessment Review (PDF)',
		'Payment Slip (PDF)'
	];
	const ready = Object.values(facts).flatMap((office) =>
		(office.forms ?? []).map((form) => ({ ...form, office: office.title }))
	);
</script>

<ul>
	{#each ready as form (form.href)}
		<li>
			<a href={form.href} target="_blank" rel="noopener">
				<svg viewBox="0 0 24 24" aria-hidden="true"
					><path d="M6 3h8l4 4v14H6z" /><path class="down" d="M12 10v7M9 14l3 3 3-3" /></svg
				>
				<strong>{form.name}</strong>
				<span>{form.office}</span>
			</a>
		</li>
	{/each}
	{#each soon as name (name)}
		<li>
			<div>
				<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8l4 4v14H6z" /></svg>
				<strong>{name}</strong>
				<span>Coming soon</span>
			</div>
		</li>
	{/each}
</ul>

<style>
	ul {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(17rem, 1fr));
		gap: 0.75rem;
	}
	:is(a, div) {
		display: grid;
		height: 100%;
		grid-template-columns: 2.4rem 1fr;
		align-content: center;
		gap: 0 0.9rem;
		padding: 0.9rem 1rem;
		border-radius: 0.4rem;
	}
	a {
		background: #fff;
		transition:
			background 0.25s,
			color 0.25s;
	}
	a:hover {
		background: #181d39;
		color: #fff;
	}
	div {
		border: 1.5px dashed #9aa5c4;
		color: #4c5677;
	}
	svg {
		width: 2.4rem;
		grid-row: span 2;
		align-self: center;
		fill: none;
		stroke: #0674a8;
		stroke-linecap: round;
		stroke-linejoin: round;
		stroke-width: 1.5;
	}
	div svg {
		stroke: #9aa5c4;
	}
	a:hover svg {
		stroke: #fccb04;
	}
	a:hover .down {
		animation: drop 0.7s infinite;
	}
	@keyframes drop {
		from {
			opacity: 0;
			transform: translateY(-4px);
		}
	}
	strong {
		font-weight: 600;
	}
	span {
		font-size: 0.844rem;
	}
	a:focus-visible {
		outline: 3px solid #0674a8;
		outline-offset: 2px;
	}
	@media (prefers-reduced-motion: reduce) {
		a:hover .down {
			animation: none;
		}
	}
</style>
