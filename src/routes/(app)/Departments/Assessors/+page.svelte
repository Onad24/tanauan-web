<script>
	import { assessor, crew } from '$lib/offices/assessor/content.js';
	import Lot from '$lib/offices/assessor/Lot.svelte';
	import Crew from '$lib/offices/Crew.svelte';
	import Sister from '$lib/offices/mswdo/sister/Sister.svelte';

	let { data } = $props();
	let chosen = $state('copy');
	const want = $derived({ id: chosen });
</script>

<Sister
	dept="Assessors"
	saved={data?.officePageData}
	book={assessor}
	need="assessor"
	{want}
	people={['orit']}
	charter="/citizens-charter/assessor"
	links={[
		['All offices', '/Offices'],
		['Planning Office', '/Departments/Planning']
	]}
	near="Ground floor"
	description="Tax declarations, certified copies and property certificates in Tanauan, Leyte. See what to bring when you buy, build on or correct a property."
>
	{#snippet show()}<Lot {chosen} pick={(id) => (chosen = id)} />{/snippet}
	{#snippet more()}<Crew heading="The people who keep the records" groups={crew} />{/snippet}
</Sister>
