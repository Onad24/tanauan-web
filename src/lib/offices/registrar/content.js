// Papers and steps come from the office's "Services offered". Fees come from its "Fees to
// collect" sheet. Times and where to get each paper come from its Citizen's Charter.
// Names, titles and portraits come from its organizational chart.
const files = import.meta.glob('./photos/*', { eager: true, query: '?url', import: 'default' });
const photo = (name) => ({
	avif: files[`./photos/${name}.avif`],
	webp: files[`./photos/${name}.webp`]
});

const places = {
	home: 'Bring from home',
	hospital: 'Hospital, doctor or midwife',
	psa: 'Philippine Statistics Authority (PSA)',
	church: 'Your church',
	school: 'Your school',
	barangay: 'Your barangay hall',
	comelec: 'COMELEC',
	notary: 'Notary public',
	registrar: 'Municipal Civil Registrar',
	clearance: 'Police and NBI',
	work: 'Your employer',
	newspaper: 'Newspaper',
	cemetery: 'Cemetery',
	embassy: 'Embassy or court'
};

const EVENTS = [
	['birth', 'Birth'],
	['marriage', 'Marriage'],
	['death', 'Death']
];
const COPIES = 'Bring 2 photocopies of each paper.';
const TREASURER = "Treasurer's Office";
const WITNESSES = "With photocopies of the witnesses' valid IDs";
const IF_ANY = 'If it applies';

const LICENSE = {
	time: '10 days and about 1 hour',
	fee: '₱250, plus ₱100 for counseling',
	staff: ['parmo'],
	who: {
		question: 'How old is the younger partner?',
		options: [
			['18', '18 to 20'],
			['21', '21 to 25'],
			['over', 'Over 25']
		]
	},
	after: [
		{ at: 'Civil Registrar', text: 'Submit your papers for checking.' },
		{ at: TREASURER, text: 'Pay the fees and keep the official receipt.' },
		{
			at: 'Social Welfare Office',
			text: 'Attend pre-marriage counseling and get the certificate.'
		},
		{
			at: 'Civil Registrar',
			text: 'Submit everything with the counseling certificate. Your application is posted for 10 days.'
		},
		{ at: 'Civil Registrar', text: 'Claim your marriage license after the posting.' }
	],
	note: `${COPIES} The office cannot release the license before the 10 days end.`
};
const LICENSE_PAPERS = [
	{ id: 'ids', name: 'Valid government IDs', note: 'Photocopies, for both of you', from: 'home' },
	{
		id: 'cenomar',
		name: 'Certificate of No Marriage (CENOMAR)',
		note: 'For both of you',
		from: 'psa'
	},
	{
		id: 'births',
		name: 'Birth certificates',
		note: 'PSA or local copy, for both of you',
		from: 'psa'
	},
	{ id: 'residency', name: 'Barangay residency', from: 'barangay' },
	{
		id: 'consent',
		name: 'Parental consent',
		note: 'For a partner who is 18 to 20',
		from: 'registrar',
		who: ['18']
	},
	{
		id: 'advice',
		name: 'Parental advice',
		note: 'For a partner who is 21 to 25',
		from: 'registrar',
		who: ['18', '21']
	}
];

const CORRECTIONS = ['name', 'sex', 'day'];

