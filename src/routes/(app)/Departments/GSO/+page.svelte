<script>
	import Sister from '$lib/offices/mswdo/sister/Sister.svelte';
	import { gso, staff } from '$lib/offices/gso/content.js';
	import Event from '$lib/offices/gso/Event.svelte';
	import Crew from '$lib/offices/Crew.svelte';

	let { data } = $props();
	let chosen = $state('borrow');
	const want = $derived({ id: chosen });
</script>

<Sister
	dept="GSO"
	saved={data?.officePageData}
	book={gso}
	need="ask"
	{want}
	people={['ramos-eugenio']}
	charter="/citizens-charter/gso"
	links={[['All offices', '/Offices']]}
	description="Borrow tents, tables, chairs or a sound system, or reserve a public venue in Tanauan, Leyte. Plan your event and get a ready request letter."
>
	{#snippet show()}<Event {chosen} pick={(id) => (chosen = id)} />{/snippet}
	{#snippet more()}<Crew
			heading="The people who will help you"
			groups={[
				{ name: 'Office staff', wide: true, people: staff.slice(1).map((s) => [s.name, s.title]) }
			]}
		/>{/snippet}
</Sister>
