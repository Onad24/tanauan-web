<script>
	import { onMount } from 'svelte';
	import { checklist, clearanceForm, clearancePapers } from './content.js';
	import { enter, words } from './reveal.js';

	let { forms = [] } = $props();

	const KEY = 'planning-clearance-checklist';
	const all = checklist.flatMap((stop) => stop.items.map((item) => item.id));
	let ready = $state([]);
	const left = $derived(all.length - ready.length);

	onMount(() => {
		try {
			const saved = JSON.parse(localStorage.getItem(KEY) ?? '[]');
			ready = all.filter((id) => saved.includes(id));
		} catch {
			// The list still works when the browser blocks storage
		}
	});
	function save() {
		try {
			localStorage.setItem(KEY, JSON.stringify(ready));
		} catch {
			// Nothing to do: ticks last until the page closes
		}
	}
</script>

<section class="papers" id="papers">
	<div class="head">
		<h2 use:words>What to bring</h2>
		<p class="count" aria-live="polite">
			{#if left === 0}
				You have everything. Bring it to the Planning Office.
			{:else}
				{ready.length} of {all.length} ready
			{/if}
		</p>
		<div class="meter" class:full={left === 0} aria-hidden="true">
			{#each all as id, i (id)}<i style:--i={i} class:on={i < ready.length}></i>{/each}
		</div>
		<p>Tick off each paper as you get it. Your ticks stay on this device only.</p>
		<div class="sheet" use:enter={{ delay: 150 }}>
			<h3>Checklist for locational clearance</h3>
			<ul>
				{#each clearancePapers as [id, text] (id)}
					<li class:done={ready.includes(id)}>{text}</li>
				{/each}
			</ul>
		</div>
		{#each [clearanceForm, ...forms] as form (form.url)}
			<a class="file" href={form.url} target="_blank" rel="noopener">Open {form.name}</a>
		{/each}
		<p class="more">
			The <a href="/citizens-charter/planning">Citizen's Charter</a> also lists tax clearance, a technical
			description, technical specifications, and your engineer or architect's PRC license and tax receipt.
			Ask the office which of these your project needs.
		</p>
	</div>
	<div class="stops" use:enter={{ each: '.stop', gap: 110 }}>
		{#each checklist as stop (stop.from)}
			<div class="stop">
				<h3>{stop.from}</h3>
				<ul>
					{#each stop.items as item (item.id)}
						<li>
							<label>
								<input type="checkbox" value={item.id} bind:group={ready} onchange={save} />
								<span class="box" aria-hidden="true"
									><svg viewBox="0 0 24 24"><path d="M5 12.5l4.6 4.6L19 7.5" /></svg></span
								>
								<span class="what">
									{item.text}
									{#if item.where || item.copies}
										<small
											>{[item.where, item.copies && '2 photocopies']
												.filter(Boolean)
												.join(', ')}</small
										>
									{/if}
								</span>
							</label>
						</li>
					{/each}
				</ul>
			</div>
		{/each}
	</div>
</section>

<style>
	.papers {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1.6fr);
		gap: 3rem clamp(2rem, 7vw, 8rem);
		padding: clamp(4rem, 9vw, 8rem) clamp(1.25rem, 4.5vw, 5rem);
		background: #fff;
		color: #181d39;
	}
	.head {
		align-self: start;
		line-height: 1.6;
	}
	h2 {
		font-size: clamp(2.2rem, 4.6vw, 4.5rem);
		font-weight: 600;
		line-height: 1;
		letter-spacing: -0.025em;
	}
	.count {
		margin-top: 1.5rem;
		font-size: 1.25rem;
		font-weight: 600;
	}
	.meter {
		display: flex;
		gap: 0.25rem;
		margin: 0.6rem 0 1.25rem;
	}
	.meter i {
		flex: 1;
		height: 0.35rem;
		background: #dbe4f0;
		transition: background 0.3s;
	}
	.meter .on {
		background: #fccb04;
		animation: pop 0.4s cubic-bezier(0.3, 1.8, 0.5, 1);
	}
	/* A wave runs along the bar when every paper is ready */
	.meter.full .on {
		animation: wave 0.6s calc(var(--i) * 45ms) 2;
	}
	@keyframes pop {
		from {
			transform: scaleY(3.2);
		}
	}
	@keyframes wave {
		40% {
			transform: translateY(-0.6rem);
		}
	}
	/* The office's own list, laid out like the paper it comes on */
	.sheet {
		margin-top: 1.5rem;
		padding: 1.5rem 1.6rem 1.6rem;
		border: 1px solid var(--line);
		border-top: 5px solid #181d39;
		background: #fff;
		box-shadow: 0 1.75rem 3rem -2rem #181d3973;
	}
	.sheet h3 {
		font-size: 1.25rem;
		font-weight: 600;
		line-height: 1.25;
	}
	.sheet ul {
		margin-top: 0.9rem;
	}
	.sheet li {
		position: relative;
		padding: 0.32rem 0 0.32rem 1.6rem;
		font-size: var(--small);
		line-height: 1.45;
	}
	.sheet li::before {
		position: absolute;
		top: 0.62rem;
		left: 0;
		width: 0.8rem;
		height: 0.8rem;
		border: 1.5px solid #181d39;
		border-radius: 50%;
		content: '';
		transition:
			background 0.3s,
			box-shadow 0.3s,
			transform 0.4s cubic-bezier(0.3, 2, 0.5, 1);
	}
	.sheet .done::before {
		transform: scale(1.15);
		border-color: var(--blue);
		background: var(--blue);
		box-shadow: inset 0 0 0 2px #fff;
	}
	.file {
		display: inline-block;
		margin-top: 1.25rem;
		padding: 0.85rem 1.25rem;
		border-radius: 0.4rem;
		background: #181d39;
		color: #fff;
		font-weight: 600;
	}
	.file:hover {
		background: var(--blue);
	}
	.more {
		margin-top: 1.5rem;
		font-size: var(--small);
	}
	.more a {
		color: var(--blue);
		text-decoration: underline;
		text-underline-offset: 0.2em;
	}
	.stop {
		display: grid;
		grid-template-columns: 11rem minmax(0, 1fr);
		gap: 0 2rem;
		padding: 1.25rem 0;
		border-top: 1px solid var(--line);
	}
	h3 {
		padding-top: 0.75rem;
		font-size: 1.0625rem;
		font-weight: 600;
		line-height: 1.35;
	}
	label {
		display: flex;
		gap: 1rem;
		padding: 0.7rem 0.75rem;
		border-radius: 0.4rem;
		cursor: pointer;
		transition:
			background 0.25s,
			padding 0.3s cubic-bezier(0.2, 0.8, 0.25, 1);
	}
	label:hover {
		padding-left: 1.1rem;
		background: #eef3f9;
	}
	input {
		position: absolute;
		opacity: 0;
	}
	.box {
		flex: none;
		width: 1.75rem;
		height: 1.75rem;
		border: 1.5px solid #181d39;
		border-radius: 0.3rem;
		transition:
			background 0.2s,
			transform 0.4s cubic-bezier(0.3, 2, 0.5, 1);
	}
	.box svg {
		fill: none;
		stroke: #181d39;
		stroke-dasharray: 22;
		stroke-dashoffset: 22;
		stroke-width: 3.2;
		transition: stroke-dashoffset 0.25s;
	}
	input:checked + .box {
		background: #fccb04;
		transform: rotate(-7deg) scale(1.08);
	}
	input:checked + .box svg {
		stroke-dashoffset: 0;
	}
	input:focus-visible + .box {
		outline: 3px solid var(--blue);
		outline-offset: 2px;
	}
	.what {
		font-size: 1.125rem;
		line-height: 1.5;
	}
	input:checked ~ .what {
		color: #565d7e;
	}
	small {
		display: block;
		color: #4a5170;
		font-size: var(--small);
	}
	@media (max-width: 899px) {
		.papers {
			grid-template-columns: minmax(0, 1fr);
		}
		.stop {
			grid-template-columns: minmax(0, 1fr);
		}
		label {
			padding-inline: 0;
		}
		label:hover {
			padding-left: 0;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.meter .on,
		.meter.full .on {
			animation: none;
		}
		label,
		.box,
		.box svg,
		.sheet li::before {
			transition: none;
		}
	}
</style>
