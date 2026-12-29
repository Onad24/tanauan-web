<script>
	import Sister from '$lib/offices/mswdo/sister/Sister.svelte';
	import { cemetery } from '$lib/offices/cemetery/content.js';
	import Plots from '$lib/offices/cemetery/Plots.svelte';

	let { data } = $props();
	let chosen = $state('grave');
	const want = $derived({ id: 'burial', answer: chosen });
</script>

<Sister
	dept="Cemetery"
	saved={data?.officePageData}
	book={cemetery}
	need="ask"
	{want}
	formsOf="Engineering"
	charter="/citizens-charter/engineering"
	links={[
		['Civil Registrar', '/Departments/Civil Registrar'],
		['Engineering Office', '/Departments/Engineering'],
		['All offices', '/Offices']
	]}
	description="Fees for graves and niches at the public cemetery of Tanauan, Leyte, and what to bring for a burial permit."
>
	{#snippet show()}<Plots {chosen} pick={(id) => (chosen = id)} />{/snippet}
</Sister>
