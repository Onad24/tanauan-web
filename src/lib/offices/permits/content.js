// Papers, times and fees come from the office's own checklists, forms and Citizen's Charter
const files = import.meta.glob('./forms/*', { eager: true, query: '?url', import: 'default' });
const file = (name, label) => ({ url: files[`./forms/${name}`], name: label });
// This office has not given portraits
export const photo = () => null;

const OFFICE = 'Business Permit Office';
const TREASURER = "Treasurer's Office";
const CLERKS = ['alabar', 'malate', 'maceda'];
const businessForm = [
	file('business-permit-form.pdf', 'the application form'),
	file('business-checklist.jpg', 'the full checklist')
];
const kinds = {
	question: 'What kind of business is it?',
	options: [
		['shop', 'Shop or service'],
		['stall', 'Market stall'],
		['resort', 'Resort or pool'],
		['contractor', 'Contractor']
	]
};

const attorney = {
	id: 'attorney',
	name: 'Notarized special power of attorney',
	note: 'Only if someone is filing for the owner',
	from: 'home'
};
const resolutions = {
	id: 'resolution',
	name: 'Board or members resolution',
	note: 'Only for corporations and cooperatives',
	from: 'home'
};
const police = { id: 'police', name: 'National police clearance', from: 'police' };
const cedula = { id: 'cedula', name: 'Cedula', from: 'treasurer' };
const permit = { id: 'permit', name: 'Original business permit', from: 'home' };

const first = [
	{ id: 'form', name: 'Unified application form', from: 'home' },
	{
		id: 'proof',
		name: 'Proof of business identity',
		note: 'DTI for a sole owner, SEC for a corporation, CDA for a cooperative',
		from: 'registry'
	}
];
const lease = {
	id: 'lease',
	name: 'Contract of lease',
	note: 'Only if you are renting',
	from: 'home'
};
const agent = {
	...attorney,
	name: 'Special power of attorney and both IDs'
};
// Asked of new and returning businesses alike
const checks = [
	{ id: 'clearance', name: 'Barangay clearance for business', from: 'barangay' },
	{ id: 'objection', name: 'Barangay resolution of no objection', from: 'barangay' },
	{ ...cedula, note: 'Photocopy' },
	{ id: 'sanitary', name: 'Sanitary permit to operate', from: 'health' },
	{ id: 'cards', name: 'Health cards for employees', from: 'health' },
	{ id: 'fire', name: 'Fire safety inspection certificate', from: 'fire' },
	{ id: 'cctv', name: 'Certification for installed CCTV', from: 'police' },
	{ ...police, note: 'For the owner and employees' },
	{ id: 'peso', name: 'PESO registration of owner and employees', from: 'peso' },
	{
		id: 'environment',
		name: 'MENRO, Agriculture or Planning certification',
		from: 'offices'
	},
	{
		id: 'food',
		name: 'BFAD certificate or CNC',
		note: 'Ask the office if your business needs one',
		from: 'offices'
	},
	{ id: 'market', name: 'Market stall verification', from: 'market', who: ['stall'] },
	{ id: 'rescue', name: 'MDRRMO certification', from: 'rescue', who: ['resort'] },
	{
		id: 'picture',
		name: 'Picture of your physical office',
		from: 'home',
		who: ['contractor']
	}
];
const permitSteps = [
	{ at: OFFICE, text: 'Submit your form and papers. The staff check them and compute your fees.' },
	{ at: TREASURER, text: 'Pay the amount on your tax order of payment.' },
	{ at: OFFICE, text: 'Show the official receipt and claim your business permit.' }
];
const paid = (what) => [
	{ at: OFFICE, text: 'Submit your papers and get an order of payment.' },
	{ at: TREASURER, text: 'Pay the ₱80 and keep the receipt.' },
	{ at: OFFICE, text: `Show the receipt and claim your ${what}.` }
];
const COMPLETE = 'The office starts only when your papers are complete.';

const seminar = {
	id: 'seminar',
	name: 'Traffic seminar or endorsement',
	note: 'From the Traffic Management head',
	from: 'traffic'
};
const inspection = {
	id: 'inspection',
	name: 'Inspection of your unit',
	note: 'By the permit office inspector or the police',
	from: 'office'
};
const lastYear = {
	id: 'last',
	name: "Last year's permit",
	note: 'Only if you are renewing',
	from: 'home'
};
const rideSteps = [
	{ at: OFFICE, text: 'Submit your form and papers. Have your unit inspected.' },
	{ at: TREASURER, text: 'Pay the amount the office computed.' },
	{ at: OFFICE, text: 'Show the receipt and claim your permit.' }
];

