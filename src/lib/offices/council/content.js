// From the council's external services, its Citizen's Charter and the Vice Mayor's staff chart
const files = import.meta.glob('./photos/*', { eager: true, query: '?url', import: 'default' });
const photo = (name) => ({
	avif: files[`./photos/${name}.avif`],
	webp: files[`./photos/${name}.webp`]
});
const SB = 'Sangguniang Bayan Office';
const HALL = 'Session hall';
/** `path` is the way through the session hall: desk, committee, council or out */
const copy = {
	id: 'copy',
	label: 'Copy of an ordinance',
	title: 'Certified copy of an ordinance or resolution',
	time: '5 minutes a step',
	fee: '₱80 a page. Free for government offices',
	papers: [
		{
			id: 'letter',
			name: 'Request letter',
			note: 'Addressed to the Vice Mayor, with your purpose',
			from: 'home'
		},
		{
			id: 'receipt',
			name: 'Receipt for the fee',
			note: 'Pay after the Vice Mayor approves',
			from: 'treasurer'
		}
	],
	after: [
		{ at: "Vice Mayor's Office", text: 'Submit your letter and wait for the answer.' },
		{ at: SB, text: 'Show your receipt and receive the certified copy.' }
	],
	path: ['desk', 'chair', 'out']
};
const programs = [
	copy,
	{
		id: 'accreditation',
		label: 'Accredit a group',
		title: 'Accreditation of an association or NGO',
		time: '2 weeks',
		fee: 'Free',
		papers: [
			{ id: 'letter', name: 'Request letter', from: 'group' },
			{ id: 'bylaws', name: 'By-laws', from: 'group' },
			{ id: 'members', name: 'List of officers and members', from: 'group' },
			{ id: 'report', name: 'Yearly accomplishment report', from: 'group' },
			{ id: 'finance', name: 'Yearly financial statement', from: 'group' },
			{
				id: 'resolution',
				name: 'Board resolution',
				note: 'Says your group wants to be accredited',
				from: 'group'
			},
			{ id: 'sworn', name: 'Sworn statement', note: 'Notarized', from: 'group' },
			{ id: 'registration', name: 'Certificate of registration', from: 'agency' },
			{ id: 'form', name: 'Application form', from: 'sb' }
		],
		after: [
			{ at: SB, text: 'Submit your papers. The staff check if they are complete.' },
			{ at: HALL, text: 'A committee studies your request, then the council votes on it.' },
			{ at: SB, text: 'Receive the resolution and certificate of accreditation.' }
		],
		path: ['desk', 'committee', 'council', 'out']
	},
	{
		id: 'budget',
		label: 'Barangay or SK budget',
		title: 'Approval of a barangay budget or ordinance',
		time: '2 weeks',
		fee: 'Free',
		papers: [
			{ id: 'endorsement', name: 'Endorsement letter', from: 'budget' },
			{ id: 'details', name: 'Budget details', from: 'barangay' },
			{ id: 'other', name: 'Other papers they ask for', from: 'barangay' }
		],
		after: [
			{ at: SB, text: 'Submit the endorsement. It goes on the list for the next session.' },
			{ at: HALL, text: 'A committee studies it, then the council votes on it.' },
			{ at: SB, text: 'The staff release the approved papers.' }
		],
		path: ['desk', 'committee', 'council', 'out']
	},
	{
		id: 'law',
		label: 'Ask for a law or resolution',
		title: 'A request that needs a law or resolution',
		papers: [
			{ id: 'request', name: 'Your request', from: 'home' },
			{ id: 'mayor', name: "The Mayor's endorsement", from: 'mayor' }
		],
		after: [
			{ at: SB, text: 'Submit the request. It goes on the list for the next session.' },
			{ at: HALL, text: 'A committee studies it and reports to the council, which votes on it.' },
			{ at: SB, text: 'The staff send the result to the right office.' }
		],
		note: 'Not sure if your concern needs the council? Visit the office and ask the SB Secretary.',
		path: ['desk', 'committee', 'council', 'out']
	}
];
export const people = [
	['kapunan', 'Hon. Archie Lawrence R. Kapunan', 'Municipal Vice Mayor'],
	['seva', 'Jerry S. Seva', 'LLSE II'],
	['obejas', 'Sheila C. Obejas', 'LLSE I'],
	['mabansag', 'Ellen N. Mabansag', 'Clerk I'],
	['malate', 'Joey R. Malate', 'Clerk I'],
	['cayubit', 'Jennifer B. Cayubit', 'Clerk I'],
	['silvano', 'Lito L. Silvano Jr.', 'Clerical Aide'],
	['hababag', 'Rey Jeane C. Hababag', 'Clerical Aide'],
	['varona', 'Edmund L. Varona', 'Clerical Aide'],
	['villegas', 'Rogelio D. Villegas Jr.', 'Utility']
].map(([id, name, title]) => ({ id, name, title }));
const book = (key, list) => ({
	key,
	source: 'From the Office of the Sangguniang Bayan of Tanauan, Leyte',
	needs: [{ id: 'ask', programs: list }],
	places: {
		home: 'Bring from home',
		group: 'From your group',
		agency: 'SEC, DOLE or CDA',
		mayor: "Mayor's Office",
		budget: 'Budget Office',
		barangay: 'From your barangay',
		treasurer: "Treasurer's Office",
		sb: SB
	},
	staff: people,
	photo
});
export const council = book('council', programs);
export const vice = book('vice-mayor', [copy]);

// From the council's organizational structure, September 2026
export const memberStaff = [
	{ name: 'Office of the Secretary', people: [['Eleuterio T. Lerios', 'SB Secretary']] },
	{
		name: 'Staff of the council members',
		people: [
			['Gladys V. Ocena', 'For Hon. Jan Elmer V. Magdalaga'],
			['Jessel Ann Permejo', 'For Hon. Mark Christian Ferdinand L. Gimenez'],
			['Chezzel Ripalda', 'For Hon. Mae Jane Angelie M. Morabe-Borais'],
			['Elizabeth Fiel', 'For Hon. Cherry Anne T. Fiel'],
			['Sheena Jansen Doguiles', 'For Hon. Mark Efren E. Merilo'],
			['Jandale Rupert Quiero', 'For Hon. Josie M. Creer'],
			['Ma. Corazon Mendiola', 'For Hon. Quintin T. Octa, Jr.'],
			['Antonio Gomez', 'For Hon. Lauro A. Villero'],
			['Nygelou Sabalza', 'For Hon. Kyle C. Mesias'],
			['Cesario Halayahay, Jr.', 'For Hon. Efren E. Merilo']
		]
	}
].map((group) => ({ ...group, wide: group.people.length > 8 }));
