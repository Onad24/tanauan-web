<script>
	import { enter, words } from '$lib/offices/planning/reveal.js';
	import Copy from '$lib/contact/Copy.svelte';
	import Dial from '$lib/contact/Dial.svelte';
	import Say from '$lib/contact/Say.svelte';
	import { needs, radio, teams } from '$lib/contact/lines.js';

	let chosen = $state('hurt');
	const right = $derived(needs.find(([id]) => id === chosen)[2]);
</script>

<svelte:head>
	<title>Emergency & Public Hotlines | Tanauan, Leyte</title>
	<meta
		name="description"
		content="Hotlines for rescue, fire, police, the health unit and the municipal hall of Tanauan, Leyte, and what to say when you call."
	/>
</svelte:head>

<main>
	<Dial {chosen} pick={(id) => (chosen = id)} />

	<section class="all" id="contacts-section">
		<h2 use:words>All hotlines</h2>
		<ul use:enter={{ each: 'li', gap: 80 }}>
			{#each teams as team (team.id)}
				<li class:on={team.id === right}>
					<div>
						<h3>{team.name}</h3>
						<p>{team.text}</p>
					</div>
					{#if team.reply}
						<p class="reply"><span>Response</span>{team.reply}</p>
					{/if}
					<div class="numbers">
						{#each team.numbers as number (number.tel)}
							<div class:short={number.tel === '911'}>
								<a
									href="tel:{number.tel}"
									aria-label="Call {team.name}, {number.text}{number.network
										? `, ${number.network}`
										: ''}"
									>{number.text}{#if number.network}<small>{number.network}</small>{/if}</a
								>
								<Copy text={number.text} label="Copy {number.text}" />
							</div>
						{/each}
					</div>
				</li>
			{/each}
		</ul>
		<div class="radio">
			<div>
				<h3>VHF radio channels</h3>
				<p>For people with a two-way radio.</p>
			</div>
			<dl>
				{#each radio as [name, channel] (name)}
					<div>
						<dt>{name}</dt>
						<dd>{channel} MHz</dd>
					</div>
				{/each}
			</dl>
		</div>
	</section>

	<Say {chosen} />

	<section class="visit">
		<div>
			<h2>Not an emergency?</h2>
			<p>For administrative concerns, visit Municipal Offices during local business hours.</p>
		</div>
		<div class="links">
			<a class="main" href="/Offices">Find an office</a>
			<a href="/FAQ">Read common questions</a>
		</div>
	</section>
</main>

<style>
	main {
		color: #181d39;
	}
	h2,
	h3 {
		font-family: 'Saira', 'Inter', sans-serif;
		font-weight: 600;
	}
	h2 {
		font-size: clamp(1.7rem, 2.8vw, 2.5rem);
		line-height: 1.05;
		letter-spacing: -0.025em;
	}
	.all {
		padding: clamp(2.5rem, 4.5vw, 4rem) clamp(1.25rem, 6vw, 7rem);
		background: #fff;
	}
	ul {
		margin-top: 1.25rem;
	}
	li {
		position: relative;
		display: grid;
		grid-template-columns: minmax(0, 1fr) 10rem 19.5rem;
		align-items: center;
		gap: 0.75rem clamp(1.5rem, 4vw, 4rem);
		padding: 1.1rem 0;
		border-top: 1px solid #c3cbde;
	}
	li::before {
		content: '';
		position: absolute;
		inset: -1px auto auto 0;
		width: 100%;
		height: 3px;
		background: #0674a8;
		transform: scaleX(0);
		transform-origin: left;
		transition: transform 0.5s cubic-bezier(0.2, 0.8, 0.25, 1);
	}
	li.on::before {
		transform: none;
	}
	h3 {
		font-size: 1.25rem;
		line-height: 1.25;
	}
	h3 + p {
		max-width: 32rem;
		margin-top: 0.2rem;
		color: #434a6b;
		font-size: 0.9375rem;
		line-height: 1.5;
	}
	.reply {
		font-weight: 600;
	}
	.reply span {
		display: block;
		color: #434a6b;
		font-size: 0.875rem;
		font-weight: 400;
	}
	.numbers {
		display: grid;
		grid-column: 3;
		gap: 0.4rem;
	}
	.numbers small {
		margin-left: 0.6rem;
		color: #434a6b;
		font-family: 'Inter', sans-serif;
		font-size: 0.875rem;
		font-weight: 400;
	}
	.numbers .short a {
		font-size: 2.5rem;
		line-height: 1;
	}
	.radio {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
		gap: 1rem clamp(1.5rem, 4vw, 4rem);
		padding-top: 1.5rem;
		border-top: 1px solid #c3cbde;
	}
	.radio dl {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.75rem clamp(1.5rem, 3vw, 3rem);
	}
	.radio dl div {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 1rem;
	}
	.radio dd {
		font-family: 'Saira', 'Inter', sans-serif;
		font-size: 1.125rem;
		font-weight: 600;
		white-space: nowrap;
	}
	.numbers > div {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		color: #0674a8;
	}
	.numbers a {
		padding: 0.5rem 0;
		font-family: 'Saira', 'Inter', sans-serif;
		font-size: 1.3125rem;
		font-weight: 600;
		white-space: nowrap;
		text-decoration: underline;
		text-decoration-color: transparent;
		text-underline-offset: 0.25em;
		transition: text-decoration-color 0.25s;
	}
	.numbers a:hover {
		text-decoration-color: currentColor;
	}
	.visit {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 1.5rem 3rem;
		padding: clamp(2.25rem, 4vw, 3.25rem) clamp(1.25rem, 6vw, 7rem);
		background: #181d39;
		color: #fff;
	}
	.visit h2 {
		font-size: clamp(1.5rem, 2.2vw, 2rem);
	}
	.visit p {
		margin-top: 0.5rem;
		color: #d3daf0;
	}
	.links {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
	}
	.links a {
		padding: 0.85rem 1.25rem;
		border-radius: 0.4rem;
		box-shadow: inset 0 0 0 1.5px #8f9ac9;
		font-weight: 600;
		transition:
			background 0.25s,
			color 0.25s;
	}
	.links .main {
		background: #fccb04;
		box-shadow: none;
		color: #181d39;
	}
	.links a:hover {
		background: #fff;
		color: #181d39;
	}
	main :global(:is(a, button):focus-visible) {
		outline: 3px solid #6cb6dc;
		outline-offset: 2px;
	}
	@media (max-width: 899px) {
		li {
			grid-template-columns: minmax(0, 1fr) 19.5rem;
		}
		.reply {
			grid-row: 2;
		}
		.numbers {
			grid-row: 1 / 3;
			grid-column: 2;
		}
	}
	@media (max-width: 899px) {
		.radio,
		.radio dl {
			grid-template-columns: minmax(0, 1fr);
		}
	}
	@media (max-width: 599px) {
		li {
			grid-template-columns: minmax(0, 1fr);
		}
		.reply,
		.numbers {
			grid-row: auto;
			grid-column: auto;
		}
		.reply span {
			display: inline;
			margin-right: 0.4rem;
		}
	}
	@media (max-width: 359px) {
		.numbers a {
			font-size: 1.125rem;
		}
		.numbers > div {
			gap: 0.5rem;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		li::before,
		.numbers a,
		.links a {
			transition: none;
		}
	}
</style>
