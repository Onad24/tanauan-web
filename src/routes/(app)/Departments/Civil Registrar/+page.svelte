<script>
	import Units from '$lib/offices/health/Units.svelte';
	import { openHelp } from '$lib/offices/health/open.js';
	import Sister from '$lib/offices/mswdo/sister/Sister.svelte';
	import Book from '$lib/offices/registrar/Book.svelte';
	import Fees from '$lib/offices/registrar/Fees.svelte';
	import { clerks, registrar } from '$lib/offices/registrar/content.js';

	let { data } = $props();
	let want = $state(null);

	function pick(id, answer) {
		want = { id, answer };
		openHelp();
	}
</script>

<Sister
	dept="Civil Registrar"
	saved={data?.officePageData}
	book={registrar}
	need="registrar"
	{want}
	people={['salvana']}
	charter="/citizens-charter/civil-registrar"
	links={[['All offices', '/Offices']]}
	near="2nd floor"
	formsOf="Civil Registrar"
	description="Register a birth, marriage or death in Tanauan, Leyte, get a marriage license or certified copy, or correct a record. See the papers to bring, the fees and how long it takes."
>
	{#snippet show()}<Book {pick} />{/snippet}
	{#snippet more()}
		<Fees />
		<Units book={registrar} units={[{ name: 'Staff', people: clerks }]} />
	{/snippet}
</Sister>
