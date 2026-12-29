<script>
	/** Plan an event, see it set up, and get the request letter the office asks for */
	let { pick } = $props();
	const places = [
		'Tanauan Amphitheater',
		'Tanauan Civic Center',
		'Municipal Lobby',
		'Presidencia Lobby'
	];
	let has = $state({ tents: true, tables: false, chairs: true, 'a sound system': false });
	let venue = $state('');
	let what = $state('');
	let date = $state('');
	let copied = $state(false);

	const items = $derived(Object.keys(has).filter((k) => has[k]));
	const list = $derived(new Intl.ListFormat('en', { type: 'conjunction' }).format(items));
	const day = $derived(
		date
			? new Date(`${date}T00:00`).toLocaleDateString('en-PH', { dateStyle: 'long' })
			: '[date and time]'
	);
	const letter = $derived(
		`Hon. Ma. Gina E. Merilo\nMunicipal Mayor\nTanauan, Leyte\n\nDear Mayor Merilo,\n\nWe respectfully request to ${[items.length && `borrow ${list}`, venue && `use the ${venue}`].filter(Boolean).join(' and ') || '[what you need]'} for ${what || '[your activity]'} on ${day}${venue ? '' : ' at [place]'}. We expect [number] people.\n\nWe will take care of everything and return it on time.\n\nRespectfully yours,\n[Your name, address and contact number]`
	);
	async function copy() {
		try {
			await navigator.clipboard.writeText(letter);
			copied = true;
			setTimeout(() => (copied = false), 2500);
		} catch {
			// The letter can still be selected by hand
		}
	}
</script>

<svg viewBox="0 0 600 210" aria-hidden="true">
	<path fill="#2a3260" d="M0 80h70v90H0zM90 50h110v120H90zM420 60h90v110h-90zM530 90h70v80h-70z" />
	<path fill="#3a4478" d="M0 170h600v40H0z" />
	<g class:on={has.tents}>
		{#each [130, 300] as x (x)}
			<path fill="#fff" d="M{x} 92l80-40 80 40z" /><path fill="#0674a8" d="M{x} 92h160v12H{x}z" />
			<path stroke="#dbe4f0" stroke-width="5" d="M{x + 5} 104v74M{x + 155} 104v74" />
		{/each}
	</g>
	<g class:on={has.tables}>
		{#each [160, 330] as x (x)}<path
				fill="#fccb04"
				d="M{x} 146h70v8H{x}zM{x + 6} 154h6v28h-6zM{x + 58} 154h6v28h-6z"
			/>{/each}
	</g>
	<g class:on={has.chairs}>
		{#each [120, 240, 262, 408, 430, 452] as x (x)}<path
				fill="none"
				stroke="#6cb6dc"
				stroke-width="4"
				d="M{x} 146v38M{x} 165h15v19"
			/>{/each}
	</g>
	<g class:on={has['a sound system']}>
		{#each [62, 498] as x (x)}<path
				fill="#0c1024"
				stroke="#8b95b5"
				stroke-width="2"
				d="M{x} 118h34v66H{x}z"
			/><circle cx={x + 17} cy="136" r="8" fill="#8b95b5" /><circle
				cx={x + 17}
				cy="163"
				r="12"
				fill="#8b95b5"
			/>{/each}
	</g>
</svg>
<div class="picks">
	{#each Object.keys(has) as name (name)}
		<button aria-pressed={has[name]} onclick={() => ((has[name] = !has[name]), pick('borrow'))}
			>{name.replace('a sound', 'Sound').replace(/^t/, 'T').replace(/^c/, 'C')}</button
		>
	{/each}
</div>
<div class="fields">
	<label
		>Venue<select bind:value={venue} onchange={() => pick(venue ? 'venue' : 'borrow')}
			><option value="">My own place</option>{#each places as p (p)}<option>{p}</option
				>{/each}</select
		></label
	>
	<label>Activity<input bind:value={what} placeholder="our barangay meeting" /></label>
	<label>Date<input type="date" bind:value={date} /></label>
</div>
<details>
	<summary>See your request letter</summary>
	<pre>{letter}</pre>
	<button class="copy" onclick={copy} aria-live="polite"
		>{copied ? 'Letter copied' : 'Copy the letter'}</button
	>
</details>

<style>
	svg {
		display: block;
		width: 100%;
		background: #232a54;
	}
	g {
		opacity: 0;
		transform: translateY(-18px);
		transition:
			opacity 0.25s,
			transform 0.5s cubic-bezier(0.3, 1.5, 0.5, 1);
	}
	.on {
		opacity: 1;
		transform: none;
	}
	.picks,
	.fields {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		margin-top: 0.9rem;
	}
	button {
		padding: 0.5rem 0.85rem;
		border: 1px solid #7f8cc4;
		border-radius: 0.3rem;
		font-weight: 600;
		cursor: pointer;
	}
	[aria-pressed='true'],
	.copy {
		border-color: #fccb04;
		background: #fccb04;
		color: #181d39;
	}
	button:focus-visible,
	summary:focus-visible,
	select:focus-visible,
	input:focus-visible {
		outline: 3px solid #fff;
		outline-offset: 2px;
	}
	label {
		flex: 1 1 12rem;
		min-width: 0;
		font-size: 0.9375rem;
	}
	select,
	input {
		display: block;
		width: 100%;
		height: 2.75rem;
		margin-top: 0.25rem;
		padding: 0 0.6rem;
		border: 0;
		border-radius: 0.3rem;
		background: #fff;
		color: #181d39;
		font-size: 1rem;
	}
	details {
		margin-top: 1rem;
	}
	summary {
		font-weight: 600;
		text-decoration: underline;
		text-underline-offset: 0.25em;
		cursor: pointer;
	}
	pre {
		margin: 0.75rem 0;
		padding: 1.1rem 1.25rem;
		background: #fff;
		color: #181d39;
		font:
			0.9375rem/1.5 'Inter',
			sans-serif;
		white-space: pre-wrap;
	}
	@media (prefers-reduced-motion: reduce) {
		g {
			transition: none;
		}
	}
</style>
