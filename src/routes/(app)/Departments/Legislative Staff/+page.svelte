<script>
	import Sister from '$lib/offices/mswdo/sister/Sister.svelte';
	import { legislative } from '$lib/offices/legislative/content.js';
	import Record from '$lib/offices/legislative/Record.svelte';

	let { data } = $props();
</script>

<Sister
	dept="Legislative Staff"
	saved={data?.officePageData}
	book={legislative}
	need="ask"
	people={['natividad', 'seva', 'obejas']}
	charter="/citizens-charter/sanggunian"
	links={[
		['Sangguniang Bayan', '/Departments/Sangguniang-Bayan'],
		["Vice Mayor's Office", '/Departments/Vice-Mayors-Office'],
		['All offices', '/Offices']
	]}
	description="How a municipal law is made in Tanauan, Leyte, and how to ask the legislative staff for a certified copy."
>
	{#snippet show()}<Record />{/snippet}
</Sister>
