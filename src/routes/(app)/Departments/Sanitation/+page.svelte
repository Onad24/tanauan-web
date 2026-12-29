<script>
	import Street from '$lib/offices/health/Street.svelte';
	import { health } from '$lib/offices/health/content.js';
	import { openHelp } from '$lib/offices/health/open.js';
	import Sister from '$lib/offices/mswdo/sister/Sister.svelte';

	let { data } = $props();
	let want = $state(null);

	function pick(id) {
		want = { id };
		openHelp();
	}
</script>

<Sister
	dept="Sanitation"
	saved={data?.officePageData}
	book={health}
	need="sanitation"
	{want}
	people={['artogue', 'salubon', 'ripalda']}
	charter="/citizens-charter/health"
	links={[['Health Office', '/Departments/Health Office']]}
	near="Barangay Buntay"
	description="Get a sanitary permit or health card in Tanauan, Leyte, ask for chlorine for your water, or report a sanitation problem. See the papers to bring and how long it takes."
>
	{#snippet show()}<Street chosen={want?.id} {pick} />{/snippet}
</Sister>
