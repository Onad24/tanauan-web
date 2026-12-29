<script>
	import Sister from '$lib/offices/mswdo/sister/Sister.svelte';
	import { agriculture, crew } from '$lib/offices/agriculture/content.js';
	import Land from '$lib/offices/agriculture/Land.svelte';
	import Field from '$lib/offices/agriculture/Field.svelte';
	import Crew from '$lib/offices/Crew.svelte';

	let { data } = $props();
	let chosen = $state('crops');
</script>

<Sister
	dept="Agriculture"
	saved={data?.officePageData}
	book={agriculture}
	need={chosen}
	people={['miranda']}
	charter="/citizens-charter/agriculture"
	links={[['All offices', '/Offices']]}
	description="Seeds, farm machines, crop insurance, boats, fingerlings, livestock and coconut permits in Tanauan, Leyte. See what to bring and get the forms."
>
	{#snippet show()}<Land {chosen} pick={(id) => (chosen = id)} />{/snippet}
	{#snippet more()}<Field /><Crew
			heading="The people for each kind of work"
			groups={crew}
		/>{/snippet}
</Sister>
