import { portraits } from '$lib/offices/portraits.js';

// Papers, copies and reminders come from the office's own permit checklists and burial form.
// Fees and times come from its Citizen's Charter.
const files = import.meta.glob('./photos/*', { eager: true, query: '?url', import: 'default' });
export const photo = portraits(files);
const sheets = import.meta.glob('./forms/*', { eager: true, query: '?url', import: 'default' });
const file = (name, label) => ({ url: sheets[`./forms/${name}.pdf`], name: label });

const OFFICE = 'Engineering Office';
const TREASURER = "Treasurer's Office";
const FIRE = 'Fire station';

const pay = {
	at: TREASURER,
	text: 'Pay the amount on your order of payment, then bring the receipt back.'
};
const inspect = { at: OFFICE, text: 'The staff inspect the site and compute the fees.' };
const highway = {
	id: 'dpwh',
	name: 'Road right of way clearance',
	note: 'Only if it is along the national highway',
	from: 'dpwh'
};
const envelope = {
	id: 'envelope',
	name: 'Expanding envelope, folder and paper fastener',
	note: '1 piece',
	from: 'home'
};
const barangay = {
	id: 'barangay',
	name: 'Barangay clearance',
	note: 'One for you as the applicant, one for the line and grade of the road',
	from: 'barangay'
};
// Both the building and the fencing checklists ask for these
const land = [
	{ id: 'zoning', name: 'Zoning or land use clearance', from: 'planning' },
	{ id: 'locational', name: 'Locational clearance', note: '5 copies', from: 'planning' },
	{ id: 'tax', name: 'Current tax receipt', note: '5 copies', from: 'treasurer' },
	{
		id: 'declaration',
		name: 'Tax declaration, authenticated',
		note: '5 copies',
		from: 'assessor'
	},
	{
		id: 'title',
		name: 'Certificate of title',
		note: '5 copies, from the Registry of Deeds',
		from: 'agency'
	},
	{
		id: 'deed',
		name: 'Deed of sale or lease contract',
		note: '5 copies. A building permit needs an authenticated deed',
		from: 'home'
	},
	{
		id: 'lot',
		name: 'Lot technical description',
		note: '5 copies, from the DENR',
		from: 'agency'
	},
	{
		id: 'pollution',
		name: 'Anti-pollution clearance',
		note: 'From the DENR. Only for commercial and industrial buildings',
		from: 'agency'
	},
	{ id: 'nha', name: 'National Housing Authority clearance', from: 'agency' }
];
const connection = [
	{
		id: 'declaration',
		name: 'Tax declaration R13',
		note: '2 photocopies',
		from: 'assessor'
	},
	{
		id: 'right',
		name: 'Proof of your right over the land',
		note: '2 photocopies',
		from: 'home'
	},
	{
		id: 'drawing',
		name: 'Detailed engineering drawing',
		note: '5 sets, signed by the civil engineer or architect',
		from: 'builder'
	},
	{ id: 'barangay', name: 'Barangay clearance', note: '1 photocopy', from: 'barangay' }
];

const letter = {
	id: 'letter',
	name: 'Application letter',
	note: 'Or a resolution',
	from: 'home'
};
const byLetter = (name) => [
	{ at: OFFICE, text: 'Submit your letter.' },
	inspect,
	pay,
	{ at: OFFICE, text: `Receive your ${name} permit.` }
];

