<script>
	import Hero from '$lib/municipality/Hero.svelte';
	import NextPage from '$lib/municipality/NextPage.svelte';
	import { drift } from '$lib/municipality/motion.js';

	const parish = [
		{
			title: 'The August 15 fiesta',
			text: 'Tanauan celebrates its grand municipal fiesta every August 15, the Solemnity of the Assumption. It draws thousands of pilgrims, returning Tanauanons, and visitors for religious processions, novena masses, civic parades, and vibrant cultural presentations.'
		},
		{
			title: '315 years as a parish',
			text: 'In 2025, the parish observed its historic 315th anniversary, marking over three centuries of evangelization with humanitarian outreach, food distributions, inter-barangay masses, and youth catechetical leadership conferences.'
		},
		{
			title: 'Spanish colonial walls',
			text: 'The church preserves its Spanish colonial architecture: thick stone masonry, classical pediments, and enduring bell towers. It continues to be actively preserved as an irreplaceable historical treasure under the National Historical Commission of the Philippines.'
		}
	];

	// From the Comprehensive Land Use Plan, chapter 1
	const churchHistory = [
		{
			date: '1595',
			text: 'Devotion to Our Lady of the Assumption in Tanauan traces back to the Jesuits. It is one of the oldest Marian devotions in the province.'
		},
		{
			date: '1687',
			text: 'Jesuit missionaries had visited the settlement by this year. A church was built inside the “cuta,” the stone-walled fort.'
		},
		{ date: '1704', text: 'The Church of Our Lady of the Assumption was completed.' },
		{
			date: '1850s to 1860s',
			text: 'Fr. Francisco de Paula Marquez enlarged the church and fortified it with watchtowers. It gave shelter during typhoons and pirate attacks.'
		},
		{ date: '1897', text: 'The church withstood the hurricane and tidal wave of that year.' }
	];

	const denominations = [
		{
			name: 'Roman Catholic',
			desc: 'The main spiritual hub is the Assumption of Our Lady Parish Church, a core driver of civic fiestas and historical traditions.'
		},
		{
			name: 'Iglesia ni Cristo',
			desc: 'Established and growing congregations across southern and poblacion barangays.'
		},
		{
			name: 'Born Again and Evangelicals',
			desc: 'Active Christian fellowships and community churches in the poblacion and rural centers.'
		},
		{
			name: 'Seventh-day Adventists',
			desc: 'Active community outreach in health missions, youth education, and family guidance.'
		},
		{
			name: "Jehovah's Witnesses",
			desc: 'Congregations maintaining regular Christian meetings and community Bible education across barangays.'
		},
		{
			name: 'The Church of Jesus Christ of Latter-day Saints',
			desc: 'Active congregation in Tanauan with regional roots since 1968, dedicated to Christian worship, family life, and community service.'
		},
		{
			name: 'Islam',
			desc: 'A growing Muslim community actively participating in local commerce, cultural diversity, and peaceful interfaith harmony.'
		}
	];

	const milestones = [
		{
			date: 'June 2025',
			title: 'Interfaith unity gathering',
			desc: 'More than 10 local churches and denominational leaders gathered for a municipal-sponsored interfaith conference advancing civic dialogue and communal assistance.'
		},
		{
			date: 'March 2024',
			title: 'Youth formation and leadership programs',
			desc: 'Over 200 young Tanauanons completed value formation and community leadership seminars spearheaded by Catholic and Evangelical youth ministries.'
		},
		{
			date: 'January 2024',
			title: 'Historic church restoration project',
			desc: 'Major preservation and structural retrofitting of the historic Assumption Parish Church with national cultural heritage funding.'
		}
	];
</script>

<svelte:head>
	<title>Religious Life | Municipality of Tanauan, Leyte</title>
	<meta
		name="description"
		content="Religious heritage, parish history, faith denominations, fiestas, and spiritual life in the Municipality of Tanauan, Leyte, Philippines."
	/>
</svelte:head>

