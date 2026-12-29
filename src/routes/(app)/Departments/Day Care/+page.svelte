<script>
	import Blocks from '$lib/offices/mswdo/sister/Blocks.svelte';
	import Sister from '$lib/offices/mswdo/sister/Sister.svelte';

	let { data } = $props();
</script>

<Sister
	dept="Day Care"
	saved={data?.officePageData}
	people={['gonzaga']}
	description="Day care services of Tanauan, Leyte: what day care workers submit to the office, how long each step takes, and who to ask."
>
	{#snippet show()}<Blocks />{/snippet}
</Sister>
