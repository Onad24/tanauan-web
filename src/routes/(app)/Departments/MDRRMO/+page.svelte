<script>
	import Crew from '$lib/offices/Crew.svelte';
	import Nearest from '$lib/offices/mdrrmo/Nearest.svelte';
	import Road from '$lib/offices/mdrrmo/Road.svelte';
	import { crew, hotlines, mdrrmo, radio } from '$lib/offices/mdrrmo/content.js';
	import Sister from '$lib/offices/mswdo/sister/Sister.svelte';

	let { data } = $props();
</script>

<Sister
	dept="MDRRMO"
	saved={data?.officePageData}
	book={mdrrmo}
	need="request"
	people={['mazo']}
	charter="/citizens-charter"
	links={[['Hazard maps and go bag', '/Community Hazard & Preparedness Interactive Map']]}
	formsOf="MDRRMO"
	description="Call Tanauan Rescue at any hour, find the evacuation center nearest your barangay, and ask for a patient ride, a vehicle, disaster training or an incident certificate."
>
	{#snippet act()}
		<div class="calls">
			{#each hotlines as number, i (number)}
				<a class:first={!i} href="tel:{number.replaceAll('-', '')}">
					<span>{i ? 'Or call' : 'In an emergency, call'}</span>
					{number}
				</a>
			{/each}
			<p>Open 24 hours. Base radio {radio}.</p>
		</div>
	{/snippet}
	{#snippet show()}<Nearest />{/snippet}
	{#snippet before()}<Road />{/snippet}
	{#snippet more()}<Crew heading="The people who come when you call" groups={crew} />{/snippet}
</Sister>

<style>
	.calls {
		display: grid;
		gap: 0.75rem;
		max-width: 22rem;
		margin-top: 1.75rem;
	}
	a {
		padding: 0.75rem 1.25rem 0.85rem;
		border-radius: 0.4rem;
		box-shadow: inset 0 0 0 1.5px var(--shield);
		font-family: 'Saira', 'Inter', sans-serif;
		font-size: 1.625rem;
		font-weight: 600;
		line-height: 1.2;
		transition:
			background 0.25s,
			color 0.25s;
	}
	a:hover {
		background: var(--navy);
		color: #fff;
	}
	.first {
		background: #fccb04;
		box-shadow: inset 0 0 0 1.5px var(--navy);
		color: #181d39;
	}
	a:focus-visible {
		outline: 3px solid var(--navy);
		outline-offset: 3px;
	}
	span {
		display: block;
		font:
			0.9375rem 'Inter',
			sans-serif;
	}
	p {
		color: var(--text);
	}
</style>