<div class="bg-white text-ink">
	<Hero
		title="Religious life"
		lead="A centuries-old parish, many congregations, and living traditions that bring the town together."
		image="/Tourism/church/church-2.jpg"
	/>

	<section class="pt-12 pb-24 md:pt-16 md:pb-36">
		<div class="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-[3fr_2fr] md:gap-20">
			<div>
				<h2 class="font-serif text-4xl font-bold md:text-6xl">Faith and heritage</h2>
				<div class="mt-8 space-y-6 text-lg leading-relaxed text-ink/80">
					<p>
						Religion continues to serve as an enduring cornerstone in the civic and cultural
						identity of Tanauan. Predominantly <strong class="text-ink">Roman Catholic</strong>, the
						town's spiritual life is anchored by the historic Assumption of Our Lady Parish Church,
						widely recognized as one of the oldest ecclesiastical landmarks in the province of
						Leyte.
					</p>
					<p>
						This venerated sanctuary stands as a living testament to faith and communal
						perseverance, having withstood typhoons, seismic events, and colonial conflicts across
						centuries of collective devotion.
					</p>
				</div>
			</div>
			<dl class="space-y-8 self-end">
				<div>
					<dt class="text-lg text-ink/75">Parish founded</dt>
					<dd class="mt-1 font-serif text-3xl font-bold text-lagoon">Early 18th century</dd>
				</div>
				<div>
					<dt class="text-lg text-ink/75">Patronal feast</dt>
					<dd class="mt-1 font-serif text-3xl font-bold text-lagoon">August 15</dd>
				</div>
			</dl>
		</div>
	</section>

	<!-- The church photo stays in view while its three stories scroll past -->
	<section class="bg-lagoon text-white">
		<div class="mx-auto max-w-7xl lg:grid lg:grid-cols-2">
			<div class="relative h-[60vh] overflow-hidden lg:sticky lg:top-0 lg:h-screen">
				<img
					src="/Tourism/church-2.jpg"
					alt="Assumption of Our Lady Parish Church, Tanauan, Leyte"
					loading="lazy"
					class="photo-drift"
					use:drift
				/>
			</div>
			<div class="px-6 py-20 lg:px-16 lg:py-[22vh]">
				<h2 class="font-serif text-4xl font-bold md:text-5xl">Our Lady of the Assumption</h2>
				<p class="mt-4 text-lg">
					A registered cultural landmark in the Roman Catholic Archdiocese of Palo.
				</p>
				<div class="mt-16 space-y-16 lg:mt-28 lg:space-y-28">
					{#each parish as item}
						<div>
							<h3 class="text-3xl font-semibold text-gold">{item.title}</h3>
							<p class="mt-4 text-lg leading-relaxed">{item.text}</p>
						</div>
					{/each}
				</div>
			</div>
		</div>
	</section>

	<section class="bg-mist py-24 md:py-36">
		<div class="mx-auto max-w-6xl px-6">
			<h2 class="font-serif text-4xl font-bold md:text-6xl">How the church grew</h2>
			<ol class="mt-14">
				{#each churchHistory as item}
					<li class="grid gap-2 border-t border-ink/20 py-7 md:grid-cols-[2fr_3fr] md:gap-12">
						<p class="font-serif text-3xl font-bold text-lagoon">{item.date}</p>
						<p class="text-lg leading-relaxed text-ink/80">{item.text}</p>
					</li>
				{/each}
			</ol>
			<p class="mt-8 max-w-3xl text-lg leading-relaxed text-ink/80">
				Inside, visitors can see hand-carved wooden Stations of the Cross from the Spanish era. Only
				two sets of this kind are known in the Philippines.
			</p>
		</div>
	</section>

	<section class="py-24 md:py-36">
		<div class="mx-auto max-w-6xl px-6">
			<h2 class="font-serif text-4xl font-bold md:text-6xl">Many congregations</h2>
			<p class="mt-5 text-lg text-ink/80">Living side by side in fellowship and civic peace.</p>
			<dl class="mt-14">
				{#each denominations as item}
					<div class="grid gap-2 border-t border-ink/20 py-7 md:grid-cols-[2fr_3fr] md:gap-12">
						<dt class="text-xl font-semibold md:text-2xl">{item.name}</dt>
						<dd class="text-lg leading-relaxed text-ink/80">{item.desc}</dd>
					</div>
				{/each}
			</dl>
		</div>
	</section>

	<section class="bg-mist py-24 md:py-36">
		<div class="mx-auto max-w-6xl px-6">
			<h2 class="font-serif text-4xl font-bold md:text-6xl">Recent milestones</h2>
			<ol class="mt-14 grid gap-12 md:grid-cols-3">
				{#each milestones as item}
					<li>
						<p class="font-serif text-2xl font-bold text-lagoon">{item.date}</p>
						<h3 class="mt-4 text-xl font-semibold">{item.title}</h3>
						<p class="mt-3 text-lg leading-relaxed text-ink/80">{item.desc}</p>
					</li>
				{/each}
			</ol>
			<p class="mt-14 text-ink/75">
				Sources: Parish Archives of Our Lady of the Assumption, Municipal Planning and Development
				Office, PSA Eastern Visayas, and the Tanauan Comprehensive Land Use Plan 2025–2034.
			</p>
		</div>
	</section>

	<NextPage href="/Language" title="Language" />
</div>
