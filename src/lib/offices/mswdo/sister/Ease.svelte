<script>
	import { onMount } from 'svelte';

	/** Makes this page easier to see and hear. `zoom` and `strong` are applied by the page. */
	let { zoom = $bindable(), strong = $bindable() } = $props();

	const sizes = [
		[1, 'Normal'],
		[1.18, 'Large'],
		[1.36, 'Largest']
	];
	let voice = $state(false); // the browser can read aloud
	let reading = $state(false);

	function read() {
		speechSynthesis.cancel();
		if (reading) {
			reading = false;
			return;
		}
		const help = document.getElementById('help');
		const parts = [
			help.querySelector('h2').textContent,
			...[...help.querySelectorAll('.stop')].map((stop) =>
				[stop.querySelector('h3'), ...stop.querySelectorAll('.what, .after li, .helper p, .note')]
					.filter(Boolean)
					.map((part) =>
						[...part.childNodes]
							.filter((node) => node.nodeType !== Node.COMMENT_NODE)
							.map((node) => node.textContent.trim())
							.filter(Boolean)
							.join(', ')
					)
					.join('. ')
			)
		];
		reading = true;
		parts.forEach((text, i) => {
			const line = new SpeechSynthesisUtterance(text);
			line.lang = 'en-PH';
			line.rate = 0.92;
			if (i === parts.length - 1) line.onend = () => (reading = false);
			line.onerror = () => (reading = false);
			speechSynthesis.speak(line);
		});
	}
	onMount(() => {
		voice = 'speechSynthesis' in window;
		return () => {
			if (voice) speechSynthesis.cancel();
		};
	});
</script>

<div class="ease">
	<h2>Make this page easier for you</h2>
	<div class="row">
		<p id="size">Text size</p>
		<div class="sizes" role="group" aria-labelledby="size">
			{#each sizes as [scale, name], i (name)}
				<button aria-pressed={zoom === scale} onclick={() => (zoom = scale)}>
					<span style:font-size="{1.1 + i * 0.6}rem" aria-hidden="true">A</span>{name}
				</button>
			{/each}
		</div>
	</div>
	<div class="row">
		<p>Stronger colors</p>
		<button class="switch" role="switch" aria-checked={strong} onclick={() => (strong = !strong)}>
			<i aria-hidden="true"></i>{strong ? 'On' : 'Off'}<span class="sr-only">, stronger colors</span
			>
		</button>
	</div>
	{#if voice}
		<div class="row">
			<p>Listen to the steps</p>
			<button class="listen" class:reading onclick={read}>
				<span class="waves" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
				{reading ? 'Stop reading' : 'Read aloud'}
			</button>
		</div>
	{/if}
</div>

<style>
	.ease {
		padding: clamp(1.25rem, 2.5vw, 2.25rem);
		border-radius: 0.6rem;
		background: #262d54;
	}
	h2 {
		font-size: 1.5rem;
		font-weight: 600;
		line-height: 1.2;
	}
	.row {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem 1.5rem;
		margin-top: 1.1rem;
		padding-top: 1.1rem;
		border-top: 1px solid #4b568c;
	}
	p {
		font-weight: 600;
	}
	.sizes {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}
	button {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		min-height: 3rem;
		padding: 0.4rem 1.1rem;
		border-radius: 0.4rem;
		background: #181d39;
		font-weight: 600;
		cursor: pointer;
		transition:
			background 0.25s,
			color 0.25s;
	}
	button:hover,
	[aria-pressed='true'],
	.reading {
		background: #fccb04;
		color: #181d39;
	}
	button:focus-visible {
		outline: 3px solid #fff;
		outline-offset: 2px;
	}
	.sizes span {
		font-family: 'Saira', 'Inter', sans-serif;
		line-height: 1;
	}
	.switch i {
		position: relative;
		width: 2.6rem;
		height: 1.4rem;
		border-radius: 1rem;
		background: #6673ad;
	}
	.switch i::after {
		position: absolute;
		top: 0.2rem;
		left: 0.2rem;
		width: 1rem;
		height: 1rem;
		border-radius: 50%;
		background: #fff;
		content: '';
		transition: transform 0.3s cubic-bezier(0.3, 1.6, 0.5, 1);
	}
	[aria-checked='true'] i {
		background: #0674a8;
	}
	[aria-checked='true'] i::after {
		transform: translateX(1.2rem);
	}
	.waves {
		display: flex;
		align-items: center;
		gap: 3px;
		height: 1.2rem;
	}
	.waves i {
		width: 3px;
		height: 45%;
		background: currentColor;
	}
	.waves i:nth-child(even) {
		height: 90%;
	}
	.reading .waves i {
		animation: talk 0.7s infinite alternate;
	}
	.reading .waves i:nth-child(2) {
		animation-delay: -0.25s;
	}
	.reading .waves i:nth-child(3) {
		animation-delay: -0.5s;
	}
	@keyframes talk {
		to {
			height: 20%;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		button,
		.switch i::after,
		.reading .waves i {
			animation: none;
			transition: none;
		}
	}
</style>