const needs = [
	{
		id: 'permit',
		question: 'What are you working on?',
		programs: [
			{
				id: 'build',
				label: 'New building',
				title: 'Building permit',
				time: '4 to 7 days',
				fee: 'Computed by the office',
				staff: ['soliva', 'quizol'],
				form: [
					{ file: 'checklist_of_unified', name: 'the full checklist' },
					file('building-form', 'the building permit form'),
					{ file: '7096_architectural', name: 'the architectural form' },
					{ file: 'structural', name: 'the structural form' },
					file('electrical-form', 'the electrical form'),
					file('plumbing-form', 'the plumbing form'),
					{ file: 'sanitary', name: 'the sanitary form' },
					file('mechanical-form', 'the mechanical form'),
					{ file: 'electronics', name: 'the electronics form' }
				],
				papers: [
					{
						id: 'plans',
						name: 'Building plans',
						note: '5 sets, signed and sealed: location, site, floors, elevations, sections, foundation, framing, details, plumbing, electrical and mechanical',
						from: 'builder'
					},
					{
						id: 'form',
						name: 'Unified building permit form',
						note: '7 copies, sealed and notarized',
						from: 'builder'
					},
					{
						id: 'forms',
						name: 'Architectural, electrical, sanitary and plumbing forms',
						note: '7 copies of each',
						from: 'builder'
					},
					{
						id: 'materials',
						name: 'Bill of materials and cost estimate',
						note: '7 copies, typed, sealed and notarized',
						from: 'builder'
					},
					{ id: 'specs', name: 'Building specifications', note: '7 copies', from: 'builder' },
					{
						id: 'structural',
						name: 'Structural design and computation',
						note: '2 original copies',
						from: 'builder'
					},
					{ id: 'boring', name: 'Boring test', from: 'builder' },
					{
						id: 'ids',
						name: 'PTR and PRC IDs of everyone who signed',
						note: '5 certified copies',
						from: 'builder'
					},
					{ id: 'logbook', name: 'Construction logbook', note: '2 copies', from: 'builder' },
					barangay,
					...land,
					{ id: 'fire', name: 'Fire safety clearance', from: 'fire' },
					highway,
					envelope
				],
				after: [
					{ at: OFFICE, text: 'Submit your forms and papers.' },
					{ at: FIRE, text: 'The fire station checks your plans.' },
					pay,
					{ at: OFFICE, text: 'Sign the logbook and receive your building permit.' }
				],
				note: 'Bring this checklist every time you visit or follow up.'
			},
			{
				id: 'repair',
				label: 'Repair',
				title: 'Repair permit',
				staff: ['quizol'],
				form: { file: 'repair', name: 'the repair permit form' },
				papers: [{ id: 'form', name: 'Repair permit form', from: 'office' }],
				after: [{ at: OFFICE, text: 'Ask what else your repair needs, then submit the form.' }],
				note: 'Major repairs and renovations need a building permit.'
			},
			{
				id: 'fence',
				label: 'Fence',
				title: 'Fencing permit',
				time: '2 to 3 working days',
				fee: 'By length',
				staff: ['quizol'],
				form: [
					{ file: 'checklist_of_fencing', name: 'the full checklist' },
					file('fencing-form', 'the fencing permit form')
				],
				papers: [
					{
						id: 'form',
						name: 'Fencing permit form',
						note: '7 copies, sealed',
						from: 'builder'
					},
					{
						id: 'plans',
						name: 'Fencing plans',
						note: 'Signed by a civil engineer or architect',
						from: 'builder'
					},
					{
						id: 'materials',
						name: 'Bill of materials and cost estimate',
						note: '7 copies, typed and sealed',
						from: 'builder'
					},
					{ id: 'specs', name: 'Specifications', note: '7 copies', from: 'builder' },
					{
						id: 'ids',
						name: 'PTR and PRC IDs of everyone who signed',
						note: '5 certified copies',
						from: 'builder'
					},
					{ id: 'logbook', name: 'Construction logbook', note: '2 copies', from: 'builder' },
					barangay,
					...land,
					{
						id: 'fire',
						name: 'Fire safety clearance',
						note: 'Only if your fence has electrical wiring',
						from: 'fire'
					},
					highway,
					envelope
				],
				after: [
					{ at: OFFICE, text: 'Submit your form and papers.' },
					pay,
					{ at: OFFICE, text: 'The staff inspect the site, then release your permit.' }
				]
			},
			{
				id: 'sign',
				label: 'Sign',
				title: 'Sign permit',
				staff: ['quizol'],
				form: { file: 'sign_permit', name: 'the sign permit form' },
				papers: [{ id: 'form', name: 'Sign permit form', from: 'office' }],
				after: [{ at: OFFICE, text: 'Ask what else your sign needs, then submit the form.' }]
			},
			{
				id: 'electric',
				label: 'Electricity',
				title: 'Electrical permit',
				time: '1 to 2 days',
				fee: '₱207.45 for homes, ₱360 for commercial and institutional',
				staff: ['quizol'],
				form: [
					{ file: 'electrical_permit', name: 'the office checklist' },
					file('electrical-form', 'the electrical permit form')
				],
				papers: [
					{ id: 'dorelco', name: 'Approved application form', from: 'dorelco' },
					{ id: 'form', name: 'Electrical permit form', note: 'Filled up', from: 'builder' },
					{
						id: 'layout',
						name: 'Electrical layout plan',
						note: 'Also bring 1 reduced copy',
						from: 'builder'
					},
					{
						id: 'pictures',
						name: 'Pictures of the building, inside and outside',
						note: 'With your electrician (ABE) in the picture, and signed by the ABE',
						from: 'builder'
					},
					...connection,
					{ id: 'locational', name: 'Locational clearance', from: 'planning' },
					{ id: 'fsic', name: 'Fire Safety Inspection Certificate', from: 'fire' },
					{
						id: 'award',
						name: 'Entry pass and certificate of award',
						note: '2 photocopies, only for housing beneficiaries',
						from: 'home'
					}
				],
				after: [
					{ at: OFFICE, text: 'Submit your papers. The office sends them to the fire station.' },
					{ at: OFFICE, text: 'The staff inspect the site and give you an order of payment.' },
					pay,
					{ at: OFFICE, text: 'The building official signs your papers and releases the permit.' }
				]
			},
			{
				id: 'water',
				label: 'Water',
				title: 'Certificate for a water connection',
				time: '1 day',
				fee: '₱430',
				staff: ['quizol'],
				form: { file: 'checklist_of_water', name: 'the office checklist' },
				papers: [
					{ id: 'prime', name: 'Approved application form', from: 'primewater' },
					{ id: 'picture', name: 'Picture of the house', note: '2 photocopies', from: 'home' },
					...connection,
					{
						id: 'consent',
						name: 'Affidavit of consent',
						note: 'Only if you do not own the lot',
						from: 'home'
					},
					{ id: 'permit', name: 'Original building permit', from: 'home' },
					{ id: 'locational', name: 'Locational clearance', from: 'planning' }
				],
				after: [
					{ at: OFFICE, text: 'Submit your papers.' },
					pay,
					{ at: OFFICE, text: 'The staff inspect the site. Then claim your certificate.' }
				],
				note: 'You can also ask the office through its Facebook page.'
			},
			{
				id: 'occupancy',
				label: 'Moving in',
				title: 'Occupancy permit',
				time: '4 to 6 days',
				fee: '₱360 for commercial and institutional. Homes vary',
				staff: ['soliva', 'quizol'],
				form: [
					{ file: 'checklist_for_occupancy', name: 'the office checklist' },
					file('occupancy-form', 'the occupancy form'),
					{ file: 'certificate_of_completion', name: 'the completion form' }
				],
				papers: [
					{
						id: 'completion',
						name: 'Certificate of completion',
						note: '5 copies, notarized and signed by you and the architect or civil engineer. With a contractor, the contractor signs too',
						from: 'builder'
					},
					{
						id: 'form',
						name: 'Unified occupancy form',
						note: '5 copies, signed and sealed',
						from: 'builder'
					},
					{
						id: 'electrical',
						name: 'Certificate of completion for the electrical works',
						from: 'builder'
					},
					{ id: 'logbook', name: 'Construction logbook', note: '1 copy', from: 'builder' },
					{
						id: 'licenses',
						name: 'Valid licenses and PTR of the professionals',
						note: '3 photocopies',
						from: 'builder'
					},
					{
						id: 'as-built',
						name: 'As-built plans',
						note: '4 sets, if the building changed from the approved plans',
						from: 'builder'
					},
					{
						id: 'photos',
						name: 'Photos of the finished building',
						note: 'Front, sides and back',
						from: 'home'
					},
					{ id: 'permit', name: 'Building permit', note: '2 photocopies', from: 'home' },
					{
						id: 'order',
						name: 'Order of payment of your building permit',
						note: '2 photocopies',
						from: 'home'
					},
					{ id: 'fsic', name: 'Fire Safety Inspection Certificate', from: 'fire' }
				],
				after: [
					{ at: OFFICE, text: 'Submit your form and papers.' },
					pay,
					{ at: OFFICE, text: 'The staff inspect the building.' },
					{ at: OFFICE, text: 'Sign the logbook and receive your occupancy permit.' }
				]
			},
			{
				id: 'dig',
				label: 'Digging',
				title: 'Excavation permit',
				time: '1 to 2 days',
				fee: 'Computed by the office',
				staff: ['quizol'],
				form: file('excavation-form', 'the excavation permit form'),
				papers: [
					letter,
					{
						id: 'form',
						name: 'Excavation permit form',
						note: 'Print it from this page, or get one there',
						from: 'office'
					}
				],
				after: byLetter('excavation')
			},
			{
				id: 'demolish',
				label: 'Demolition',
				title: 'Demolition permit',
				time: '1 to 2 days',
				fee: 'Computed by the office',
				staff: ['quizol'],
				form: { file: 'demolition', name: 'the demolition permit form' },
				papers: [letter],
				after: byLetter('demolition')
			},
			{
				id: 'burial',
				label: 'Burial',
				title: 'Burial permit',
				time: '2 to 3 hours',
				staff: ['quizol'],
				form: { file: 'burial', name: 'the burial permit form' },
				who: {
					question: 'Which place in the cemetery?',
					options: [
						['grave', 'Individual grave'],
						['five', 'Niche, 5 years'],
						['ten', 'Niche, 10 years'],
						['renew', 'Renew a niche'],
						['family', 'Family lot']
					]
				},
				by: {
					grave: { fee: '₱150 for the lot, plus ₱100', note: 'The lot is good for 3 years.' },
					five: {
						fee: '₱7,000 for the niche, plus ₱100',
						note: 'The rent is good for 5 years, with 10% for each year in the Buban area. Ask the office how it applies to you.'
					},
					ten: {
						fee: '₱12,000 for the niche, plus ₱100',
						note: 'The form lists this as rental for 10 years or sale. Ask the office which one you need.'
					},
					renew: { fee: '₱3,500 for the niche, plus ₱100' },
					family: { fee: '₱100' }
				},
				papers: [
					{ id: 'death', name: 'Registered death certificate', from: 'registrar' },
					{ id: 'form', name: 'Burial permit form', from: 'office' }
				],
				after: [
					{ at: OFFICE, text: 'Submit the certificate and the form.' },
					{ at: 'Cemetery', text: 'The staff check the lot.' },
					{ at: TREASURER, text: 'Pay the fee and keep the receipt.' },
					{ at: OFFICE, text: 'Show the receipt and receive the permit.' }
				]
			},
			{
				id: 'yearly',
				label: 'Yearly inspection',
				title: 'Yearly inspection of a business building',
				time: '2 to 6 days',
				fee: 'Computed by the office',
				staff: ['quizol'],
				papers: [
					{ id: 'form', name: 'Business permit application form', from: 'home' },
					{ id: 'plan', name: 'Detailed structural plan', from: 'builder' }
				],
				after: [
					{ at: 'Your business', text: 'The staff inspect the building.' },
					pay,
					{ at: OFFICE, text: 'The office approves and records your application.' }
				]
			},
			{
				id: 'project',
				label: 'Barangay project',
				title: 'Program of work for a public project',
				time: '7 days or more',
				staff: ['cabaguing'],
				form: { file: 'request_for_program', name: 'the request form' },
				papers: [
					{ id: 'request', name: 'Request letter or resolution', from: 'home' },
					{
						id: 'form',
						name: 'Request for program of work',
						note: 'With a simple sketch of the place',
						from: 'office'
					},
					{
						id: 'land',
						name: 'Social safeguard, zoning certification for an existing road, or deed of donation',
						note: 'The office cannot make a program of work without it',
						from: 'home'
					}
				],
				after: [
					{ at: OFFICE, text: 'Present your request.' },
					{
						at: OFFICE,
						text: 'The staff inspect the place, then prepare the estimate and drawings.'
					},
					{ at: "Mayor's Office", text: 'The proposal is approved and signed.' }
				]
			}
		]
	}
];

