<script>
	import Sister from '../mswdo/sister/Sister.svelte';
	import { mayor } from './content.js';
	import Hall from './Hall.svelte';

	/** The Administrator's page, shared by its two addresses */
	let { dept, saved } = $props();
</script>

<Sister
	{dept}
	{saved}
	book={mayor}
	people={['abando']}
	charter="/citizens-charter"
	links={[
		['All offices', '/Offices'],
		["Mayor's Office", '/Departments/Mayors-Office']
	]}
	description="Find the right office at the municipal hall of Tanauan, Leyte, and learn what the Municipal Administrator does."
>
	{#snippet show()}<Hall />{/snippet}
</Sister>
