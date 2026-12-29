<script>
	import Units from '$lib/offices/health/Units.svelte';
	import Chairs from '$lib/offices/council/Chairs.svelte';
	import { people, vice } from '$lib/offices/council/content.js';
	import Sister from '$lib/offices/mswdo/sister/Sister.svelte';

	let { data } = $props();
</script>

<Sister
	dept="Vice-Mayors-Office"
	saved={data?.officePageData}
	book={vice}
	need="ask"
	people={['kapunan']}
	charter="/citizens-charter/sanggunian"
	links={[
		['Sangguniang Bayan', '/Departments/Sangguniang-Bayan'],
		['All offices', '/Offices']
	]}
	description="What the Vice Mayor of Tanauan, Leyte does, who works in the office, and how to ask for a copy of an ordinance or resolution."
>
	{#snippet show()}<Chairs />{/snippet}
	{#snippet more()}<Units
			book={vice}
			units={[{ name: 'Staff', people: people.slice(1) }]}
		/>{/snippet}
</Sister>
