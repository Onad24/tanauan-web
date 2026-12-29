<script>
	import Desk from '$lib/charter/Desk.svelte';
	import FeeFinder from '$lib/charter/FeeFinder.svelte';
	import { facts } from '$lib/charter/facts.js';
	import { fees } from '$lib/charter/fees.js';
	import { services } from '$lib/charter/services.js';

	let { slug } = $props();

	const office = $derived(facts[slug]);
	const list = $derived(services.filter((s) => s.office === slug));
</script>

<Desk {list} office />

{#if slug === 'planning'}
	<div class="fees"><FeeFinder {fees} /></div>
{/if}

<section class="office">
	<dl>
		{#each office.about as [name, text] (name)}
			<div>
				<dt>{name}</dt>
				<dd>{text}</dd>
			</div>
		{/each}
		{#if office.focal}
			<div>
				<dt>Focal person</dt>
				<dd>{office.focal}</dd>
			</div>
		{/if}
	</dl>
	<div class="links">
		{#if office.document}
			<a class="paper" href={office.document} target="_blank" rel="noopener">
				<span class="window"
					><img src={office.document} alt="" loading="lazy" decoding="async" /></span
				>
				<span>Open the official charter document</span>
			</a>
		{/if}
		{#each office.forms ?? [] as form (form.href)}
			<a href={form.href} target="_blank" rel="noopener">{form.name}</a>
		{/each}
		<a href={office.visit}>Visit the office page</a>
	</div>
</section>

<style>
	.fees {
		margin-top: 1.75rem;
	}
	.office {
		display: grid;
		grid-template-columns: minmax(0, 1fr) 15rem;
		align-items: start;
		gap: 1.5rem 2.5rem;
		margin-top: 2rem;
		padding-top: 1.5rem;
		border-top: 1px solid #b4bed6;
	}
	dl {
		columns: 2;
		column-gap: 2.25rem;
	}
	dl div {
		margin-bottom: 1.1rem;
		break-inside: avoid;
	}
	dt {
		margin-bottom: 0.15rem;
		font:
			600 1.0625rem/1.25 'Saira',
			sans-serif;
	}
	.links {
		display: grid;
		gap: 0.75rem;
	}
	a {
		font-weight: 600;
		text-decoration: underline;
		text-underline-offset: 0.25em;
	}
	.paper {
		display: grid;
		gap: 0.5rem;
	}
	.window {
		display: block;
		height: 8.5rem;
		overflow: hidden;
		border-radius: 0.4rem;
	}
	/* The document scrolls past its window on hover */
	img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: 50% 0;
		transition: object-position 1.6s cubic-bezier(0.3, 0.6, 0.3, 1);
	}
	.paper:hover img {
		object-position: 50% 100%;
	}
	a:focus-visible {
		outline: 3px solid #0674a8;
		outline-offset: 3px;
	}
	@media (max-width: 859px) {
		.office {
			grid-template-columns: minmax(0, 1fr);
		}
		dl {
			columns: 1;
		}
	}
</style>
