<script>
	import Crew from '$lib/offices/Crew.svelte';
	import { openHelp } from '$lib/offices/health/open.js';
	import { crew, menro } from '$lib/offices/menro/content.js';
	import Sort from '$lib/offices/menro/Sort.svelte';
	import Truck from '$lib/offices/menro/Truck.svelte';
	import Sister from '$lib/offices/mswdo/sister/Sister.svelte';

	let { data } = $props();
	let want = $state(null);

	function request() {
		want = { id: 'pickup' };
		openHelp();
	}
</script>

<Sister
	dept="MENRO"
	saved={data?.officePageData}
	book={menro}
	need="menro"
	{want}
	people={['cinco', 'badion', 'gil']}
	charter="/citizens-charter/environment"
	links={[['All offices', '/Offices']]}
	near="Ground floor"
	description="See when the garbage truck passes your barangay in Tanauan, Leyte, which bin to use, and what to bring for a tree cutting or business certification."
>
	{#snippet show()}<Truck {request} />{/snippet}
	{#snippet before()}<Sort />{/snippet}
	{#snippet more()}<Crew
			heading="The crew that keeps Tanauan clean"
			groups={crew}
			photo={menro.photo}
		/>{/snippet}
</Sister>
