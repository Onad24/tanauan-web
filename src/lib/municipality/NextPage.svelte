<script>
	/** Closes each page with a link to the next one in the Our Municipality menu. */
	let { href, title } = $props();
</script>

<a
	{href}
	class="group block bg-deep text-white transition-colors hover:bg-lagoon focus-visible:outline-4 focus-visible:-outline-offset-8 focus-visible:outline-gold"
>
	<span class="mx-auto flex max-w-6xl flex-wrap items-baseline gap-x-6 gap-y-1 px-6 py-14 md:py-20">
		<span class="text-lg text-white/80">Next</span>
		<span
			class="font-serif text-3xl font-bold decoration-gold decoration-2 underline-offset-8 group-hover:underline md:text-5xl"
			>{title}</span
		>
	</span>
</a>
