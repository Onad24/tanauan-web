<script>
	import { parallax } from './motion.js';

	/**
	 * Page header for the Our Municipality section.
	 * `into` is the background of the section that follows, so the ridge line blends into it.
	 */
	let {
		title,
		lead = '',
		image = '',
		position = 'center',
		into = 'white',
		aside = undefined,
		children = undefined
	} = $props();

	const fills = {
		white: { page: 'bg-white', ridge: 'text-white' },
		mist: { page: 'bg-mist', ridge: 'text-mist' },
		deep: { page: 'bg-ink', ridge: 'text-ink' },
		lagoon: { page: 'bg-lagoon', ridge: 'text-lagoon' }
	};
</script>

<!-- The header takes the next section's color; the dark layer stops 2px short so no seam shows -->
<header class="relative overflow-hidden text-white {fills[into].page}">
	<div class="absolute inset-x-0 top-0 bottom-0.5 bg-deep" aria-hidden="true"></div>
	{#if image}
		<div class="absolute inset-x-0 top-0 bottom-0.5" use:parallax={0.3} aria-hidden="true">
			<img
				src={image}
				alt=""
				class="h-full w-full object-cover"
				style="object-position: {position}"
			/>
		</div>
		<div class="shade absolute inset-x-0 top-0 bottom-0.5" aria-hidden="true"></div>
	{/if}

	<div
		class="relative mx-auto grid max-w-6xl gap-12 px-6 pt-36 pb-28 md:pt-48 md:pb-44 {aside
			? 'lg:grid-cols-[1fr_auto] lg:items-end lg:gap-20'
			: ''}"
	>
		<div>
			<h1
				class="max-w-4xl font-serif text-[clamp(2.4rem,7vw,5.75rem)] leading-[1.02] font-bold text-balance"
			>
				{title}
			</h1>
			{#if lead}
				<p class="mt-6 max-w-2xl text-lg leading-relaxed md:text-xl">{lead}</p>
			{/if}
			{@render children?.()}
		</div>
		{@render aside?.()}
	</div>

	<svg
		class="absolute inset-x-0 -bottom-0.5 h-14 w-full md:h-24 {fills[into].ridge}"
		viewBox="0 0 1440 120"
		preserveAspectRatio="none"
		aria-hidden="true"
	>
		<path fill="currentColor" d="M0 74C160 30 320 22 520 52s360 44 540 6 270-48 380-34v96H0z" />
	</svg>
</header>

<style>
	.shade {
		background:
			linear-gradient(to right, rgb(6 32 44 / 0.86), rgb(6 32 44 / 0.35) 75%),
			linear-gradient(to top, rgb(6 32 44 / 0.6), transparent 60%);
	}
</style>
