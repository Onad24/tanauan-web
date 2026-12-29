// Services come from the office's Citizen's Charter. Names come from its staff chart.
const files = import.meta.glob('./photos/*', { eager: true, query: '?url', import: 'default' });
const photo = (name) => ({
	avif: files[`./photos/${name}.avif`],
	webp: files[`./photos/${name}.webp`]
});
const TREASURER = "Treasurer's Office";
const OFFICE = 'Accounting Office';
const documents = [
	{ id: 'voucher', name: 'Disbursement voucher (DV)', from: 'office' },
	{ id: 'request', name: 'Obligation request (OBR)', from: 'office' },
	{
		id: 'support',
		name: 'Supporting documents',
		note: 'The ones COA Circular 2012-001 lists for your transaction',
		from: 'office'
	}
];
/** `desks` are the stamps the voucher collects in the opening */
const programs = [
	{
		id: 'certificate',
		label: 'Certificate of no obligations',
		title: 'Certificate of no outstanding obligations',
		time: 'About 11 minutes',
		fee: '₱80',
		staff: ['villegas'],
		papers: [
			{ id: 'bidding', name: 'Details of the bidding you will join', from: 'home' },
			{ id: 'receipt', name: 'Receipt for the ₱80 fee', from: 'treasurer' }
		],
		after: [
			{ at: OFFICE, text: 'Show your receipt. The staff check the records.' },
			{ at: OFFICE, text: 'Receive the certificate, signed by the Municipal Accountant.' }
		],
		note: 'It says whether you still owe the municipality anything.',
		desks: [
			[TREASURER, 'Fee paid'],
			[OFFICE, 'Records checked'],
			['Municipal Accountant', 'Signed']
		]
	},
	{
		id: 'regular',
		label: 'Regular expense',
		title: 'Payment of a regular expense',
		time: 'Within the day',
		fee: 'Free',
		papers: documents,
		after: [
			{ at: 'Budget Office', text: 'Submit the DV and OBR with complete papers.' },
			{ at: OFFICE, text: 'The staff review the papers and certify the voucher.' },
			{ at: TREASURER, text: 'The Treasurer certifies it and issues the check.' }
		],
		desks: [
			['Budget Office', 'Received'],
			[OFFICE, 'Certified'],
			[TREASURER, 'Check issued']
		]
	},
	{
		id: 'capital',
		label: 'Project or purchase',
		title: 'Payment for a project or big purchase',
		time: 'Up to 7 working days',
		fee: 'Free',
		papers: [
			{
				id: 'contract',
				name: 'Contract and transaction papers',
				note: 'From the BAC, Engineering or Supply Office',
				from: 'office'
			},
			...documents.slice(2)
		],
		after: [
			{
				at: OFFICE,
				text: 'The staff check if the contract is complete, proper and legal, then prepare the DV and OBR.'
			},
			{ at: "Mayor's Office", text: 'The papers go to the Mayor.' },
			{ at: 'Budget Office', text: 'The DV and OBR are submitted with the papers.' },
			{ at: OFFICE, text: 'The voucher is certified, then sent to the Treasurer.' }
		],
		desks: [
			[OFFICE, 'Contract checked'],
			["Mayor's Office", 'Received'],
			['Budget Office', 'Received'],
			[OFFICE, 'Certified']
		]
	},
	{
		id: 'advice',
		label: "Accountant's advice",
		title: "Accountant's advice for checks",
		time: 'Up to 1 hour',
		fee: 'Free',
		papers: [{ id: 'checks', name: 'Issued checks with their vouchers', from: 'treasurer' }],
		after: [
			{ at: OFFICE, text: 'The staff record the withholding tax and countersign the advice.' },
			{ at: OFFICE, text: 'The Municipal Accountant approves and certifies it.' }
		],
		desks: [
			[TREASURER, 'Checks sent'],
			[OFFICE, 'Countersigned'],
			['Municipal Accountant', 'Certified']
		]
	}
];
export const units = [
	{
		name: 'Accountant and clerks',
		people: [
			['villegas', 'Mar P. Villegas', 'Municipal Accountant'],
			['jarish', 'Jarish P. Villegas', 'Clerk I'],
			['modesto', 'Glenda R. Modesto', 'Clerk I']
		]
	},
	{
		name: 'Financial accounting',
		people: [
			['palcon', 'Bernadine M. Palcon', 'Management and Audit Analyst III'],
			['regis', 'Lilibeth L. Regis', 'Bookkeeper'],
			['meniano', 'Marieta C. Meniano', 'Accounting Clerk I'],
			['basas', 'Annie G. Basas', 'Bookbinder II'],
			['de-veyra', 'Ryna O. De Veyra', 'Clerk']
		]
	},
	{
		name: 'Payroll and remittance',
		people: [
			['royeras', 'Charry Joy A. Royeras', 'Administrative Officer III'],
			['gamba', 'Racel A. Gamba', 'Clerk']
		]
	},
	{
		name: 'Records and COA',
		people: [
			['bioco', 'Vergel A. Bioco', 'Clerk I'],
			['capilitan', 'Kevin G. Capilitan', 'Clerk I']
		]
	},
	{
		name: 'Barangay accounting',
		people: [
			['borrel', 'Alyssa C. Borrel', 'LAOO I'],
			['copino', 'Elizza S. Copino', 'Clerk I'],
			['ending', 'Bernadeth Ann B. Ending', 'Clerk I']
		]
	}
].map((u) => ({ ...u, people: u.people.map(([id, name, title]) => ({ id, name, title })) }));

export const accounting = {
	key: 'accounting',
	source: 'From the Municipal Accounting Office of Tanauan, Leyte',
	needs: [{ id: 'ask', programs }],
	places: { home: 'Bring from home', office: 'From your office', treasurer: TREASURER },
	staff: units.flatMap((u) => u.people),
	photo
};
