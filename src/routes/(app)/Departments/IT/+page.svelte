<script>
	import Sister from '$lib/offices/mswdo/sister/Sister.svelte';
	import Screen from '$lib/offices/it/Screen.svelte';

	let { data } = $props();
</script>

<Sister
	dept="IT"
	saved={data?.officePageData}
	charter="/citizens-charter"
	links={[
		['Questions and answers', '/FAQ'],
		['All offices', '/Offices']
	]}
	description="What you can already do on the website of Tanauan, Leyte, and what the IT Office does."
>
	{#snippet show()}<Screen />{/snippet}
</Sister>
