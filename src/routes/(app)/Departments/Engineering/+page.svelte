<script>
	import Crew from '$lib/offices/Crew.svelte';
	import Blueprint from '$lib/offices/engineering/Blueprint.svelte';
	import { crew, engineering } from '$lib/offices/engineering/content.js';
	import Stages from '$lib/offices/engineering/Stages.svelte';
	import Sister from '$lib/offices/mswdo/sister/Sister.svelte';

	let { data } = $props();
	let chosen = $state('build');
	const want = $derived({ id: chosen });
</script>

<Sister
	dept="Engineering"
	saved={data?.officePageData}
	book={engineering}
	need="permit"
	{want}
	people={['soliva']}
	charter="/citizens-charter/engineering"
	links={[
		['Planning Office', '/Departments/Planning'],
		['All offices', '/Offices']
	]}
	near="Ground floor"
	formsOf="Engineering"
	description="Building, fencing, electrical, water, occupancy and burial permits in Tanauan, Leyte. See the papers to bring, the fees and the forms to fill up."
>
	{#snippet show()}<Blueprint {chosen} pick={(id) => (chosen = id)} />{/snippet}
	{#snippet before()}<Stages />{/snippet}
	{#snippet more()}<Crew
			heading="The people who check and build"
			groups={crew}
			photo={engineering.photo}
		/>{/snippet}
</Sister>
