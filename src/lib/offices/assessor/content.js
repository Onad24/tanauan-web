import { portraits } from '$lib/offices/portraits.js';

// Papers, copies, times and fees come from the office's own profile and its Citizen's Charter
const files = import.meta.glob('./photos/*', { eager: true, query: '?url', import: 'default' });
export const photo = portraits(files);

const OFFICE = "Assessor's Office";
const TREASURER = "Treasurer's Office";
const PROVINCE = 'Provincial Assessor, Baybay City';
const TWO = '2 copies';

const form = { id: 'form', name: 'Request form', from: 'office' };
const authority = {
	id: 'authority',
	name: 'Authorization letter',
	note: 'Only if you are asking for someone else',
	from: 'home'
};
// Every change to a tax declaration asks for these
const folder = [
	{
		id: 'ids',
		name: 'Valid IDs',
		note: '2 copies, for everyone involved and the authorized representative',
		from: 'home'
	},
	{
		id: 'attorney',
		name: 'Special power of attorney',
		note: '2 copies, if someone is acting for the owner',
		from: 'home'
	},
	{ id: 'folder', name: 'Long folders', note: '2 pieces', from: 'home' },
	{ id: 'clearance', name: 'Tax clearance for this year', note: TWO, from: 'treasurer' },
	{ id: 'tracer', name: 'History tracer', note: TWO, from: 'office' }
];
const technical = [
	{ id: 'subdivision', name: 'Approved subdivision plan', note: TWO, from: 'denr' },
	{
		id: 'technical',
		name: 'Technical description, BL Form 37',
		note: TWO,
		from: 'denr'
	}
];
const status = [
	{ id: 'alienable', name: 'A and D certification', note: TWO, from: 'denr' },
	{ id: 'lot', name: 'Lot status certification', note: TWO, from: 'denr' }
];
const deed = {
	id: 'deed',
	name: 'Registered deed',
	note: '2 copies. Such as a deed of sale, waiver, donation or extrajudicial settlement',
	from: 'deeds'
};
const icar = { id: 'icar', name: 'ICAR from the BIR', note: TWO, from: 'deeds' };
const previous = {
	id: 'previous',
	name: 'Previous tax declaration',
	note: TWO,
	from: 'home'
};
const after = (first) => [
	{ at: OFFICE, text: first },
	{ at: OFFICE, text: 'The staff check your papers and prepare the tax declaration.' },
	{ at: PROVINCE, text: 'The office sends it to the province for approval.' },
	{ at: OFFICE, text: 'Receive your approved tax declaration and the notice of assessment.' }
];

