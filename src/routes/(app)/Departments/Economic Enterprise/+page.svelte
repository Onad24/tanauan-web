<script>
	import Sister from '$lib/offices/mswdo/sister/Sister.svelte';
	import Street from '$lib/offices/enterprise/Street.svelte';

	let { data } = $props();
</script>

<Sister
	dept="Economic Enterprise"
	saved={data?.officePageData}
	charter="/citizens-charter"
	links={[
		['Market', '/Departments/Market'],
		['All offices', '/Offices']
	]}
	description="The public market, slaughterhouse and cemetery of Tanauan, Leyte, and where to go for each."
>
	{#snippet show()}<Street />{/snippet}
</Sister>
