<script>
	import Heartbeat from '$lib/offices/health/Heartbeat.svelte';
	import Units from '$lib/offices/health/Units.svelte';
	import { health, units } from '$lib/offices/health/content.js';
	import { openHelp } from '$lib/offices/health/open.js';
	import Sister from '$lib/offices/mswdo/sister/Sister.svelte';

	let { data } = $props();
	let want = $state(null);

	function pick(id) {
		want = { id };
		openHelp();
	}
</script>

<Sister
	dept="Health Office"
	saved={data?.officePageData}
	book={health}
	need="health"
	{want}
	people={['santo']}
	charter="/citizens-charter/health"
	links={[
		['Sanitation', '/Departments/Sanitation'],
		['Dental', '/Departments/Dental']
	]}
	near="Barangay Buntay"
	formsOf="Health Office"
	description="Health services in Tanauan, Leyte: the days for check-ups, vaccines, prenatal care and health certificates, with the papers to bring and the fees."
>
	{#snippet show()}<Heartbeat {pick} />{/snippet}
	{#snippet more()}<Units book={health} {units} />{/snippet}
</Sister>