const needs = [
	{
		id: 'registrar',
		programs: [
			{
				id: 'register',
				label: 'Register on time',
				time: 'About 50 minutes',
				staff: ['parmo'],
				who: { question: 'What will you register?', options: EVENTS },
				by: {
					birth: { title: 'Register a birth' },
					marriage: { title: 'Register a marriage' },
					death: {
						title: 'Register a death',
						fee: '₱100 burial permit',
						note: 'If the death was at home, the spouse or nearest relative must come in person. If it was in a hospital, bring 4 copies of the certificate the hospital made. Moving the body to another place needs a ₱150 permit.'
					}
				},
				papers: [
					{
						id: 'id',
						name: 'Valid government ID',
						note: 'Of the person registering',
						from: 'home'
					},
					{
						id: 'colb',
						name: 'Certificate of Live Birth',
						note: 'Signed by the doctor or midwife',
						from: 'hospital',
						who: ['birth']
					},
					{
						id: 'com',
						name: 'Certificate of Marriage',
						note: 'Signed by the couple and whoever married them',
						from: 'home',
						who: ['marriage']
					},
					{
						id: 'cod',
						name: 'Certificate of Death',
						note: 'Signed by the doctor or the Municipal Health Officer',
						from: 'hospital',
						who: ['death']
					}
				],
				after: [
					{ at: 'Civil Registrar', text: 'Give your papers and the details they ask for.' },
					{ at: 'Civil Registrar', text: 'Check the form they prepare, then have it signed.' },
					{ at: TREASURER, text: 'Pay the required fees.' },
					{ at: 'Civil Registrar', text: "Claim the owner's copy." }
				]
			},
			{
				id: 'late',
				label: 'Late registration',
				time: '10 days of posting',
				staff: ['parmo'],
				who: { question: 'What will you register?', options: EVENTS },
				by: {
					birth: {
						title: 'Late registration of a birth',
						fee: '₱60',
						form: [
							{ file: '__birth_', name: 'the joint affidavit form' },
							{ file: 'barangay_certification', name: 'the barangay certification form' }
						],
						note: `${COPIES} Some papers fit only some people, such as a voter's certificate, so ask the office which ones you need. If the parents are not married, ask about using the father's surname.`
					},
					marriage: { title: 'Late registration of a marriage' },
					death: {
						title: 'Late registration of a death',
						form: { file: '__death_', name: 'the joint affidavit form' }
					}
				},
				papers: [
					{
						id: 'national-id',
						name: 'Philippine National ID or PhilSys slip',
						from: 'home',
						who: ['birth']
					},
					{
						id: 'pictures',
						name: 'Two 2x2 pictures',
						note: 'With a white background',
						from: 'home',
						who: ['birth']
					},
					{
						id: 'bakuna',
						name: 'Bakuna record',
						note: 'For children 0 to 5 years old',
						from: 'home',
						who: ['birth']
					},
					{
						id: 'siblings',
						name: 'Birth certificates of siblings',
						note: 'At least 2',
						from: 'home',
						who: ['birth']
					},
					{
						id: 'parents',
						name: "Parents' marriage certificate",
						from: 'home',
						who: ['birth']
					},
					{
						id: 'couple-ids',
						name: "The couple's valid government IDs",
						note: 'Photocopies',
						from: 'home',
						who: ['marriage']
					},
					{
						id: 'children',
						name: "Children's birth certificates",
						note: "Showing the parents' marriage details",
						from: 'home',
						who: ['marriage']
					},
					{
						id: 'both-ids',
						name: 'Valid government IDs',
						note: 'Photocopies, of the person who died and the person registering',
						from: 'home',
						who: ['death']
					},
					{
						id: 'no-birth',
						name: 'PSA negative result',
						note: 'Shows there is no record of the birth',
						from: 'psa',
						who: ['birth']
					},
					{
						id: 'no-marriage',
						name: 'PSA negative result',
						note: 'Shows there is no record of the marriage',
						from: 'psa',
						who: ['marriage']
					},
					{
						id: 'late-cenomar',
						name: 'Certificate of No Marriage (CENOMAR)',
						note: 'For both of you',
						from: 'psa',
						who: ['marriage']
					},
					{
						id: 'no-death',
						name: 'PSA negative result',
						note: 'Shows there is no record of the death',
						from: 'psa',
						who: ['death']
					},
					{ id: 'burial', name: 'Burial certificate', from: 'cemetery', who: ['death'] },
					{ id: 'baptismal', name: 'Baptismal certificate', from: 'church', who: ['birth'] },
					{
						id: 'school',
						name: 'School record',
						note: 'Certification, Form 137, transcript or diploma',
						from: 'school',
						who: ['birth']
					},
					{ id: 'voter', name: "Voter's certification", from: 'comelec', who: ['birth'] },
					{
						id: 'barangay',
						name: 'Barangay certification',
						from: 'barangay',
						who: ['birth']
					},
					{
						id: 'affidavit',
						name: 'Joint affidavit of two disinterested persons',
						note: WITNESSES,
						from: 'notary'
					}
				],
				after: [
					{ at: 'Civil Registrar', text: 'Submit your papers.' },
					{ at: 'Civil Registrar', text: 'Check the form they fill up, then have it signed.' },
					{ at: TREASURER, text: 'Pay the required fees.' },
					{ at: 'Civil Registrar', text: "Claim the owner's copy after 10 days of posting." }
				],
				note: `${COPIES} The office's fee sheet lists no fee for this, so ask the office.`
			},
			{
				id: 'license',
				label: 'Marriage license',
				title: 'Marriage license',
				...LICENSE,
				papers: LICENSE_PAPERS
			},
			{
				id: 'license-foreigner',
				label: 'Marrying a foreigner',
				title: 'Marriage license with a foreigner',
				...LICENSE,
				papers: [
					...LICENSE_PAPERS,
					{
						id: 'capacity',
						name: 'Certificate of legal capacity to marry',
						note: "From the foreigner's embassy or consulate",
						from: 'embassy'
					},
					{
						id: 'former',
						name: 'Proof that a past marriage ended',
						note: 'If married before: divorce decree, annulment, court decree, or death certificate of the former spouse',
						from: 'embassy'
					}
				],
				note: `${LICENSE.note} Papers that are not in English must be translated.`
			},
			{
				id: 'copy',
				label: 'Certified copy',
				title: 'Certified copy of a certificate',
				time: 'About 34 minutes',
				fee: '₱80 a copy',
				staff: ['bibar', 'cordero', 'buendia'],
				who: {
					question: 'Whose record is it?',
					options: [
						['mine', 'Mine'],
						['other', "Someone else's"]
					]
				},
				papers: [
					{ id: 'my-id', name: 'Your valid government ID', from: 'home' },
					{
						id: 'owner-id',
						name: "The owner's valid government ID",
						from: 'home',
						who: ['other']
					},
					{
						id: 'proof',
						name: 'Authorization letter or proof of relationship',
						note: 'Or a Special Power of Attorney, when it applies',
						from: 'home',
						who: ['other']
					}
				],
				after: [
					{ at: 'Civil Registrar', text: 'Ask for the record. The staff checks if it is there.' },
					{ at: TREASURER, text: 'Pay ₱80 for each copy and keep the official receipt.' },
					{ at: 'Civil Registrar', text: 'Show the receipt, then wait for your copy.' }
				]
			},
			{
				id: 'correct',
				label: 'Correct a record',
				time: '10 days, then 2 to 6 months',
				staff: ['salvana'],
				who: {
					question: 'What is wrong?',
					options: [
						['clerical', 'A spelling or typing error'],
						['name', 'The first name'],
						['sex', 'The sex'],
						['day', 'The day or month of birth']
					]
				},
				by: {
					clerical: { title: 'Correct a clerical error', fee: '₱1,000' },
					name: { title: 'Change a first name', fee: '₱3,000' },
					sex: { title: 'Correct the sex on a record', fee: '₱3,000' },
					day: {
						title: 'Correct the day or month of birth',
						note: `${COPIES} The office's fee sheet does not name this correction, so ask for the fee.`
					}
				},
				papers: [
					{ id: 'valid-ids', name: 'Valid government IDs', from: 'home' },
					{
						id: 'parents-marriage',
						name: "Parents' marriage certificate",
						note: IF_ANY,
						from: 'home',
						who: ['clerical']
					},
					{
						id: 'own-marriage',
						name: 'Your marriage certificate',
						note: IF_ANY,
						from: 'home',
						who: ['clerical']
					},
					{
						id: 'marriage',
						name: 'Marriage certificate',
						note: IF_ANY,
						from: 'home',
						who: CORRECTIONS
					},
					{ id: 'other', name: 'Any other supporting papers', from: 'home' },
					{ id: 'psa-copy', name: 'PSA copy of the birth certificate', from: 'psa' },
					{ id: 'local-copy', name: 'Local copy of the birth certificate', from: 'registrar' },
					{ id: 'baptismal', name: 'Baptismal certificate', from: 'church' },
					{ id: 'school', name: 'School records', from: 'school' },
					{ id: 'voter', name: "Voter's certification", from: 'comelec' },
					{
						id: 'employment',
						name: 'Certificate of employment or service record',
						from: 'work',
						who: ['clerical']
					},
					{
						id: 'service',
						name: 'Service record',
						note: 'Or an affidavit of non-employment',
						from: 'work',
						who: CORRECTIONS
					},
					{
						id: 'clearance',
						name: 'Police and NBI clearance',
						from: 'clearance',
						who: CORRECTIONS
					},
					{
						id: 'medical',
						name: 'Medical certificate',
						note: 'From a government doctor',
						from: 'hospital',
						who: ['sex']
					},
					{ id: 'ultrasound', name: 'Ultrasound result', from: 'hospital', who: ['sex'] },
					{
						id: 'no-medical',
						name: 'Affidavit of no medical record of birth',
						from: 'notary',
						who: ['sex']
					},
					{
						id: 'publication',
						name: 'Newspaper publication',
						from: 'newspaper',
						who: CORRECTIONS
					},
					{
						id: 'indigency',
						name: 'Certificate of indigency',
						note: IF_ANY,
						from: 'barangay'
					}
				],
				after: [
					{ at: 'Civil Registrar', text: 'Show your papers for an interview and checking.' },
					{
						at: TREASURER,
						text: 'Pay the filing fee, then show the official receipt to the staff.'
					},
					{
						at: 'Civil Registrar',
						text: 'Wait while your petition is posted for 10 days in a row.'
					},
					{ at: 'Civil Registrar', text: 'Come back to sign the petition.' },
					{
						at: 'Civil Registrar General, Manila',
						text: 'The office sends your petition for final approval. This takes 2 to 6 months.'
					},
					{
						at: 'Civil Registrar',
						text: 'Get your Certificate of Finality, then ask the PSA for the corrected copy.'
					}
				],
				note: COPIES
			}
		]
	}
];

