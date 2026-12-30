<script>
	import Sister from '$lib/offices/mswdo/sister/Sister.svelte';
	import { custodian, staff } from '$lib/offices/custodian/content.js';
	import Stockroom from '$lib/offices/custodian/Stockroom.svelte';
	import Crew from '$lib/offices/Crew.svelte';

	let { data } = $props();
	let chosen = $state('borrow');
	const want = $derived({ id: chosen });
</script>

<Sister
	dept="MPCO"
	saved={data?.officePageData}
	book={custodian}
	need="property"
	{want}
	people={['fiel']}
	charter="/citizens-charter"
	links={[
		['General Services Office', '/Departments/GSO'],
		['All offices', '/Offices']
	]}
	description="Borrow municipal property, get a property receipt, report lost or damaged property, or get cleared at the Municipal Property Custodian Office of Tanauan, Leyte."
>
	{#snippet show()}<Stockroom {chosen} pick={(id) => (chosen = id)} />{/snippet}
	{#snippet more()}<Crew
			heading="The people who will help you"
			groups={[
				{ name: 'Office staff', people: staff.slice(1).map((s) => [s.name, s.title, s.id]) }
			]}
			photo={custodian.photo}
		/>{/snippet}
</Sister>
