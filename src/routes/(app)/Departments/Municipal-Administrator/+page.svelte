<script>
	import Administrator from '$lib/offices/mayor/Administrator.svelte';

	let { data } = $props();
</script>

<Administrator dept="Municipal-Administrator" saved={data?.officePageData} />
