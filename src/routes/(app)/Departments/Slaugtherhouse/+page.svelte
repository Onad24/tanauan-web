<script>
	import { slaughter } from '$lib/offices/slaughter/content.js';
	import Planner from '$lib/offices/slaughter/Planner.svelte';
	import Sister from '$lib/offices/mswdo/sister/Sister.svelte';

	let { data } = $props();
	let animal = $state('hog');
	const want = $derived({ id: 'animal', answer: animal });
</script>

<Sister
	dept="Slaugtherhouse"
	saved={data?.officePageData}
	book={slaughter}
	need="slaughter"
	{want}
	people={['tiu', 'morot', 'tolibas', 'catudio', 'nolasco']}
	charter="/citizens-charter/ABATTOIR"
	near="The slaughterhouse is in Barangay Maribi"
	links={[
		['All offices', '/Offices'],
		['Market Office', '/Departments/Market']
	]}
	description="Bring a hog or cattle to the Tanauan slaughterhouse. See when your meat will be ready, the papers to bring and how it is inspected."
>
	{#snippet show()}<Planner bind:animal />{/snippet}
</Sister>
