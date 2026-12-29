// Papers, times and fees come from the office's own Citizen's Charter and organizational chart
const files = import.meta.glob('./photos/*', { eager: true, query: '?url', import: 'default' });
export const photo = (name) => ({
	avif: files[`./photos/${name}.avif`],
	webp: files[`./photos/${name}.webp`]
});

const OFFICE = "Treasurer's Office";
const COLLECTORS = ['vertudes', 'pilola'];
const receipt = {
	id: 'receipt',
	name: 'Official receipt from past years',
	note: 'Or your latest property tax assessment',
	from: 'home'
};
const declaration = {
	id: 'declaration',
	name: 'Copy of the latest tax declaration',
	from: 'assessor'
};
const slip = { id: 'slip', name: 'Verification or assessment slip', from: 'assessor' };
const signed = (what) => [
	{ at: OFFICE, text: 'Go to a collection clerk, pay the fee and get your official receipt.' },
	{ at: OFFICE, text: 'Wait while the staff prepare it and the treasurer signs it.' },
	{ at: OFFICE, text: `Receive your original ${what}.` }
];

const needs = [
	{
		id: 'pay',
		question: 'What are you here for?',
		programs: [
			{
				id: 'cedula',
				label: 'Cedula',
				title: 'Community tax certificate (cedula)',
				time: '10 minutes',
				fee: 'From ₱5',
				staff: COLLECTORS,
				form: { file: 'information_slip', name: 'the client information slip' },
				who: {
					question: 'Who is it for?',
					options: [
						['person', 'A person'],
						['business', 'A business']
					]
				},
				by: { business: { fee: 'From ₱500' } },
				papers: [
					{ id: 'id', name: 'Valid government ID', from: 'home', who: ['person'] },
					{
						id: 'owner',
						name: 'Valid ID of the owner or representative',
						from: 'home',
						who: ['business']
					},
					{ id: 'old', name: 'Your old cedula', from: 'home' },
					{
						id: 'gross',
						name: 'Annual gross receipts',
						note: 'Certified by your accountant or bookkeeper',
						from: 'home',
						who: ['business']
					},
					{
						id: 'info',
						name: 'Client information slip',
						note: 'Get it at the office, or download and fill it in at home',
						from: 'office',
						who: ['person']
					}
				],
				after: [
					{
						at: OFFICE,
						text: 'Show your ID or your filled-in slip. The clerk computes the amount.'
					},
					{ at: OFFICE, text: 'Pay the amount and receive your cedula.' }
				]
			},
			{
				id: 'property',
				label: 'Property tax',
				title: 'Real property tax',
				time: '15 minutes',
				fee: 'Based on your assessment',
				staff: COLLECTORS,
				papers: [receipt, declaration, slip],
				after: [
					{
						at: OFFICE,
						text: 'Show your papers to a collection clerk. The clerk computes your tax.'
					},
					{ at: OFFICE, text: 'Pay the amount and receive your official receipt.' }
				],
				note: 'Pay in the first quarter with no unpaid tax and you get a 20% discount.'
			},
			{
				id: 'clearance',
				label: 'Tax clearance',
				title: 'Tax clearance certificate',
				time: '16 minutes',
				fee: '₱80',
				staff: ['segura', 'vertudes'],
				papers: [receipt, declaration, slip],
				after: signed('tax clearance'),
				note: 'A tax clearance proves that all the property taxes are paid.'
			},
			{
				id: 'transfer',
				label: 'Transfer tax',
				title: 'Transfer tax and certificate',
				time: '16 minutes',
				fee: 'Based on value, plus ₱80',
				staff: ['segura', 'vertudes'],
				papers: [receipt, { id: 'deed', name: 'Absolute deed of sale', from: 'home' }, declaration],
				after: signed('transfer fee certificate'),
				note: 'The tax is based on the selling price or the zonal or assessed value, whichever is higher.'
			}
		]
	}
];

const person = (id, name, title) => ({ id, name, title });
const treasurerHead = person('prisno', 'Robert T. Prisno', 'Acting Municipal Treasurer');
const garcia = person('garcia', 'Cesar M. Garcia', 'HRMO I, eSRE focal person');
export const units = [
	{
		name: 'Revenue collection',
		people: [
			person('vertudes', 'Miracelo L. Vertudes', 'Revenue collection clerk'),
			person('baranda', 'Edward F. Baranda', 'Revenue collection clerk III'),
			person('pilola', 'Ma. Clenia U. Pilola', 'Revenue collection clerk II'),
			person('mercado', 'Ma. Elisea R. Mercado', 'Revenue collection clerk II'),
			person('ladan', 'Hans Christian C. Ladan', 'Clerk I')
		]
	},
	{
		name: 'Market and slaughterhouse',
		people: [
			person('ramel', 'Ramel D. Soyosa', 'Revenue collection clerk III'),
			person('morot', 'Pacifico M. Morot', 'Utility worker and alternate meat inspector'),
			person('edwin', 'Edwin M. Tolibas', 'Clerk')
		]
	},
	{
		name: 'Cash and disbursing',
		people: [
			person('villero', 'Mark L. Villero', 'Disbursing officer designate'),
			person('zoilo', 'Zoilo C. Tolibas', 'Revenue collection clerk I, petty cash'),
			person('ignacio', 'Lynnette S. Ignacio', 'Revenue collection clerk I, liquidating officer')
		]
	},
	{
		name: 'Administration',
		people: [
			person('segura', 'Heinney Louisse Z. Segura', 'Clerk I'),
			person('soledad', 'Sherlyn V. Soledad', 'Bookbinder II'),
			person('songalia', 'Ruby Luz M. Songalia', 'Clerk I'),
			person('michelle', 'Michelle A. Soyosa', 'Administrative aide'),
			person('salapang', 'Nikki C. Salapang', 'Administrative aide'),
			person('leonido', 'Rizalina E. Leonido', 'Administrative aide'),
			person('asis', 'Evelyn V. Asis', 'Administrative aide'),
			person('amarille', 'Melvin S. Amarille', 'Administrative aide'),
			person('cavite', 'Efren C. Cavite, Jr.', 'Administrative aide'),
			person('lanza', 'Javier B. Lanza', 'Driver II')
		]
	}
];

export const treasurer = {
	key: 'treasurer',
	source: "Municipal Treasurer's Office, Municipality of Tanauan, Leyte",
	needs,
	photo,
	places: {
		home: 'Bring from home',
		assessor: "Assessor's Office",
		office: OFFICE
	},
	staff: [treasurerHead, garcia, ...units.flatMap((u) => u.people)]
};
