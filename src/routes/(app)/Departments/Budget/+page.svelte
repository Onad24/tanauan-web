<script>
	import Sister from '$lib/offices/mswdo/sister/Sister.svelte';
	import { budget } from '$lib/offices/budget/content.js';
	import Fit from '$lib/offices/budget/Fit.svelte';

	let { data } = $props();
	let chosen = $state('barangay');
	const want = $derived({ id: chosen });
</script>

<Sister
	dept="Budget"
	saved={data?.officePageData}
	book={budget}
	need="ask"
	{want}
	people={['martija']}
	charter="/citizens-charter/budget"
	links={[
		['Accounting', '/Departments/Accounting'],
		['All offices', '/Offices']
	]}
	description="Barangay and SK budget review, purchase requests and obligation slips at the Municipal Budget Office of Tanauan, Leyte."
>
	{#snippet show()}<Fit {chosen} pick={(id) => (chosen = id)} />{/snippet}
</Sister>
