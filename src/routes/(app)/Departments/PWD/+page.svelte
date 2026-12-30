<script>
	import Ease from '$lib/offices/mswdo/sister/Ease.svelte';
	import Sister from '$lib/offices/mswdo/sister/Sister.svelte';

	let { data } = $props();
	let strong = $state(false);
	let zoom = $state(1);
</script>

<div class:strong class:big={zoom > 1} style:zoom>
	<Sister
		dept="PWD"
		saved={data?.officePageData}
		need="disability"
		people={['cinco']}
		description="Get a PWD ID in Tanauan, Leyte, or file a complaint as a person with disability. See the papers to bring and what happens next."
	>
		{#snippet show()}<Ease bind:zoom bind:strong />{/snippet}
	</Sister>
</div>

<style>
	/* Black, white and yellow only, with thicker lines */
	.strong :global(:is(.opening, .show, .visit, .ease)) {
		background: #000;
		color: #fff;
	}
	.strong :global(.opening .plain) {
		box-shadow: inset 0 0 0 2px #fff;
		color: #fff;
	}
	.strong :global(.ease) {
		box-shadow: inset 0 0 0 2px #fff;
	}
	.strong :global(:is(.about, .route, .note)) {
		background: #fff;
		color: #000;
	}
	.strong :global(:is(.words p, .visit dt)) {
		color: #fff;
	}
	.strong :global(:is(.route small, .route dt, .hint, .tools button)) {
		color: #000;
	}
	.strong :global(:is(.box, .pin, .options label)) {
		border-color: #000;
		border-width: 3px;
	}
	.strong :global(.options .on) {
		background: #000;
	}
	.strong :global(.what) {
		font-weight: 700;
	}
	/* Bigger text needs the full width of a tablet */
	@media (max-width: 1199px) {
		.big :global(:is(.opening, .body, .about)) {
			grid-template-columns: minmax(0, 1fr);
		}
		.big :global(.side) {
			position: static;
			order: 1;
		}
	}
</style>
