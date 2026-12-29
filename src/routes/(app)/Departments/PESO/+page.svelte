<script>
	import Units from '$lib/offices/health/Units.svelte';
	import { openHelp } from '$lib/offices/health/open.js';
	import Sister from '$lib/offices/mswdo/sister/Sister.svelte';
	import Badge from '$lib/offices/peso/Badge.svelte';
	import BestPeso from '$lib/offices/peso/BestPeso.svelte';
	import Scholar from '$lib/offices/peso/Scholar.svelte';
	import { peso, staff } from '$lib/offices/peso/content.js';

	let { data } = $props();
	let role = $state('seeker');
	let want = $state(null);

	function choose(id) {
		want = null;
		role = id;
	}
	function pick(id, program) {
		role = id;
		want = { id: program };
		openHelp();
	}
</script>

<Sister
	dept="PESO"
	saved={data?.officePageData}
	book={peso}
	need={role}
	{want}
	people={['retaga']}
	charter="/citizens-charter/peso"
	links={[['All offices', '/Offices']]}
	near="Ground floor"
	formsOf="PESO"
	description="Find a job, join a student work program, apply for a scholarship, start a livelihood or hire workers in Tanauan, Leyte. See the papers to bring and the forms to fill up."
>
	{#snippet show()}<Badge {role} {choose} {pick} />{/snippet}
	{#snippet more()}
		<Scholar apply={() => pick('student', 'scholarship')} />
		<Units book={peso} units={[{ name: 'Staff', people: staff }]} />
		<BestPeso />
	{/snippet}
</Sister>
