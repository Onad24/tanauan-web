<script>
	import Crew from '$lib/offices/Crew.svelte';
	import Sister from '$lib/offices/mswdo/sister/Sister.svelte';
	import Bid from '$lib/offices/procurement/Bid.svelte';
	import { crew, procurement } from '$lib/offices/procurement/content.js';

	let { data } = $props();
</script>

<Sister
	dept="Procurement"
	saved={data?.officePageData}
	book={procurement}
	need=""
	people={['coronado']}
	charter="/citizens-charter"
	links={[
		['Bids and awards', '/bids-and-awards'],
		['All offices', '/Offices']
	]}
	description="How the municipality of Tanauan, Leyte buys goods and services, from the invitation to bid to the award."
>
	{#snippet show()}<Bid />{/snippet}
	{#snippet more()}<Crew
			heading="The people who canvass and buy"
			groups={crew}
			photo={procurement.photo}
		/>{/snippet}
</Sister>