const needs = [
	{
		id: 'permits',
		question: 'What are you doing?',
		programs: [
			{
				id: 'new',
				label: 'Opening a business',
				title: 'New business permit',
				time: 'Under 30 minutes',
				fee: 'Computed by the office',
				staff: CLERKS,
				form: businessForm,
				who: kinds,
				papers: [
					...first,
					{ id: 'capital', name: 'Declaration of capital', from: 'home' },
					lease,
					{
						id: 'lessor',
						name: "Owner's latest business permit",
						note: "Only if you are renting. This is your lessor's permit",
						from: 'home'
					},
					{
						id: 'property',
						name: 'Property identification number',
						note: 'Of the lot or building you will use',
						from: 'home'
					},
					agent,
					{ id: 'occupancy', name: 'Copy of the occupancy permit', from: 'engineering' },
					...checks
				],
				after: permitSteps,
				note: COMPLETE
			},
			{
				id: 'renew',
				label: 'Renewing a permit',
				title: 'Renew a business permit',
				time: 'Under 30 minutes',
				fee: 'Computed by the office',
				staff: CLERKS,
				form: businessForm,
				who: kinds,
				papers: [
					...first,
					{ id: 'last', name: "Last year's business permit", from: 'home' },
					{
						id: 'sales',
						name: 'Notarized statement of gross sales, or income tax return',
						from: 'home'
					},
					lease,
					agent,
					...checks
				],
				after: permitSteps,
				note: `Permits are renewed from the first month of each year. ${COMPLETE}`
			},
			{
				id: 'close',
				label: 'Closing a business',
				title: 'Close a business',
				time: 'About 10 minutes',
				fee: 'A percentage of what you paid',
				staff: CLERKS,
				papers: [
					{
						id: 'letter',
						name: 'Letter of intent',
						note: 'Give the reason and the date you are closing',
						from: 'home'
					},
					permit,
					{
						id: 'receipts',
						name: 'Sworn statement of gross receipts',
						note: 'For your last operation',
						from: 'home'
					},
					{ id: 'books', name: 'Book of accounts or income tax return', from: 'home' },
					resolutions,
					attorney,
					{
						id: 'status',
						name: 'Barangay certification',
						note: 'Says whether the business still exists',
						from: 'barangay'
					}
				],
				after: [
					{ at: OFFICE, text: 'File your papers and get an order of payment.' },
					{ at: TREASURER, text: 'Pay the charges and keep the receipt.' },
					{ at: OFFICE, text: 'Show the receipt and claim your certification.' }
				]
			},
			{
				id: 'move',
				label: 'Moving a business',
				title: 'Move to a new location',
				time: 'About 20 minutes',
				fee: '₱80',
				staff: CLERKS,
				papers: [
					{
						id: 'request',
						name: 'Letter of request',
						note: 'Give the new location',
						from: 'home'
					},
					{ ...permit, note: 'The original and a photocopy' },
					attorney,
					{
						id: 'place',
						name: 'Barangay certification',
						note: 'From the barangay you are moving to',
						from: 'barangay'
					}
				],
				after: paid('certification')
			},
			{
				id: 'owner',
				label: 'Changing the owner',
				title: 'Change the owner of a business',
				time: 'About 20 minutes',
				fee: '₱80',
				staff: CLERKS,
				papers: [
					{
						id: 'request',
						name: 'Letter of request',
						note: 'Give the reason for the change',
						from: 'home'
					},
					{ ...permit, note: 'The original and a photocopy' },
					{
						id: 'receipts',
						name: 'Sworn statement of gross receipts',
						note: 'For the last operation',
						from: 'home'
					},
					resolutions,
					attorney
				],
				after: paid('certification')
			},
			{
				id: 'ride',
				label: 'Tricycle or motorcycle',
				title: 'Tricycle, motopot or motorcycle permit',
				fee: 'Computed by the office',
				staff: CLERKS,
				form: [
					file('public-transport-form.pdf', 'the application form'),
					file('motorcycle-checklist.jpg', 'the full checklist')
				],
				papers: [
					{ id: 'form', name: 'Application form', from: 'home' },
					{
						id: 'registration',
						name: 'Photocopy of the motor vehicle registration',
						from: 'home'
					},
					{ id: 'lto', name: 'Photocopy of the latest LTO receipt', from: 'home' },
					{
						id: 'license',
						name: "Photocopy of the driver's licenses",
						note: 'Of the owner and of the driver',
						from: 'home'
					},
					{ id: 'franchise', name: 'File copy of the franchise', from: 'home' },
					lastYear,
					{
						id: 'clearance',
						name: 'Barangay clearance',
						note: 'For your route and residence',
						from: 'barangay'
					},
					cedula,
					seminar,
					police,
					inspection
				],
				after: rideSteps,
				note: 'Permits are renewed every year.'
			},
			{
				id: 'pedal',
				label: 'Pedicab or e-trike',
				title: 'Pedicab or e-trike permit',
				fee: 'Computed by the office',
				staff: CLERKS,
				form: [
					file('public-transport-form.pdf', 'the application form'),
					file('pedicab-checklist.jpg', 'the full checklist')
				],
				papers: [
					{ id: 'form', name: 'Application form', from: 'home' },
					{ id: 'proof', name: 'Proof of ownership or deed of sale', from: 'home' },
					lastYear,
					{ id: 'clearance', name: 'Barangay clearance', from: 'barangay' },
					cedula,
					seminar,
					police,
					inspection
				],
				after: rideSteps,
				note: 'Permits are renewed every year.'
			},
			{
				id: 'copy',
				label: 'Certified copy',
				title: 'Certified true copy',
				time: 'About 20 minutes',
				fee: '₱80',
				staff: CLERKS,
				papers: [
					{
						id: 'original',
						name: 'Original business permit',
						note: 'Or the other document you want certified',
						from: 'home'
					},
					{ id: 'photocopy', name: 'Photocopy of the document', from: 'home' },
					attorney
				],
				after: paid('certified copy')
			},
			{
				id: 'certificate',
				label: 'Good moral and other forms',
				title: 'Good moral certificate',
				time: '20 minutes',
				fee: '₱80',
				staff: CLERKS,
				who: {
					question: 'Which one?',
					options: [
						['moral', 'Good moral'],
						['medical', 'Medical certificate'],
						['dance', 'Dance permit'],
						['scholar', 'Affidavit for scholarship']
					]
				},
				by: {
					medical: {
						title: 'Medical certificate form',
						time: '10 minutes',
						after: [
							{ at: TREASURER, text: 'Pay the ₱80 and keep the receipt.' },
							{ at: OFFICE, text: 'Show the receipt and claim your form.' }
						]
					},
					dance: {
						title: 'Dance permit',
						time: '10 minutes',
						fee: '₱100',
						after: [
							{ at: TREASURER, text: 'Pay the ₱100 and keep the receipt.' },
							{ at: OFFICE, text: 'Show the receipt and claim your permit.' }
						]
					},
					scholar: {
						title: 'Affidavit for a scholarship',
						time: '20 minutes',
						fee: 'Free',
						after: [
							{ at: OFFICE, text: 'Submit your papers and answer a short interview.' },
							{ at: OFFICE, text: 'Claim your affidavit.' }
						]
					}
				},
				papers: [
					{ id: 'id', name: 'Valid ID', from: 'home', who: ['moral', 'scholar'] },
					{
						id: 'barangay',
						name: 'Barangay certification or clearance',
						note: 'Or the certification for first-time jobseekers',
						from: 'barangay',
						who: ['moral']
					},
					{
						id: 'indigency',
						name: 'Certificate of indigency',
						from: 'barangay',
						who: ['scholar']
					},
					{
						id: 'endorsement',
						name: "Punong Barangay's endorsement",
						from: 'barangay',
						who: ['dance']
					},
					{ ...cedula, who: ['moral', 'scholar'] },
					{ ...police, name: 'Police clearance', who: ['moral'] },
					{
						id: 'peso',
						name: 'PESO registration',
						note: 'If the certificate is for a job',
						from: 'peso',
						who: ['moral']
					},
					{
						id: 'property',
						name: 'Certificate of no property',
						from: 'assessor',
						who: ['scholar']
					},
					{
						id: 'receipt',
						name: 'Official receipt',
						from: 'treasurer',
						who: ['medical', 'dance']
					}
				],
				after: [
					{ at: OFFICE, text: 'Show your papers.' },
					{ at: TREASURER, text: 'Pay the ₱80 and keep the receipt.' },
					{ at: OFFICE, text: 'Show the receipt and claim your certificate.' }
				]
			}
		]
	}
];

export const permits = {
	key: 'permits',
	source: 'Business Permit and Licensing Office, Municipality of Tanauan, Leyte',
	needs,
	photo,
	places: {
		home: 'Bring from home',
		registry: 'DTI, SEC or CDA',
		barangay: 'Your barangay hall',
		treasurer: TREASURER,
		health: 'Municipal Health Office',
		fire: 'Bureau of Fire Protection, Tanauan',
		police: 'Police station',
		peso: 'PESO, municipal hall',
		offices: 'Other offices, if they apply to you',
		engineering: 'Municipal Engineering Office',
		market: 'Municipal Market Office',
		rescue: 'MDRRMO',
		traffic: 'Traffic Management Section',
		assessor: "Assessor's Office",
		office: OFFICE
	},
	staff: [
		{ id: 'maceda', name: 'Rodele E. Maceda', title: 'Officer in charge' },
		{ id: 'budano', name: 'Renerio P. Budaño', title: 'Clerk, inspection' },
		{ id: 'malate', name: 'Benedicto R. Malate, Jr.', title: 'Clerk' },
		{ id: 'alabar', name: 'Lyle Claudette C. Alabar', title: 'Clerk' }
	]
};