/** What the shared checklist needs to know about this office */
export const engineering = {
	key: 'engineering',
	source: 'From the Municipal Engineering Office of Tanauan, Leyte',
	needs,
	places: {
		builder: 'From your engineer or architect',
		home: 'Bring from home',
		office: 'Get it from the Engineering Office',
		barangay: 'Your barangay hall',
		planning: 'Planning Office',
		treasurer: TREASURER,
		assessor: "Assessor's Office",
		registrar: 'Civil Registrar',
		fire: FIRE,
		dorelco: 'DORELCO',
		primewater: 'PrimeWater',
		agency: 'Other government offices',
		dpwh: 'DPWH'
	},
	staff: [
		{
			id: 'soliva',
			name: 'Engr. Raul S. Soliva',
			title: 'Municipal Engineer and Building Official'
		},
		{ id: 'quizol', name: 'Hector C. Quizol', title: 'Engineering Aide' },
		{ id: 'cabaguing', name: 'Engr. Realen T. Cabaguing', title: 'Engineer I' }
	],
	photo
};

// Sections follow the office's organizational chart. Titles come from its older staff list.
export const crew = [
	{
		name: 'Planning',
		people: [
			['Engr. Realen T. Cabaguing', 'Head, Engineer I', 'cabaguing'],
			['Ar. Ofelia M. Mostajo', 'Project Architect', 'mostajo'],
			['Engr. Ellsworth Gabriel Devaras', '', 'devaras'],
			['Margielyn G. Malate', 'Project Personnel', 'malate'],
			['Rhenzo T. Tobias', 'Project Personnel', 'tobias'],
			['Analyn A. Udtohan', 'Project Personnel', 'udtohan'],
			['Laurence Paul Fabre', 'Project Personnel', 'fabre']
		]
	},
	{
		name: 'Electrical',
		people: [
			['Engr. Cristian G. Delmigues', 'Engineer I, Electrical Engineer', 'delmigues'],
			['Engr. Jetro Jay C. Macacando', 'Project Engineer', 'macacando']
		]
	},
	{
		name: 'Implementation',
		people: [
			['Engr. Derwin D. Badion', 'Head, Engineer II', 'badion'],
			['Engr. Dennis C. Ignacio', 'Engineering Assistant', 'ignacio'],
			['Engr. Edner H. Lotoc', 'Project Engineer', 'lotoc']
		]
	},
	{
		name: 'Building permits (PD 1096)',
		people: [
			['Hector C. Quizol', 'Head, Engineering Aide', 'quizol'],
			['John Ike P. Cinco', 'Project Personnel', 'cinco']
		]
	}
];
