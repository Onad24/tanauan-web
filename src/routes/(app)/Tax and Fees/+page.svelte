<script>
	import Hero from '$lib/municipality/Hero.svelte';
	import NextPage from '$lib/municipality/NextPage.svelte';

	const months = [
		'January',
		'February',
		'March',
		'April',
		'May',
		'June',
		'July',
		'August',
		'September',
		'October',
		'November',
		'December'
	];

	let taxType = $state('rpt');
	let assessedValue = $state(150000);
	let paymentMonth = $state('January');
	let annualGrossSales = $state(500000);

	// Real property tax: 1% of assessed value, 10% off until March, then 2% more each month
	let rptBase = $derived(assessedValue * 0.01);
	let monthsLate = $derived(Math.max(0, months.indexOf(paymentMonth) - 2));
	let rptDiscount = $derived(monthsLate === 0 ? rptBase * 0.1 : 0);
	let rptSurcharge = $derived(rptBase * 0.02 * monthsLate);
	let rptTotal = $derived(rptBase - rptDiscount + rptSurcharge);

	// Business tax: 1.5% of gross receipts plus a flat regulatory fee estimate
	const businessPermitFee = 2500;
	let businessTaxBase = $derived(annualGrossSales * 0.015);
	let businessTotal = $derived(businessTaxBase + businessPermitFee);

	const peso = (n) =>
		`₱${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

	let lines = $derived(
		taxType === 'rpt'
			? [
					['Base tax (1%)', peso(rptBase)],
					...(rptDiscount > 0 ? [['Early payment discount (10%)', `− ${peso(rptDiscount)}`]] : []),
					...(rptSurcharge > 0
						? [[`Late penalty (2% × ${monthsLate} mo.)`, `+ ${peso(rptSurcharge)}`]]
						: [])
				]
			: [
					['Gross tax (1.5%)', peso(businessTaxBase)],
					['Regulatory permit fee', peso(businessPermitFee)]
				]
	);
	let total = $derived(taxType === 'rpt' ? rptTotal : businessTotal);

	const taxes = [
		{
			name: 'Real Property Tax (RPT)',
			desc: "Imposed on owners of land, buildings, and machinery within Tanauan. Calculated at a standard rate of 1% of the property's assessed value.",
			points: [
				'Standard rate: 1.0% annually',
				'Deadline: March 31 for full annual payment',
				'Early payments qualify for up to 10% discount'
			]
		},
		{
			name: 'Business taxes and licenses',
			desc: 'Levied on registered businesses operating in the municipality. Computed based on gross sales or receipts from the preceding calendar year.',
			points: [
				'Filing period: January 1–20 annually',
				'Requires an updated community tax certificate (cedula)',
				'Regulatory permits (fire, sanitary, zoning) are bundled during assessment'
			]
		},
		{
			name: 'Regulatory and administrative fees',
			desc: 'Miscellaneous public charges for clearances, health certificates, civil registries, and public services.',
			points: [
				'Zoning clearances and building inspection permits',
				'Municipal health card certificates',
				'Civil registry (birth, marriage, and death certificate processing)'
			]
		}
	];

	const steps = [
		{
			name: 'Assessment',
			desc: "Present tax declarations (RPT) or gross revenue receipts (business) at the Assessor's Office desk for computation of liabilities."
		},
		{
			name: 'Verification',
			desc: 'The Municipal Treasurer evaluates the computation sheet, verifying outstanding penalties or applied discounts.'
		},
		{
			name: 'Payment and official receipt',
			desc: 'Settle payment via the cashier or accredited banking systems. You receive your Official Receipt (O.R.) immediately.'
		}
	];

	const fieldStyle =
		'mt-2 block w-full rounded-lg border border-ink/50 bg-white px-4 py-3 text-lg focus:border-lagoon focus:ring-2 focus:ring-lagoon focus:outline-none';
</script>

<svelte:head>
	<title>Tax and Fees Guidelines | Municipality of Tanauan, Leyte</title>
	<meta
		name="description"
		content="Local tax rates, regulatory fee guides, assessment procedures, and interactive tax estimators for Tanauan, Leyte."
	/>
</svelte:head>

<div class="bg-white text-ink">
	<Hero
		title="Tax and fees"
		lead="See what you owe, when it's due, and how to pay at the Municipal Hall."
		image="/Tourism/municipyo/municipyo-2.jpg"
		into="mist"
	/>

	<section class="bg-mist pt-12 pb-24 md:pt-16 md:pb-36">
		<div class="mx-auto max-w-6xl px-6">
			<h2 class="font-serif text-4xl font-bold md:text-6xl">Estimate your dues</h2>
			<div class="mt-12 grid overflow-hidden rounded-xl bg-white lg:grid-cols-2">
				<div class="p-6 md:p-10">
					<div class="flex rounded-lg bg-mist p-1" role="group" aria-label="Type of tax">
						{#each [['rpt', 'Real property'], ['biz', 'Business tax']] as [value, label]}
							<button
								type="button"
								onclick={() => (taxType = value)}
								aria-pressed={taxType === value}
								class="flex-1 cursor-pointer rounded-md px-3 py-3 font-medium transition-colors {taxType ===
								value
									? 'bg-lagoon text-white'
									: 'hover:bg-white'}">{label}</button
							>
						{/each}
					</div>
					<div class="mt-8 space-y-6">
						{#if taxType === 'rpt'}
							<label class="block font-medium"
								>Assessed property value (PHP)
								<input
									type="number"
									min="0"
									inputmode="decimal"
									bind:value={assessedValue}
									class={fieldStyle}
								/>
							</label>
							<label class="block font-medium"
								>Month you plan to pay
								<select bind:value={paymentMonth} class={fieldStyle}>
									{#each months as month}<option value={month}>{month}</option>{/each}
								</select>
							</label>
						{:else}
							<label class="block font-medium"
								>Annual gross receipts (PHP)
								<input
									type="number"
									min="0"
									inputmode="decimal"
									bind:value={annualGrossSales}
									class={fieldStyle}
								/>
							</label>
						{/if}
					</div>
				</div>
				<div class="flex flex-col bg-lagoon p-6 text-white md:p-10" aria-live="polite">
					<dl class="space-y-4 text-lg">
						{#each lines as [label, amount]}
							<div class="flex flex-wrap justify-between gap-x-4">
								<dt>{label}</dt>
								<dd class="tabular-nums">{amount}</dd>
							</div>
						{/each}
					</dl>
					<p class="mt-10 text-lg lg:mt-auto lg:pt-10">Estimated total</p>
					<p class="mt-1 text-4xl font-semibold break-all text-gold tabular-nums md:text-5xl">
						{peso(total)}
					</p>
				</div>
			</div>
			<p class="mt-6 max-w-3xl text-ink/75">
				Estimates use basic percentages under the Local Revenue Code of Tanauan, Leyte. They exclude
				administrative clearances and specific fire department evaluation charges.
			</p>
		</div>
	</section>

	<section class="py-24 md:py-36">
		<div class="mx-auto max-w-6xl px-6">
			<h2 class="font-serif text-4xl font-bold md:text-6xl">What you may need to pay</h2>
			<div class="mt-14">
				{#each taxes as tax}
					<div class="grid gap-6 border-t border-ink/20 py-10 md:grid-cols-2 md:gap-16">
						<div>
							<h3 class="text-2xl font-semibold">{tax.name}</h3>
							<p class="mt-3 text-lg leading-relaxed text-ink/80">{tax.desc}</p>
						</div>
						<ul class="list-disc space-y-3 pl-5 text-lg leading-relaxed marker:text-chart">
							{#each tax.points as point}<li>{point}</li>{/each}
						</ul>
					</div>
				{/each}
			</div>
		</div>
	</section>

	<section class="bg-lagoon py-24 text-white md:py-36">
		<div class="mx-auto max-w-6xl px-6">
			<h2 class="font-serif text-4xl font-bold md:text-6xl">How to pay</h2>
			<ol class="mt-14 grid gap-12 md:grid-cols-3">
				{#each steps as step, i}
					<li>
						<p class="font-serif text-6xl font-bold text-gold" aria-hidden="true">{i + 1}</p>
						<h3 class="mt-4 text-2xl font-semibold">{step.name}</h3>
						<p class="mt-3 text-lg leading-relaxed">{step.desc}</p>
					</li>
				{/each}
			</ol>
		</div>
	</section>

	<section class="py-24">
		<div
			class="mx-auto flex max-w-6xl flex-col gap-8 px-6 md:flex-row md:items-center md:justify-between"
		>
			<div>
				<h2 class="font-serif text-3xl font-bold md:text-4xl">Need help with your assessment?</h2>
				<p class="mt-3 max-w-2xl text-lg leading-relaxed text-ink/80">
					Get in touch directly with the Municipal Treasurer's Office or schedule an assessment
					check.
				</p>
			</div>
			<a
				href="tel:+639171234567"
				class="shrink-0 rounded-lg bg-gold px-7 py-4 text-center text-lg font-semibold transition-colors hover:bg-[#ffcb5e] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lagoon"
				>Call +63 917 123 4567</a
			>
		</div>
	</section>

	<NextPage href="/Mission and Vision" title="Vision and mission" />
</div>
