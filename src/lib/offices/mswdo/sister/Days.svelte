<script>
	/** Counts the office days for a youth group's certificate, from the day the papers are sent */
	const steps = [
		{ days: 3, name: 'The office checks your papers' },
		{ days: 1, name: 'Your number is given and the certificate is printed' },
		{ days: 1, name: 'The youth development officer signs it' },
		{ days: 1, name: 'The certificate is released' }
	];
	const DAY = 86400000;
	// Dates are handled as plain days at midnight UTC, so no time zone can shift them
	const today = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Manila' });
	const isWorkday = (time) => ![0, 6].includes(new Date(time).getUTCDay());
	const show = (time, options) =>
		new Date(time).toLocaleDateString('en-PH', { timeZone: 'UTC', ...options });

	let sent = $state(today());
	const plan = $derived.by(() => {
		let time = Date.parse(sent);
		if (Number.isNaN(time)) time = Date.parse(today());
		const days = [];
		steps.forEach((step, index) => {
			for (let left = step.days; left; ) {
				time += DAY;
				if (!isWorkday(time)) continue;
				days.push({ time, step: index });
				left--;
			}
		});
		return days;
	});
	const weeks = $derived.by(() => {
		const start = Date.parse(sent) || Date.parse(today());
		const monday = start - ((new Date(start).getUTCDay() + 6) % 7) * DAY;
		const last = plan.at(-1).time;
		const list = [];
		for (let time = monday; time <= last; time += 7 * DAY) {
			list.push(
				Array.from({ length: 5 }, (_, i) => {
					const at = time + i * DAY;
					return { time: at, sent: at === start, step: plan.find((d) => d.time === at)?.step };
				})
			);
		}
		return list;
	});
</script>

<div class="days">
	<label>
		<span>When will you send your papers?</span>
		<input type="date" bind:value={sent} />
	</label>
	<p class="ready" aria-live="polite">
		Ready around
		<strong>{show(plan.at(-1).time, { weekday: 'long', month: 'long', day: 'numeric' })}</strong>
	</p>
	{#key sent}
		<table>
			<thead>
				<tr
					>{#each ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'] as name (name)}<th scope="col">{name}</th
						>{/each}</tr
				>
			</thead>
			<tbody>
				{#each weeks as week, w (week[0].time)}
					<tr>
						{#each week as day, d (day.time)}
							<td class:sent={day.sent} data-step={day.step} style:--i={w * 5 + d}>
								{show(day.time, { day: 'numeric' })}
								{#if day.sent}<small>Sent</small>{/if}
								{#if day.step !== undefined}<small>Step {day.step + 1}</small>{/if}
							</td>
						{/each}
					</tr>
				{/each}
			</tbody>
		</table>
	{/key}
	<ol>
		{#each steps as step, i (step.name)}
			<li data-step={i}>
				{step.name} <span>{step.days} {step.days === 1 ? 'day' : 'days'}</span>
			</li>
		{/each}
	</ol>
	<p class="note">An estimate. Weekends are skipped, but holidays are not.</p>
</div>

<style>
	.days {
		padding: clamp(1.25rem, 2.3vw, 2rem);
		border-radius: 0.6rem;
		background: #fff;
		color: #181d39;
	}
	label {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem 1.5rem;
		font-weight: 600;
	}
	input {
		padding: 0.55rem 0.8rem;
		border: 1px solid #b9c1d6;
		border-radius: 0.4rem;
	}
	input:focus-visible {
		outline: 3px solid #0674a8;
		outline-offset: 2px;
	}
	.ready {
		margin-top: 0.9rem;
	}
	strong {
		display: block;
		font-family: 'Saira', 'Inter', sans-serif;
		font-size: clamp(1.5rem, 2.4vw, 2.1rem);
		font-weight: 600;
		line-height: 1.15;
	}
	table {
		width: 100%;
		margin-top: 1rem;
		border-collapse: separate;
		border-spacing: 4px;
		table-layout: fixed;
	}
	th {
		color: #4a5170;
		font-size: 0.9375rem;
		font-weight: 500;
	}
	td {
		height: 3.5rem;
		padding: 0.35rem 0.55rem;
		border-radius: 0.3rem;
		background: #eef2f8;
		font-weight: 600;
		line-height: 1.2;
		vertical-align: top;
	}
	td[data-step],
	td.sent {
		animation: mark 0.45s calc(var(--i) * 45ms) cubic-bezier(0.3, 1.5, 0.5, 1) backwards;
	}
	@keyframes mark {
		from {
			opacity: 0;
			transform: scale(0.6);
		}
	}
	small {
		display: block;
		font-size: 0.9375rem;
		font-weight: 500;
	}
	.sent {
		background: #fff;
		box-shadow: inset 0 0 0 2px #181d39;
	}
	[data-step='0'] {
		--on: #cfe3ee;
		--ink: #181d39;
	}
	[data-step='1'] {
		--on: #0674a8;
		--ink: #fff;
	}
	[data-step='2'] {
		--on: #181d39;
		--ink: #fff;
	}
	[data-step='3'] {
		--on: #fccb04;
		--ink: #181d39;
	}
	td[data-step] {
		background: var(--on);
		color: var(--ink);
	}
	ol {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 0.5rem 1.5rem;
		margin-top: 1rem;
		font-size: 0.9375rem;
		line-height: 1.4;
	}
	li {
		position: relative;
		padding-left: 1.6rem;
	}
	li::before {
		position: absolute;
		top: 0.15rem;
		left: 0;
		width: 1rem;
		height: 1rem;
		border-radius: 0.2rem;
		background: var(--on);
		content: '';
	}
	li span {
		color: #4a5170;
	}
	.note {
		margin-top: 0.9rem;
		color: #4a5170;
		font-size: 0.9375rem;
	}
	@media (prefers-reduced-motion: reduce) {
		td[data-step],
		td.sent {
			animation: none;
		}
	}
	@media (max-width: 599px) {
		ol {
			grid-template-columns: minmax(0, 1fr);
		}
		td {
			padding-inline: 0.35rem;
		}
	}
</style>
