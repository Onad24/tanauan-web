<script>
	import Picks from '../Picks.svelte';
	/** Municipal employees side by side, and the three things they do for each other */
	const ways = {
		care: [
			'They look after each other',
			'Members share help in times of sickness, calamity and emergency.'
		],
		speak: [
			'They speak as one',
			'The association stands up for the rights and welfare of employees.'
		],
		play: ['They grow together', 'Sports, team building and seminars bring the offices closer.']
	};
	let chosen = $state('care');
	const shirts = ['#0674a8', '#fccb04', '#fff', '#9fb8ca', '#6fd08c'];
</script>

<svg viewBox="0 0 600 260" class={chosen} aria-hidden="true">
	<path fill="#084c73" d="M0 0h600v260H0z" /><path fill="#2a83b1" d="M0 222h600v38H0z" />
	<g class="care"
		><path
			fill="#fccb04"
			d="M90 92q210-150 420 0q-35-20-70 0q-35-20-70 0q-35-20-70 0q-35-20-70 0q-35-20-70 0q-35-20-70 0z"
		/><path stroke="#fff" stroke-width="5" d="M300 84v60" /></g
	>
	<g class="speak"
		><path fill="#fff" d="M130 26h340v58H320l-20 22-20-22H130z" /><path
			stroke="#7cc7ea"
			stroke-width="8"
			stroke-linecap="round"
			d="M160 46h280M160 64h190"
		/></g
	>
	<g class="play"
		><g class="ball"
			><circle cx="300" cy="64" r="24" fill="#f0a04b" /><path
				fill="none"
				stroke="#181d39"
				stroke-width="3"
				d="M276 64h48M300 40v48M284 46q14 18 0 36M316 46q-14 18 0 36"
			/></g
		></g
	>
	{#each shirts as shirt, i (shirt)}
		<g class="person" style:--i={i} transform="translate({140 + i * 80} 222)">
			<path
				fill="none"
				stroke={shirt}
				stroke-width="13"
				stroke-linecap="round"
				class="arms"
				d={chosen === 'care'
					? 'M-20-56q-14 22-20 24M20-56q14 22 20 24'
					: 'M-18-56q-20-10-20-34M18-56q20-10 20-34'}
			/>
			<path fill={shirt} d="M-24 0v-46q0-20 18-20H6q18 0 18 20V0z" /><circle
				cy="-86"
				r="17"
				fill="#d9b38c"
			/><path fill="#181d39" d="M-18-88a18 18 0 0 1 36 0q-18-11-36 0z" />
		</g>
	{/each}
</svg>
<div aria-live="polite">
	<h2>{ways[chosen][0]}</h2>
	<p>{ways[chosen][1]}</p>
</div>
<Picks
	options={[
		['care', 'Welfare'],
		['speak', 'Rights'],
		['play', 'Activities']
	]}
	{chosen}
	pick={(id) => (chosen = id)}
	label="What does TAME do?"
/>

<style>
	svg {
		display: block;
		width: 100%;
	}
	.care,
	.speak,
	.play {
		opacity: 0;
	}
	svg > :is(.care, .speak, .play) {
		transform: translateY(-20px);
		transition:
			opacity 0.3s,
			transform 0.6s cubic-bezier(0.3, 1.5, 0.5, 1);
	}
	svg.care,
	svg.speak,
	svg.play,
	svg.care > .care,
	svg.speak > .speak,
	svg.play > .play {
		opacity: 1;
		transform: none;
	}
	.play .ball {
		animation: bounce 0.5s ease-out 6 alternate;
	}
	@keyframes bounce {
		from {
			transform: translateY(34px);
		}
	}
	.arms {
		transition: d 0.5s;
	}
	div {
		min-height: 5rem;
		margin-top: 1.1rem;
	}
	h2 {
		font-size: 1.375rem;
		font-weight: 600;
	}
	p {
		margin-top: 0.3rem;
		line-height: 1.55;
	}
	@media (prefers-reduced-motion: reduce) {
		svg > g,
		.arms {
			transition: none !important;
		}
		.play .ball {
			animation: none;
		}
	}
</style>
