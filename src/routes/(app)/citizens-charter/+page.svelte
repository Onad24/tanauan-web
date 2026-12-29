<script>
	import Desk from '$lib/charter/Desk.svelte';
	import { find } from '$lib/charter/finder.js';
	import { search } from '$lib/charter/search.svelte.js';

	const found = $derived(find(search.words, search.group));
	const billboard = '/CITIZENS CHARTER/CC BILLBOARD - 8 x 14.25 feet.webp';

	const pledge = [
		[
			'Serve',
			'with trained personnel from Mondays to Fridays, 8:00 AM to 5:00 PM, with proper identification and decorum.'
		],
		['Ensure', 'promptness, courtesy, and efficiency in the delivery of our services.'],
		['Respond', 'to complaints with utmost confidentiality and proper action.'],
		[
			'Value',
			'every citizen’s comments, suggestions, and special needs, including differently-abled, pregnant women, and senior citizens.'
		],
		[
			'Empower',
			'the public through 24/7 access to information on policies, programs, activities, and services via our social media and other channels.'
		]
	];
	let letter = $state(0);
</script>

<svelte:head>
	<meta
		name="description"
		content="Find any service of the Municipality of Tanauan: where to go, what to bring, how long it takes and what it costs."
	/>
</svelte:head>

<Desk list={found} />

<section class="pledge" id="pledge">
	<h2>Performance pledge</h2>
	<p>We, the officials and employees of the Local Government Unit of Tanauan, Leyte, commit to:</p>
	<div class="letters">
		{#each pledge as [verb, text], i (i)}
			<button
				class:on={letter === i}
				aria-expanded={letter === i}
				onclick={() => (letter = i)}
				onpointerenter={(e) => e.pointerType === 'mouse' && (letter = i)}
			>
				<b aria-hidden="true">{verb[0]}</b>
				<span><strong>{verb}</strong> {text}</span>
			</button>
		{/each}
	</div>
	<p>All these we pledge, because you deserve no less.</p>
</section>

<section class="about">
	<div id="vision">
		<h2>Our vision</h2>
		<p>
			A most delightful living community in Eastern Visayas of humane, vigilant, dynamic, empowered
			men and women in a healthy and well-protected environment, with a diversified and competitive
			economy having first-rate and safe infrastructures under a responsive, supportive,
			participative, and pro-active leadership.
		</p>
	</div>
	<div id="mission">
		<h2>Our mission</h2>
		<p>
			The Municipal Government of Tanauan shall take the lead in the integration and implementation
			of programs, projects, and activities, promote strong multi-sectoral partnerships, and
			mobilize resources through a strong political will and unity of purpose.
		</p>
	</div>
	<a class="board" href={billboard} target="_blank" rel="noopener">
		<span class="window"
			><img
				src="/CITIZENS CHARTER/CC BILLBOARD - 8 x 14.25 feet.webp"
				alt=""
				loading="lazy"
				decoding="async"
			/></span
		>
		<span>Open the official Citizen's Charter billboard</span>
	</a>
	<div id="redress">
		<h2>When something goes wrong</h2>
		<p>
			We are committed to providing quality service to all our constituents and clients. While we
			strive to succeed at all times, there may be occasions when things go wrong. Clients have the
			right to report issues, and we admit our mistakes, offer full apologies, and take corrective
			actions.
		</p>
	</div>
	<div id="feedback">
		<h2>Tell us what you think</h2>
		<p>
			Information, suggestions, and comments may be forwarded via email or through our feedback
			form, which can also be placed in the Suggestion Box at the entrance of the Municipal Town
			Hall.
		</p>
		<p id="contact">
			Hon. Ma. Gina E. Merilo, Municipal Mayor<br />
			<a href="mailto:mayor@tanauan.gov.ph">mayor@tanauan.gov.ph</a>
		</p>
	</div>
</section>

<style>
	h2 {
		font:
			600 1.25rem/1.2 'Saira',
			sans-serif;
	}
	.pledge {
		margin-top: 2.5rem;
		padding: 1.5rem 1.6rem;
		border-radius: 0.4rem;
		background: #181d39;
		color: #fff;
	}
	.letters {
		display: flex;
		gap: 0.4rem;
		margin: 1rem 0;
	}
	/* The chosen letter opens wide and the others make room */
	.letters button {
		display: flex;
		height: 7.5rem;
		min-width: 0;
		flex: 1 1 0;
		align-items: center;
		gap: 1.1rem;
		padding: 0 1.1rem;
		overflow: hidden;
		border-radius: 0.35rem;
		background: #2c3462;
		text-align: left;
		transition:
			flex-grow 0.55s cubic-bezier(0.3, 1, 0.3, 1),
			background 0.3s,
			color 0.3s;
	}
	.letters .on {
		flex-grow: 6;
		background: #fccb04;
		color: #181d39;
	}
	.letters b {
		flex: none;
		font:
			600 4.25rem/1 'Saira',
			sans-serif;
		transition: transform 0.5s cubic-bezier(0.3, 1.6, 0.5, 1);
	}
	.letters .on b {
		transform: scale(1.12);
	}
	.letters span {
		width: 24rem;
		flex: none;
		font-size: 0.969rem;
		line-height: 1.4;
		opacity: 0;
		transition: opacity 0.15s;
	}
	.letters .on span {
		opacity: 1;
		transition: opacity 0.3s 0.25s;
	}
	strong {
		font-weight: 600;
	}
	.about {
		display: grid;
		grid-template-columns: 1fr 1fr 1.1fr;
		gap: 1.5rem 2.25rem;
		margin-top: 2.25rem;
	}
	.about p {
		margin-top: 0.4rem;
	}
	.about a {
		font-weight: 600;
		text-decoration: underline;
		text-underline-offset: 0.25em;
	}
	.board {
		display: grid;
		grid-row: 1 / span 2;
		grid-column: 3;
		align-content: start;
		gap: 0.6rem;
	}
	.window {
		display: block;
		overflow: hidden;
		border-radius: 0.4rem;
	}
	.window img {
		width: 100%;
		height: auto;
		transform-origin: 50% 0;
		transition: transform 0.9s cubic-bezier(0.2, 0.8, 0.3, 1);
	}
	.board:hover img {
		transform: scale(1.35);
	}
	:is(button, a):focus-visible {
		outline: 3px solid #0674a8;
		outline-offset: 2px;
	}
	.letters button:focus-visible {
		outline-color: #fff;
	}
	@media (max-width: 859px) {
		.pledge {
			padding-inline: 1.1rem;
		}
		.letters {
			flex-direction: column;
		}
		.letters button {
			height: 3.1rem;
			flex: none;
			transition:
				height 0.4s cubic-bezier(0.3, 1, 0.3, 1),
				background 0.3s,
				color 0.3s;
		}
		.letters .on {
			height: 8.75rem;
		}
		.letters b {
			width: 1.9rem;
			font-size: 2.1rem;
		}
		.letters span {
			width: auto;
			flex: 1;
			font-size: 0.906rem;
			opacity: 1;
		}
		.letters button:not(.on) span {
			height: 1.3rem;
			overflow: hidden;
		}
		.about {
			grid-template-columns: minmax(0, 1fr);
		}
		.board {
			grid-row: auto;
			grid-column: 1;
		}
	}
</style>
