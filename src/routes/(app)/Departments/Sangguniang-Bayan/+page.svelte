<script>
	import Sister from '$lib/offices/mswdo/sister/Sister.svelte';
	import { council } from '$lib/offices/council/content.js';
	import Hall from '$lib/offices/council/Hall.svelte';

	let { data } = $props();
	let chosen = $state('copy');
	const want = $derived({ id: chosen });
</script>

<Sister
	dept="Sangguniang-Bayan"
	saved={data?.officePageData}
	book={council}
	need="ask"
	{want}
	people={['kapunan']}
	charter="/citizens-charter/sanggunian"
	links={[
		['Council members', '/Officials'],
		["Vice Mayor's Office", '/Departments/Vice-Mayors-Office'],
		['All offices', '/Offices']
	]}
	description="Get a certified copy of an ordinance, accredit your group or submit a barangay budget to the Sangguniang Bayan of Tanauan, Leyte."
>
	{#snippet show()}<Hall {chosen} pick={(id) => (chosen = id)} />{/snippet}
</Sister>
