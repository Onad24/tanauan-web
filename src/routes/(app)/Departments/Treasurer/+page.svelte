<script>
	import { treasurer, units } from '$lib/offices/treasurer/content.js';
	import Cashier from '$lib/offices/treasurer/Cashier.svelte';
	import Quarters from '$lib/offices/treasurer/Quarters.svelte';
	import Units from '$lib/offices/health/Units.svelte';
	import Sister from '$lib/offices/mswdo/sister/Sister.svelte';

	let { data } = $props();
	let chosen = $state('cedula');
	let answer = $state('person');
	const want = $derived({ id: chosen, answer: chosen === 'cedula' ? answer : null });
</script>

<Sister
	dept="Treasurer"
	saved={data?.officePageData}
	book={treasurer}
	need="pay"
	{want}
	people={['prisno', 'garcia']}
	charter="/citizens-charter/treasurer"
	formsOf="Treasurer"
	links={[
		['All offices', '/Offices'],
		['Taxes and fees', '/Tax and Fees'],
		["Assessor's Office", '/Departments/Assessors']
	]}
	description="Compute your cedula, pay your property tax with the 20% discount, and get a tax clearance or transfer certificate in Tanauan, Leyte."
>
	{#snippet show()}<Cashier bind:chosen bind:answer />{/snippet}
	{#snippet before()}<Quarters />{/snippet}
	{#snippet more()}<Units book={treasurer} {units} />{/snippet}
</Sister>
