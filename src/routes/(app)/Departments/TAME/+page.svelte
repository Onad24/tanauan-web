<script>
	import Sister from '$lib/offices/mswdo/sister/Sister.svelte';
	import Together from '$lib/offices/tame/Together.svelte';

	let { data } = $props();
</script>

<Sister
	dept="TAME"
	saved={data?.officePageData}
	charter="/citizens-charter"
	links={[
		['HRMO', '/Departments/HRMO'],
		['All offices', '/Offices']
	]}
	description="What the Tanauan Association of Municipal Employees does for the people who work at the municipal hall."
>
	{#snippet show()}<Together />{/snippet}
</Sister>