const needs = [
	{
		id: 'assessor',
		question: 'What do you need?',
		programs: [
			{
				id: 'copy',
				label: 'A copy or certificate',
				title: 'Certified true copy',
				time: '37 minutes',
				fee: '₱80',
				staff: ['miranda'],
				who: {
					question: 'Which one?',
					options: [
						['copy', 'Certified true copy'],
						['none', 'No property holdings'],
						['land', 'Land holdings'],
						['owner', 'Registered owner'],
						['history', 'History tracer']
					]
				},
				by: {
					none: { title: 'Certificate of no property holdings', time: '10 minutes' },
					land: { title: 'Certificate of land holdings', time: '10 minutes' },
					owner: { title: 'Certificate of registered owner', time: '10 minutes' },
					history: { title: 'History tracer', time: '15 minutes' }
				},
				papers: [
					form,
					{
						id: 'id',
						name: 'Valid ID',
						from: 'home',
						who: ['none', 'land', 'owner', 'history']
					},
					{
						id: 'details',
						name: 'Details of the property',
						note: 'The tax declaration number or the lot information',
						from: 'home',
						who: ['history']
					},
					{
						id: 'receipt',
						name: 'Latest real property tax receipt',
						from: 'home',
						who: ['copy', 'land']
					},
					{ ...authority, who: ['copy', 'none', 'owner'] }
				],
				after: [
					{ at: OFFICE, text: 'Say what you need. The staff check the record.' },
					{ at: TREASURER, text: 'Pay the ₱80 and keep the receipt.' },
					{ at: OFFICE, text: 'Show the receipt and receive your signed copy.' }
				],
				note: 'If you are not the declared owner, the office may ask for the deed, an affidavit or a special power of attorney.'
			},
			{
				id: 'transfer',
				label: 'Change the owner',
				title: 'Transfer a tax declaration',
				time: '15 days or more',
				fee: 'Transfer fee and property tax',
				staff: ['miranda'],
				papers: [
					{
						id: 'title',
						name: 'Certified true copy of the title',
						note: 'Original or transfer certificate, 2 copies',
						from: 'deeds'
					},
					deed,
					icar,
					...technical,
					...status,
					...folder,
					{ id: 'fee', name: 'Transfer fee certificate', note: TWO, from: 'treasurer' }
				],
				after: after('Submit your papers.')
			},
			{
				id: 'first',
				label: 'First declaration',
				title: 'New tax declaration for titled land',
				time: '15 days or more',
				fee: 'Depends on the property',
				staff: ['miranda'],
				papers: [
					{
						id: 'title',
						name: 'Certified true copy of the original title',
						note: '2 photocopies',
						from: 'deeds'
					},
					deed,
					icar,
					...technical,
					...status,
					...folder,
					{
						id: 'request',
						name: 'Letter request and pro forma letter',
						from: 'office'
					},
					{
						id: 'barc',
						name: 'BARC certification',
						note: 'Says nobody else claims the land. Posted for 15 days in the barangay of the property',
						from: 'barangay'
					}
				],
				after: after('Submit your papers.')
			},
			{
				id: 'building',
				label: 'New building or machine',
				title: 'Declare a new building or machinery',
				time: 'About 47 days',
				fee: 'Free',
				staff: ['tolibas'],
				papers: [
					{ id: 'envelope', name: 'Long brown envelope', from: 'home' },
					{
						id: 'id',
						name: 'Valid ID',
						note: 'Photocopy, with signatures of the owner or representative',
						from: 'home'
					},
					{
						id: 'land',
						name: 'Old tax declaration of the land',
						note: 'Photocopy',
						from: 'home'
					},
					{ id: 'deed', name: 'Deed', note: 'Photocopy', from: 'home' },
					{ id: 'floor', name: 'Floor plan', note: 'Photocopy', from: 'home' },
					{
						id: 'sketch',
						name: 'Sketch with the measurements of the floor area',
						from: 'home'
					},
					{ id: 'photos', name: 'Photos of the building or machinery', from: 'home' },
					{
						id: 'sworn',
						name: 'Sworn statement',
						note: 'Notarized',
						from: 'home'
					},
					{
						id: 'attorney',
						name: 'Updated special power of attorney',
						note: 'Notarized, if someone is acting for the owner',
						from: 'home'
					},
					{ id: 'cedula', name: 'Community tax certificate', from: 'treasurer' },
					{
						id: 'receipt',
						name: 'Property tax receipt up to this year',
						from: 'treasurer'
					},
					{ id: 'notice', name: 'Notice of inspection and inspection form', from: 'office' }
				],
				after: [
					{ at: 'Your property', text: 'The staff inspect the building or machinery.' },
					...after('Submit your papers.')
				]
			},
			{
				id: 'correct',
				label: 'Wrong details',
				title: 'Correct or update a tax declaration',
				time: 'About 48 days',
				fee: 'Free',
				staff: ['tolibas'],
				papers: [
					{
						id: 'letter',
						name: 'Letter asking for the correction',
						note: '1 copy, addressed to the Provincial Assessor',
						from: 'home'
					},
					{
						id: 'administration',
						name: 'Affidavit of administration',
						note: '1 copy',
						from: 'home'
					},
					{
						id: 'heirship',
						name: 'Affidavit of heirship or any deed',
						note: TWO,
						from: 'home'
					},
					{
						id: 'witnesses',
						name: 'Affidavit of two disinterested persons',
						note: TWO,
						from: 'home'
					},
					{
						id: 'dated',
						name: 'Verified, named and dated certificate',
						note: TWO,
						from: 'home'
					},
					previous,
					{
						id: 'title',
						name: 'Certified true copy of the title',
						note: '2 copies, if the lot is titled',
						from: 'deeds'
					},
					...technical,
					...folder
				],
				after: after('Submit your papers. The staff inspect the property.'),
				note: 'For a wrong name or area, damage, or other changes without a new building.'
			},
			{
				id: 'use',
				label: 'Change of land use',
				title: 'Reclassify a tax declaration',
				time: '15 days or more',
				fee: 'Depends on the property',
				staff: ['tolibas'],
				papers: [
					{
						id: 'letter',
						name: 'Letter asking for the reclassification',
						note: '1 copy, addressed to the Provincial Assessor',
						from: 'home'
					},
					previous,
					{ id: 'title', name: 'Certificate of title', note: TWO, from: 'deeds' },
					{ id: 'zoning', name: 'Zoning certificate and maps', note: TWO, from: 'planning' },
					{ id: 'actual', name: 'Land actual use certification', note: TWO, from: 'ask' },
					...technical,
					...folder
				],
				after: after('Submit your papers.')
			},
			{
				id: 'mortgage',
				label: 'Mortgage or bail bond',
				title: 'Record a mortgage, lien or bail bond',
				time: '21 minutes',
				fee: 'Free',
				staff: ['orit'],
				papers: [],
				after: [
					{ at: PROVINCE, text: 'Have the record verified.' },
					{ at: OFFICE, text: 'Ask for the note to be added to the tax declaration.' },
					{ at: OFFICE, text: 'Receive your signed copy.' }
				]
			}
		]
	}
];

