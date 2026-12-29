import { portrait } from './photos.js';

// Clearance steps and fees come from the Citizen's Charter for this office.
export const CLEARANCE_TIME = '20 to 30 minutes';

export const steps = [
	{ title: 'Get the application form and list of requirements', time: '5 minutes' },
	{ title: 'Submit the filled-out form and your documents', time: '5 to 10 minutes' },
	{
		title: "Pay the fee at the Treasurer's Office",
		time: '5 minutes',
		href: '/Departments/Treasurer'
	},
	{ title: 'Bring back the official receipt and get your clearance', time: '5 minutes' }
];

/** `upTo` is the highest cost the fee covers. `over` adds 1/10 of 1% of the cost above that amount. */
export const buildingTypes = [
	{
		id: 'house',
		label: 'House',
		tiers: [
			{ upTo: 100_000, fee: 240 },
			{ upTo: 200_000, fee: 480 },
			{ upTo: Infinity, fee: 600, over: 200_000 }
		]
	},
	{
		id: 'apartment',
		label: 'Apartment or townhouse',
		tiers: [
			{ upTo: 500_000, fee: 1200 },
			{ upTo: 2_000_000, fee: 1800 },
			{ upTo: Infinity, fee: 3000, over: 2_000_000 }
		]
	},
	{
		id: 'dormitory',
		label: 'Dormitory',
		tiers: [
			{ upTo: 2_000_000, fee: 3000 },
			{ upTo: Infinity, fee: 3000, over: 2_000_000 }
		]
	},
	{
		id: 'institution',
		label: 'School, church or other institution',
		tiers: [
			{ upTo: 2_000_000, fee: 2400 },
			{ upTo: Infinity, fee: 2400, over: 2_000_000 }
		]
	},
	{
		id: 'business',
		label: 'Shop, factory or farm business',
		tiers: [
			{ upTo: 100_000, fee: 1200 },
			{ upTo: 500_000, fee: 1800 },
			{ upTo: 1_000_000, fee: 2400 },
			{ upTo: 2_000_000, fee: 3600 },
			{ upTo: Infinity, fee: 6000, over: 2_000_000 }
		]
	},
	{
		id: 'special',
		label: 'Gas station, cell site, resort or cockpit',
		tiers: [
			{ upTo: 2_000_000, fee: 6000 },
			{ upTo: Infinity, fee: 6000, over: 2_000_000 }
		]
	}
];
export const CERTIFICATION_FEE = 500; // for each hectare or part of one

export function clearanceFee(type, cost) {
	const tier = type.tiers.find((t) => cost <= t.upTo);
	const extra = tier.over ? (cost - tier.over) * 0.001 : 0;
	return { base: tier.fee, extra, total: tier.fee + extra, over: tier.over };
}

// From the office's own "Checklist for Locational Clearance", posted September 2026.
/** The office's checklist for locational clearance, in its own order */
export const clearancePapers = [
	['form', 'Application form (notarized)'],
	['tax', 'Tax declaration R13 (2 photocopies)'],
	['rights', 'Mode of ownership or right over the land (2 photocopies)'],
	['picture', 'Picture of the house (2 photocopies)'],
	['district', 'Certificate from the Leyte First Engineering District'],
	['fees', 'Corresponding fees (schedule of fees)'],
	['plan', 'Plan and bill of materials signed by the civil engineer or architect'],
	['barangay', 'Barangay certification (2 photocopies)'],
	['sketch', 'Sketch plan or vicinity map certified by the barangay chairman (2 photocopies)'],
	['envelope', 'Long brown envelope']
];

/** The same papers, grouped by where to get them */
export const checklist = [
	{
		from: 'Municipal hall',
		items: [
			{ id: 'form', text: 'Application form, filled out and notarized' },
			{ id: 'tax', text: 'Tax declaration (R13)', copies: true, where: "Assessor's Office" },
			{ id: 'fees', text: 'Payment for the fees', where: "Treasurer's Office" }
		]
	},
	{
		from: 'Your barangay hall',
		items: [
			{ id: 'barangay', text: 'Barangay certification', copies: true },
			{
				id: 'sketch',
				text: 'Sketch plan or vicinity map, certified by the barangay chairman',
				copies: true
			}
		]
	},
	{
		from: 'Your engineer or architect',
		items: [{ id: 'plan', text: 'Building plan and bill of materials, signed' }]
	},
	{
		from: 'Leyte First Engineering District',
		items: [{ id: 'district', text: 'Certificate from the district office' }]
	},
	{
		from: 'You',
		items: [
			{ id: 'rights', text: 'Proof of ownership or right to use the land', copies: true },
			{ id: 'picture', text: 'Picture of the house', copies: true },
			{ id: 'envelope', text: 'Long brown envelope' }
		]
	}
];

