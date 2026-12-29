<script>
	import { enter, words } from './planning/reveal.js';

	/** Staff listed by name, for offices that have not given portraits. people: [name, title?].
	 * A `wide` group takes two columns. */
	let { heading = 'The people behind it', groups } = $props();
</script>

<section class="crew">
	<h2 use:words>{heading}</h2>
	<div class="groups" use:enter={{ each: '.group', gap: 90 }}>
		{#each groups as group (group.name)}
			<div class="group" class:wide={group.wide}>
				<h3>{group.name}</h3>
				<ul>
					{#each group.people as [name, title] (name)}
						<li>
							{name}{#if title}<span>{title}</span>{/if}
						</li>
					{/each}
				</ul>
			</div>
		{/each}
	</div>
</section>

<style>
	.crew {
		padding: clamp(3.5rem, 7vw, 6rem) clamp(1.25rem, 4.5vw, 5rem);
		background: #fff;
	}
	h2 {
		font-size: clamp(1.8rem, 3.2vw, 3.1rem);
		font-weight: 600;
		line-height: 1.05;
		letter-spacing: -0.025em;
	}
	.groups {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr));
		gap: 2rem 2.5rem;
		margin-top: 2rem;
	}
	h3 {
		padding-bottom: 0.6rem;
		border-bottom: 2px solid #181d39;
		font-size: 1.125rem;
		font-weight: 600;
	}
	li {
		padding: 0.55rem 0;
		border-bottom: 1px solid #dbe4f0;
		line-height: 1.35;
	}
	@media (min-width: 900px) {
		.wide {
			grid-column: span 2;
		}
		.wide ul {
			columns: 2;
			column-gap: 2.5rem;
		}
		.wide li {
			break-inside: avoid;
		}
	}
	span {
		display: block;
		color: #4a5170;
		font-size: 0.9375rem;
	}
</style>
