<script>
	import { getDeptDefaults, mergeOfficeData } from '$lib/deptDefaults';
	import { market, crew } from '$lib/offices/market/content.js';
	import Row from '$lib/offices/market/Row.svelte';
	import Crew from '$lib/offices/Crew.svelte';
	import Sister from '$lib/offices/mswdo/sister/Sister.svelte';

	let { data } = $props();
	const hours = $derived(
		mergeOfficeData(getDeptDefaults('Market'), data?.officePageData).schedule?.hours
	);
</script>

<Sister
	dept="Market"
	saved={data?.officePageData}
	book={market}
	need="stall"
	people={['bengero', 'mercado', 'pica']}
	charter="/citizens-charter/market"
	links={[
		['All offices', '/Offices'],
		['Business Permit Office', '/Departments/Licensing']
	]}
	description="Report a problem at the Tanauan public market, or get your stall verified for a business permit. See the papers to bring."
>
	{#snippet show()}<Row {hours} />{/snippet}
	{#snippet more()}<Crew heading="The people who run the market" groups={crew} />{/snippet}
</Sister>
