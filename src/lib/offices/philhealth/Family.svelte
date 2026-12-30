<script>
	import Picks from '../Picks.svelte';
	/** The three things the desk's form is for */
	const reasons = {
		join: ['Register', 'For someone who has no PhilHealth number yet.'],
		add: ['Add a dependent', 'Put a family member in your record, like a new baby.'],
		fix: ['Correct my record', 'Change a wrong or old detail, like your name or address.']
	};
	let chosen = $state('join');
</script>

<svg viewBox="0 0 600 250" class={chosen} aria-hidden="true">
	<path fill="#084c73" d="M0 0h600v250H0z" />
	<path fill="#fff" d="M60 36h480v178H60z" />
	<path fill="#7cc7ea" d="M60 36h480v26H60z" />
	<g class="who one">
		<circle cx="150" cy="112" r="22" fill="#d9b38c" />
		<path fill="#181d39" d="M126 112a24 26 0 0 1 48 0q-24-16-48 0zM112 190q0-46 38-46t38 46z" />
	</g>
	<g class="who two">
		<circle cx="216" cy="146" r="15" fill="#d9b38c" />
		<path fill="#fccb04" d="M190 190q0-26 26-26t26 26z" /><path
			fill="#181d39"
			d="M200 146a16 18 0 0 1 32 0q-16-10-32 0z"
		/>
	</g>
	<g stroke="#b9c6dc" stroke-width="9" stroke-linecap="round">
		<path d="M290 96h190M290 164h120" /><path class="old" d="M290 130h150" />
	</g>
	<path
		class="new"
		fill="none"
		stroke="#7cc7ea"
		stroke-width="9"
		stroke-linecap="round"
		pathLength="1"
		d="M290 130h190"
	/>
	<g class="pen"
		><path fill="#fccb04" d="M482 126l34-46 12 9-34 46-15 6z" /><path
			fill="#181d39"
			d="M479 141l3-15 12 9z"
		/></g
	>
</svg>
<p aria-live="polite">
	<strong>{reasons[chosen][0]}</strong>{reasons[chosen][1]} Bring the same papers.
</p>
<Picks
	options={Object.entries(reasons).map(([id, r]) => [id, r[0]])}
	{chosen}
	pick={(id) => (chosen = id)}
/>

<style>
	svg {
		display: block;
		width: 100%;
	}
	.who,
	.pen,
	.new {
		transition:
			opacity 0.3s,
			transform 0.6s cubic-bezier(0.3, 1.4, 0.5, 1);
	}
	.two,
	.pen {
		opacity: 0;
		transform: translate(24px, 14px);
	}
	.add .two,
	.fix .pen {
		opacity: 1;
		transform: none;
	}
	.new {
		stroke-dasharray: 1;
		stroke-dashoffset: 1;
		opacity: 0;
		transition: stroke-dashoffset 0.8s;
	}
	.fix .new {
		stroke-dashoffset: 0;
		opacity: 1;
	}
	p {
		min-height: 4.6rem;
		margin-top: 1rem;
		line-height: 1.55;
	}
	strong {
		display: block;
		font-size: 1.1875rem;
	}
	@media (prefers-reduced-motion: reduce) {
		.who,
		.pen,
		.new {
			transition: none;
		}
	}
</style>
