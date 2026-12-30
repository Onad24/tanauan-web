<script>
	import Picks from '../Picks.svelte';
	/** What you can already do on this website, typed into a small screen */
	const tasks = {
		bring: [
			'What do I need to bring?',
			"The Citizen's Charter lists the papers, fees and time for each service.",
			'/citizens-charter',
			"Open the Citizen's Charter"
		],
		form: [
			'Where can I get the forms?',
			'Download and print a form at home before you go to the office.',
			'/citizens-charter/forms',
			'See the forms'
		],
		call: [
			'Who do I call for help?',
			'The emergency numbers and office contacts are on one page.',
			'/Contact',
			'See the numbers'
		],
		map: [
			'Is my barangay in danger?',
			'The hazard map shows flood and other risks around the town.',
			'/Community Hazard & Preparedness Interactive Map',
			'Open the hazard map'
		],
		tell: [
			'How was the service?',
			'Tell the town what went well and what did not.',
			'/citizens-charter/feedback',
			'Give feedback'
		]
	};
	let chosen = $state('bring');
	const task = $derived(tasks[chosen]);
</script>

<div class="screen">
	<div class="bar" aria-hidden="true"><i></i><i></i><i></i></div>
	{#key chosen}
		<p class="typed" style:--n={task[0].length}>{task[0]}</p>
		<div class="answer">
			<p>{task[1]}</p>
			<a href={task[2]}>{task[3]}</a>
		</div>
	{/key}
</div>
<Picks
	options={[
		['bring', 'Papers to bring'],
		['form', 'Forms'],
		['call', 'Phone numbers'],
		['map', 'Hazard map'],
		['tell', 'Feedback']
	]}
	{chosen}
	pick={(id) => (chosen = id)}
	label="What do you want to do online?"
/>

<style>
	.screen {
		min-height: 17rem;
		border: 0.6rem solid #6db4d6;
		border-radius: 0.6rem;
		background: #fff;
		color: #181d39;
	}
	.bar {
		display: flex;
		gap: 0.4rem;
		padding: 0.6rem 0.8rem;
		background: #dbe4f0;
	}
	i {
		width: 0.7rem;
		height: 0.7rem;
		border-radius: 50%;
		background: #9fb8ca;
	}
	.typed {
		width: fit-content;
		max-width: calc(100% - 2.5rem);
		margin: 1.6rem 1.25rem 0;
		padding: 0.7rem 0.9rem;
		border: 2px solid #0674a8;
		border-radius: 0.3rem;
		font-size: 1.125rem;
		font-weight: 600;
		animation: type 0.9s steps(var(--n));
	}
	@keyframes type {
		from {
			clip-path: inset(0 100% 0 0);
		}
	}
	.answer {
		padding: 1.2rem 1.25rem;
		animation: show 0.5s 0.8s backwards;
	}
	@keyframes show {
		from {
			opacity: 0;
			transform: translateY(0.8rem);
		}
	}
	.answer p {
		line-height: 1.55;
	}
	a {
		display: inline-block;
		margin-top: 1rem;
		padding: 0.6rem 1rem;
		border-radius: 0.3rem;
		background: #181d39;
		color: #fff;
		font-weight: 600;
	}
	a:hover {
		background: #0674a8;
	}
	a:focus-visible {
		outline: 3px solid #0674a8;
		outline-offset: 2px;
	}
	@media (prefers-reduced-motion: reduce) {
		.typed,
		.answer {
			animation: none;
		}
	}
</style>
