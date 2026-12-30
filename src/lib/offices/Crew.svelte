<script>
	import { enter, words } from './planning/reveal.js';

	/** Staff in groups. people: [name, title?, portrait id?].
	 * `photo` gives the portrait for an id. Offices without portraits are listed by name.
	 * A big team is shown one group at a time. A `wide` group of names takes two columns. */
	let { heading = 'The people behind it', groups, photo = null } = $props();
	const tabs = $derived(
		!!photo && groups.length > 1 && groups.reduce((sum, g) => sum + g.people.length, 0) > 12
	);
	let picked = $state(0);
	const shown = $derived(tabs ? [groups[picked]] : groups);
	const initials = (name) => {
		const parts = name.split(' ').filter((part) => !part.endsWith('.'));
		return parts[0][0] + (parts.length > 1 ? parts.at(-1)[0] : '');
	};
</script>

<section class="crew">
	<h2 use:words>{heading}</h2>
	{#if tabs}
		<div class="names" role="group" aria-label="Teams">
			{#each groups as group, i (group.name)}
				<button aria-pressed={picked === i} onclick={() => (picked = i)}>
					{group.name} <span>{group.people.length}</span>
				</button>
			{/each}
		</div>
	{/if}
	{#key picked}
		<div
			class="groups"
			class:faces={photo}
			class:tabs={shown.length === 1}
			use:enter={{ each: '.group', gap: 90 }}
		>
			{#each shown as group (group.name)}
				<div class="group" class:wide={group.wide && !photo}>
					<h3 class:hidden={tabs}>{group.name}</h3>
					<ul>
						{#each group.people as [name, title, id] (name)}
							{@const face = id && photo?.(id)}
							<li>
								{#if face}
									<picture>
										<source type="image/avif" srcset={face.avif} />
										<img
											src={face.webp}
											alt=""
											width="88"
											height="88"
											loading="lazy"
											decoding="async"
										/>
									</picture>
								{:else if photo}
									<i aria-hidden="true">{initials(name)}</i>
								{/if}
								<div>
									{name}{#if title}<span>{title}</span>{/if}
								</div>
							</li>
						{/each}
					</ul>
				</div>
			{/each}
		</div>
	{/key}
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
		border-bottom: 2px solid var(--ink);
		font-size: 1.125rem;
		font-weight: 600;
	}
	.hidden {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip-path: inset(50%);
	}
	li {
		padding: 0.55rem 0;
		border-bottom: 1px solid #dbe4f0;
		line-height: 1.35;
	}
	li span {
		display: block;
		color: var(--grey);
		font-size: var(--small);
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

	/* With portraits */
	.faces {
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
	}
	.faces li {
		display: flex;
		align-items: center;
		gap: 1rem;
		padding: 0.7rem 0;
	}
	.faces li div {
		min-width: 0;
		font-weight: 600;
	}
	.faces li span {
		font-weight: 400;
	}
	picture,
	i {
		flex: none;
		width: 5.5rem;
		height: 5.5rem;
		overflow: hidden;
		border-radius: 50%;
		background: #e9ede6;
		box-shadow: 0 0 0 1px #17251d1f;
	}
	img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform 0.4s cubic-bezier(0.23, 1, 0.32, 1);
	}
	i {
		display: grid;
		place-items: center;
		color: #2a5a3f;
		font-size: 1.5rem;
		font-style: normal;
		font-weight: 600;
	}
	.tabs {
		grid-template-columns: minmax(0, 1fr);
	}
	.tabs ul {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 17rem), 1fr));
		column-gap: 2.5rem;
	}
	.names {
		display: flex;
		flex-wrap: wrap;
		gap: 0.6rem;
		margin-top: 1.5rem;
	}
	button {
		min-height: 3rem;
		padding: 0.6rem 1.15rem;
		border: 1px solid #2a5a3f66;
		border-radius: 0.6rem;
		color: #1e4430;
		font-weight: 600;
		cursor: pointer;
		transition:
			background-color 0.2s ease,
			color 0.2s ease,
			transform 0.16s cubic-bezier(0.23, 1, 0.32, 1);
	}
	button span {
		margin-left: 0.3rem;
		font-weight: 400;
	}
	button[aria-pressed='true'] {
		background: #2a5a3f;
		color: #fff;
	}
	button:active {
		transform: scale(0.97);
	}
	button:focus-visible {
		outline: 3px solid #2a5a3f;
		outline-offset: 3px;
	}
	@media (hover: hover) and (pointer: fine) {
		button[aria-pressed='false']:hover {
			background: #2a5a3f14;
		}
		li:hover img {
			transform: scale(1.06);
		}
	}
	@media (max-width: 599px) {
		picture,
		i {
			width: 4.5rem;
			height: 4.5rem;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		img,
		button {
			transition: none;
		}
	}
</style>
