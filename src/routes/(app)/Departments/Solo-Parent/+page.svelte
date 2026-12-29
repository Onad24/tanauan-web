<script>
	import House from '$lib/offices/mswdo/sister/House.svelte';
	import Sister from '$lib/offices/mswdo/sister/Sister.svelte';

	let { data } = $props();
	let ages = $state([7]);
	const young = $derived(ages.filter((age) => age <= 22).length);
	const notes = $derived({
		births: young
			? `${young} ${young === 1 ? 'certificate' : 'certificates'}, one for each child 22 years old and below`
			: 'For children 22 years old and below. Ask the office if all your children are older.'
	});
</script>

<Sister
	dept="Solo-Parent"
	saved={data?.officePageData}
	need="solo-parent"
	{notes}
	people={['capilo']}
	description="Get a Solo Parent ID in Tanauan, Leyte. See how many birth certificates to bring, the other papers, the fee and where to submit them."
>
	{#snippet show()}<House bind:ages />{/snippet}
</Sister>
