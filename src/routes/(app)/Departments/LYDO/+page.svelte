<script>
	import Days from '$lib/offices/mswdo/sister/Days.svelte';
	import Sister from '$lib/offices/mswdo/sister/Sister.svelte';

	let { data } = $props();
</script>

<Sister
	dept="LYDO"
	saved={data?.officePageData}
	need="youth"
	people={['ripalda']}
	description="Register your youth organization in Tanauan, Leyte (YORP). See the requirements and when your certificate should be ready."
>
	{#snippet show()}<Days />{/snippet}
</Sister>
