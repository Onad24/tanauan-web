<script>
	import Picks from '../Picks.svelte';
	import { people, vice } from './content.js';

	/** One person, two chairs. Duties from RA 7160, sections 44 to 46 and 445. */
	let role = $state('council');
	const duties = {
		council: [
			'Leads the council',
			'Presides over the sessions of the Sangguniang Bayan, and votes only to break a tie.'
		],
		mayor: [
			'Acts as Mayor',
			'Takes over the work while the Mayor is away or on leave, and becomes Mayor if the post is left empty for good.'
		]
	};
	const face = vice.photo(people[0].id);
</script>

<div class="room" class:moved={role === 'mayor'}>
	<div class="chair"><span>Council</span></div>
	<div class="chair"><span>Mayor</span></div>
	<picture
		><source type="image/avif" srcset={face.avif} /><img
			src={face.webp}
			alt={people[0].name}
			width="332"
			height="332"
		/></picture
	>
</div>
<div class="says" aria-live="polite">
	<h2>{duties[role][0]}</h2>
	<p>{duties[role][1]}</p>
</div>
<Picks
	options={[
		['council', 'When the council meets'],
		['mayor', 'When the Mayor is away']
	]}
	chosen={role}
	pick={(id) => (role = id)}
	label="When"
/>

<style>
	.room {
		position: relative;
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 4%;
		padding: 2.2rem 6% 0;
		background: linear-gradient(#084c73 82%, #2a83b1 0);
	}
	.chair {
		display: flex;
		align-items: flex-end;
		justify-content: center;
		height: 15rem;
		border: 5px solid #9ccbe3;
		border-bottom: 0;
		border-radius: 6rem 6rem 0 0;
		background: #1a73a3;
	}
	span {
		width: 100%;
		padding: 0.6rem;
		background: #fff;
		color: #181d39;
		font-weight: 600;
		text-align: center;
	}
	picture {
		position: absolute;
		top: 4rem;
		left: 27%;
		width: 9rem;
		transform: translateX(-50%);
		transition: left 0.8s cubic-bezier(0.5, 0, 0.2, 1.1);
	}
	.moved picture {
		left: 73%;
	}
	img {
		width: 100%;
		height: auto;
		border: 4px solid #fccb04;
		border-radius: 50%;
	}
	.says {
		min-height: 6.5rem;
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
	@media (max-width: 599px) {
		picture {
			width: 7rem;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		picture {
			transition: none;
		}
	}
</style>