/** What the shared checklist needs to know about this office */
export const assessor = {
	key: 'assessor',
	source: "From the Municipal Assessor's Office of Tanauan, Leyte",
	needs,
	places: {
		home: 'Bring from home',
		office: OFFICE,
		barangay: 'Your barangay hall',
		planning: 'Planning Office',
		treasurer: TREASURER,
		deeds: 'Registry of Deeds',
		denr: 'DENR or CENRO',
		ask: 'Ask the staff where to get it'
	},
	staff: [
		{ id: 'orit', name: 'Engr. Rochel M. Orit', title: 'Municipal Assessor' },
		{
			id: 'miranda',
			name: 'Hennie Melody A. Miranda',
			title: 'Clerical Aide, Assessment Records'
		},
		{
			id: 'tolibas',
			name: 'Marenilo P. Tolibas',
			title: 'Bookbinder I, Appraisal and Assessment'
		}
	],
	photo
};

export const crew = [
	{
		name: 'Assessment records',
		people: [
			['Hennie Melody A. Miranda', 'Clerical Aide', 'miranda'],
			['Rexly C. Cumpio', 'Clerical Aide', 'cumpio'],
			['Rengie L. Creer', 'Clerical Aide', 'creer']
		]
	},
	{
		name: 'Tax mapping',
		people: [
			['Teodoro B. Florendo Jr.', 'Tax Mapping Aide', 'florendo'],
			['John Lexter T. Basas', 'Clerical Aide', 'basas']
		]
	},
	{
		name: 'Appraisal and assessment',
		people: [
			['Marenilo P. Tolibas', 'Bookbinder I', 'tolibas'],
			['Jesalyn C. Casilan', 'Clerical Aide', 'casilan']
		]
	},
	{
		name: 'Information technology',
		people: [
			['Paul Emmanuelle M. Sacro', 'Clerk I', 'sacro'],
			['Monalisa Ocado', 'Clerical Aide', 'ocado']
		]
	}
];
