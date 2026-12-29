<script>
	import Sister from '$lib/offices/mswdo/sister/Sister.svelte';
	import { mayor } from '$lib/offices/mayor/content.js';
	import Tray from '$lib/offices/mayor/Tray.svelte';

	let { data } = $props();
	let chosen = $state('venue');
	const want = $derived({ id: chosen });
</script>

<Sister
	dept="Mayors-Office"
	saved={data?.officePageData}
	book={mayor}
	need="ask"
	{want}
	people={['merilo', 'abando']}
	charter="/citizens-charter"
	links={[
		["Mayor's Corner", '/Mayors Corner'],
		['Municipal Administrator', '/Departments/Municipal-Administrator'],
		['All offices', '/Offices']
	]}
	description="Requests that start at the Mayor's Office of Tanauan, Leyte: what to bring and which office takes care of it."
>
	{#snippet show()}<Tray {chosen} pick={(id) => (chosen = id)} />{/snippet}
</Sister>
