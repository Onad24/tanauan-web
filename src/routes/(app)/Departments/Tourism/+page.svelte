<script>
	import Sister from '$lib/offices/mswdo/sister/Sister.svelte';
	import Album from '$lib/offices/visitors/Album.svelte';
	import { tourism } from '$lib/offices/visitors/content.js';

	let { data } = $props();
</script>

<Sister
	dept="Tourism"
	saved={data?.officePageData}
	book={tourism}
	need="ask"
	people={['naraja', 'cobacha', 'borela']}
	charter="/citizens-charter"
	links={[
		['Tourist spots', '/Tourism/Tourist-Spots'],
		['All offices', '/Offices']
	]}
	description="Tour guides, event venues, business endorsement and tourism data from the Municipal Tourism Office of Tanauan, Leyte."
>
	{#snippet show()}<Album />{/snippet}
</Sister>