// Hectares from Table 131 of the Comprehensive Land Use Plan 2025-2034, page 250.
export const landUse = [
	{
		name: 'Agricultural',
		color: '#4c9a68',
		now: 5802.7,
		plan: 5500,
		photo: 'fields',
		alt: 'A concrete road between green rice fields'
	},
	{
		name: 'Residential',
		color: '#fccb04',
		now: 225.86,
		plan: 323.27,
		photo: 'homes',
		alt: 'Rooftops and streets in the town centre, seen from the air'
	},
	{
		name: 'Commercial',
		color: '#d9503f',
		now: 16.1,
		plan: 119,
		photo: 'market',
		alt: 'Long red market roofs beside the main street, seen from the air'
	},
	{
		name: 'Roads and utilities',
		color: '#8f9bb8',
		now: 107.73,
		plan: 600,
		photo: 'junction',
		alt: 'Vehicles passing a road junction, seen from above'
	},
	{
		name: 'Institutional',
		color: '#2563eb',
		now: 15.24,
		plan: 90,
		photo: 'hallroom',
		alt: 'The municipal hall of Tanauan from across the street'
	},
	{
		name: 'Tourism',
		color: '#f58a1f',
		now: 5,
		plan: 15,
		photo: 'coast',
		alt: 'The Tanauan coast and the calm sea, seen from the air'
	},
	{ name: 'Industrial', now: 8.36, plan: 180 }
];

// Names, titles and portraits from the office's organizational structure, posted September 2026.
export const staff = [
	{
		name: 'EnP Arturo B. Perez, Jr.',
		title: 'Municipal Planning and Development Coordinator',
		photo: portrait('perez')
	},
	{ name: 'Regilda M. De La Cruz', title: 'Planning Officer III', photo: portrait('de-la-cruz') },
	{
		name: 'Climaco E. Primer',
		title: 'Draftsman I and Zoning Officer',
		photo: portrait('primer')
	},
	{
		name: 'Dominico G. Tobilla',
		title: 'Project Development Assistant',
		photo: portrait('tobilla')
	},
	{ name: 'Hayaceen V. Mendoza', title: 'Statistician Aide', photo: portrait('mendoza') },
	{ name: 'Alice R. Señora', title: 'Admin Aide III', photo: portrait('senora') },
	{ name: 'Rizza A. Buendia', title: 'Admin Aide', photo: portrait('buendia') },
	{ name: 'Jerome S. Fabre', title: 'Clerk I', photo: portrait('fabre') },
	{ name: 'Angelo C. Villamor', title: 'Clerical Aide', photo: portrait('villamor') },
	{ name: 'Annie Claire G. Logronio', title: 'Clerical Aide', photo: portrait('logronio') },
	{ name: 'Joan Kate V. Bajas', title: 'Clerical Aide', photo: portrait('bajas') }
];

const sheets = import.meta.glob('./forms/*', { eager: true, query: '?url', import: 'default' });
const file = (name, label) => ({ url: sheets[`./forms/${name}.pdf`], name: label });
export const clearanceForm = file('locational-clearance-form', 'the locational clearance form');

const OFFICE = 'Planning Office';
/** What else residents ask this office for, shown with the checklist the other offices use */
export const requests = {
	key: 'planning-requests',
	source: 'From the Municipal Planning and Development Office of Tanauan, Leyte',
	needs: [
		{
			id: 'more',
			question: 'What else do you need from the Planning Office?',
			programs: [
				{
					id: 'zoning',
					label: 'Zoning certification',
					title: 'Zoning certification',
					fee: `₱${CERTIFICATION_FEE} for each hectare or part of one`,
					form: file('zoning-certification-form', 'the zoning certification form'),
					papers: [
						{
							id: 'form',
							name: 'Application form',
							note: 'Filled out and notarized. Print it from this page, or get one there',
							from: 'office'
						},
						{
							id: 'map',
							name: 'Vicinity map, drawn to scale',
							note: 'Shows the land and what is around it for at least 500 meters, signed by a geodetic or civil engineer',
							from: 'engineer'
						},
						{
							id: 'lot',
							name: 'Lot plan',
							note: 'Signed by a licensed geodetic engineer',
							from: 'engineer'
						},
						{
							id: 'title',
							name: 'Proof of ownership',
							note: 'Photocopy of the land title, another proof of your right to the land, or the latest tax declaration',
							from: 'home'
						},
						{ id: 'envelope', name: 'Long brown envelope', from: 'home' }
					],
					after: [
						{ at: OFFICE, text: 'Submit your papers.' },
						{ at: "Treasurer's Office", text: 'Pay the filing fee and keep the receipt.' },
						{ at: OFFICE, text: 'Bring the receipt back and get your certification.' }
					]
				},
				{
					id: 'data',
					label: 'Planning data',
					title: 'Planning data and information',
					papers: [
						{
							id: 'letter',
							name: 'Request letter',
							note: 'Addressed to the Municipal Mayor. Say why you need it and exactly which data',
							from: 'home'
						},
						{
							id: 'approval',
							name: "The Mayor's approval on your letter",
							note: 'Submit the letter in person',
							from: 'mayor'
						}
					],
					after: [
						{ at: OFFICE, text: 'Submit the approved letter.' },
						{ at: OFFICE, text: 'The staff check if the data is available and can be shared.' },
						{
							at: OFFICE,
							text: 'Receive the data and sign for it. Pay a fee only if there is one.'
						}
					],
					note: 'For government agencies, NGOs, researchers and anyone else who needs data about the town.'
				}
			]
		}
	],
	places: {
		home: 'Bring from home',
		engineer: 'From your engineer',
		mayor: "Mayor's Office",
		office: 'Get it from the Planning Office'
	},
	staff: [],
	photo: () => null
};
