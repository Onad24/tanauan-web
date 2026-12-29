<script>
	import { tick } from 'svelte';
	import { calm } from '$lib/offices/planning/reveal.js';
	import Rings from '$lib/offices/mswdo/sister/Rings.svelte';
	import Sister from '$lib/offices/mswdo/sister/Sister.svelte';

	let { data } = $props();
	let age = $state(60);
	let want = $state(null);

	async function pick(id) {
		want = { id };
		await tick();
		document.getElementById('help').scrollIntoView({ behavior: calm() ? 'instant' : 'smooth' });
	}
</script>

<Sister
	dept="OSCA"
	saved={data?.officePageData}
	need="senior"
	{want}
	people={['tolibas', 'niemes']}
	description="Get a Senior Citizen ID in Tanauan, Leyte, or apply for the programs for residents who are 90 or 100 years old. See the papers to bring and where to get them."
>
	{#snippet show()}<Rings bind:age {pick} />{/snippet}
</Sister>
