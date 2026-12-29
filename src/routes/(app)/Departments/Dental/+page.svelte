<script>
	import DentalWeek from '$lib/offices/health/DentalWeek.svelte';
	import Teeth from '$lib/offices/health/Teeth.svelte';
	import { health } from '$lib/offices/health/content.js';
	import Sister from '$lib/offices/mswdo/sister/Sister.svelte';

	let { data } = $props();
</script>

<Sister
	dept="Dental"
	saved={data?.officePageData}
	book={health}
	need="dental"
	people={['leones', 'odtuhan']}
	charter="/citizens-charter/health"
	links={[['Health Office', '/Departments/Health Office']]}
	near="Barangay Buntay"
	formsOf="Health Office"
	description="Dental services in Tanauan, Leyte: the day for tooth extraction, fluoride and fillings, what it costs, and the papers to bring."
>
	{#snippet show()}<Teeth />{/snippet}
	{#snippet before()}<DentalWeek />{/snippet}
</Sister>
