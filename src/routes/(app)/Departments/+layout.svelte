<script>
	let { children } = $props();

	// Every office page shows this note until its design is approved. Set to false to remove it.
	const waitingForApproval = true;
</script>

{#if waitingForApproval}
	<p class="approval" role="note">
		<strong>Experimental design.</strong> This page is waiting for approval.
	</p>
{/if}

{@render children()}

<style>
	.approval {
		padding: 0.6rem 1.25rem;
		border-bottom: 2px solid #f4c31f;
		background: #fdf4d3;
		color: #17251d;
		font-size: 1rem;
		line-height: 1.4;
		text-align: center;
	}
	strong {
		font-weight: 700;
	}
</style>
