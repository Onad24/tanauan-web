<script>
	import Sister from '$lib/offices/mswdo/sister/Sister.svelte';
	import { accounting, units } from '$lib/offices/accounting/content.js';
	import Voucher from '$lib/offices/accounting/Voucher.svelte';
	import Units from '$lib/offices/health/Units.svelte';

	let { data } = $props();
	let chosen = $state('certificate');
	const want = $derived({ id: chosen });
</script>

<Sister
	dept="Accounting"
	saved={data?.officePageData}
	book={accounting}
	need="ask"
	{want}
	people={['villegas']}
	charter="/citizens-charter/accounting"
	links={[
		['Budget Office', '/Departments/Budget'],
		['Treasurer', '/Departments/Treasurer'],
		['All offices', '/Offices']
	]}
	description="Get a certificate of no outstanding obligations in Tanauan, Leyte, and follow how the Accounting Office checks and certifies payments."
>
	{#snippet show()}<Voucher {chosen} pick={(id) => (chosen = id)} />{/snippet}
	{#snippet more()}<Units book={accounting} {units} />{/snippet}
</Sister>
