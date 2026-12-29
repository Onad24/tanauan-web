<script>
	import Sister from '$lib/offices/mswdo/sister/Sister.svelte';
	import { people, philhealth } from '$lib/offices/philhealth/content.js';
	import Family from '$lib/offices/philhealth/Family.svelte';

	let { data } = $props();
</script>

<Sister
	dept="PhilHealth"
	saved={data?.officePageData}
	book={philhealth}
	need="ask"
	{people}
	formsOf="Health Office"
	charter="/citizens-charter/health"
	links={[
		['Health Office', '/Departments/Health Office'],
		['All offices', '/Offices']
	]}
	description="Register with PhilHealth, add a dependent or correct your record at the PhilHealth desk in Tanauan, Leyte."
>
	{#snippet show()}<Family />{/snippet}
</Sister>
