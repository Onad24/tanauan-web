<script>
	import { permits } from '$lib/offices/permits/content.js';
	import Shop from '$lib/offices/permits/Shop.svelte';
	import Sister from '$lib/offices/mswdo/sister/Sister.svelte';

	let { data } = $props();
	let chosen = $state('new');
	const want = $derived({ id: chosen });
</script>

<Sister
	dept="Licensing"
	saved={data?.officePageData}
	book={permits}
	need="permits"
	{want}
	people={['maceda', 'budano', 'malate', 'alabar']}
	charter="/citizens-charter/business-permit"
	links={[
		['All offices', '/Offices'],
		["Treasurer's Office", '/Departments/Treasurer']
	]}
	description="Open, renew, move or close a business in Tanauan, Leyte. See the papers to bring for a business, tricycle or pedicab permit, and get the forms."
>
	{#snippet show()}<Shop {chosen} pick={(id) => (chosen = id)} />{/snippet}
</Sister>
