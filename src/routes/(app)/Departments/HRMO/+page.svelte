<script>
	import Sister from '$lib/offices/mswdo/sister/Sister.svelte';
	import { hrmo, staff } from '$lib/offices/hrmo/content.js';
	import Seat from '$lib/offices/hrmo/Seat.svelte';
	import Units from '$lib/offices/health/Units.svelte';

	let { data } = $props();
	let chosen = $state('permanent');
	const want = $derived({ id: chosen });
</script>

<Sister
	dept="HRMO"
	saved={data?.officePageData}
	book={hrmo}
	need="ask"
	{want}
	people={['tizon']}
	charter="/citizens-charter/hr"
	links={[
		['PESO, for other jobs', '/Departments/PESO'],
		['All offices', '/Offices']
	]}
	description="Apply for a job, internship or work immersion at the municipal hall of Tanauan, Leyte, or get a certificate of employment."
>
	{#snippet show()}<Seat {chosen} pick={(id) => (chosen = id)} />{/snippet}
	{#snippet more()}<Units
			book={hrmo}
			units={[{ name: 'Staff', people: staff.slice(1) }]}
		/>{/snippet}
</Sister>