export const clerks = [
	{ id: 'parmo', name: 'Virginia T. Parmo', title: 'Clerk II' },
	{ id: 'bibar', name: 'Ma. Cyril C. Bibar', title: 'Clerk' },
	{ id: 'cordero', name: 'Philip P. Cordero', title: 'Clerk' },
	{ id: 'buendia', name: 'Jovey Ann B. Buendia', title: 'Clerk' }
];

export const fees = [
	[
		'Birth',
		[
			['Legal instrument', 150],
			['Late registration', 60]
		]
	],
	[
		'Marriage',
		[
			['Marriage license', 250],
			['Solemnization', 250],
			['Marriage counseling', 100]
		]
	],
	[
		'Death',
		[
			['Burial permit', 100],
			['Permit to transfer a body', 150]
		]
	],
	[
		'Corrections',
		[
			['Clerical error', 1000],
			['First name or sex', 3000]
		]
	],
	[
		'Any record',
		[
			['Certified copy, each', 80],
			['Electronic endorsement, if needed', 150]
		]
	]
];

/** What the shared checklist needs to know about this office */
export const registrar = {
	key: 'registrar',
	source: 'From the Municipal Civil Registrar of Tanauan, Leyte',
	needs,
	places,
	staff: [
		{ id: 'salvana', name: 'Vincent Francis A. Salvaña', title: 'Municipal Civil Registrar' },
		...clerks
	],
	photo
};
