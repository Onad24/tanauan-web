<script>
	import Administrator from '$lib/offices/mayor/Administrator.svelte';

	let { data } = $props();
</script>

<Administrator dept="MAO" saved={data?.officePageData} />
