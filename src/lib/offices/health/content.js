// Steps, papers, times and fees come from the Health Office's Citizen's Charter (2025).
// Days come from its "Work schedule and services". Names, titles and portraits come from
// its organizational chart.
const files = import.meta.glob('./photos/*', { eager: true, query: '?url', import: 'default' });
const photo = (name) => ({
	avif: files[`./photos/${name}.avif`],
	webp: files[`./photos/${name}.webp`]
});

const places = {
	home: 'Bring from home',
	form: 'Get and fill up',
	laboratory: 'Laboratory or clinic',
	barangay: 'Your barangay',
	police: 'Police station',
	office: 'Municipal Health Office'
};

const INSPECTORS = ['artogue', 'salubon', 'ripalda'];
const BUSINESS_FORM = { id: 'form', name: 'Business Permit Application Form', from: 'form' };
const XRAY = { id: 'xray', name: 'Chest X-ray result', from: 'laboratory' };

const HEALTH_CARD = {
	id: 'health-card',
	label: 'Health card',
	title: 'Health certificate or health card',
	time: '15 to 20 minutes',
	staff: INSPECTORS,
	papers: [BUSINESS_FORM, XRAY, { id: 'fecalysis', name: 'Fecalysis result', from: 'laboratory' }],
	after: [
		{ at: 'Health Office', text: 'Show your form. The staff checks it, about 15 minutes.' },
		{ at: 'Health Office', text: 'Submit your laboratory results for the doctor to sign.' },
		{ at: 'Health Office', text: 'Receive your signed certificate or card.' }
	],
	note: 'Given on Tuesdays and Thursdays. The charter lists no fee, so ask the office.'
};

const needs = [
	{
		id: 'health',
		programs: [
			{
				id: 'check-up',
				label: 'Check-up',
				title: 'Medical check-up',
				time: 'Depends on the case',
				staff: ['santo'],
				form: { file: 'individual_treatment_record', name: 'the patient record form' },
				papers: [
					{
						id: 'referral',
						name: 'Referral and family record',
						note: 'From your Barangay Health Station',
						from: 'barangay'
					}
				],
				after: [
					{ at: 'Health Office', text: 'Show your family record.' },
					{ at: 'Health Office', text: 'See the doctor for your check-up.' }
				],
				note: 'Check-ups are on Mondays and Wednesdays.'
			},
			HEALTH_CARD,
			{
				id: 'work',
				label: 'Medical certificate for work',
				title: 'Medical certificate for work',
				time: 'About 30 to 55 minutes',
				fee: '₱80',
				staff: ['santo'],
				papers: [
					{ id: 'id', name: 'Valid ID', from: 'home' },
					XRAY,
					{ id: 'cbc', name: 'CBC result', from: 'laboratory' },
					{ id: 'urinalysis', name: 'Urinalysis result', from: 'laboratory' }
				],
				after: [
					{ at: 'Health Office', text: 'Have your results checked.' },
					{ at: "Treasurer's Office", text: 'Pay ₱80 and keep the official receipt.' },
					{ at: 'Business Permit Office', text: 'Have the certificate printed.' },
					{
						at: 'Health Office',
						text: 'Show the receipt and certificate, have your examination, and get it signed.'
					}
				],
				note: 'Medical certificates are given on Tuesdays and Thursdays.'
			},
			{
				id: 'laboratory',
				label: 'Lab test',
				title: 'Laboratory test',
				time: 'About 1 hour and 20 minutes to 2 hours',
				staff: ['mercado', 'severino'],
				papers: [
					{ id: 'philhealth', name: 'PhilHealth number', from: 'home' },
					{ id: '4ps', name: '4Ps or MCCT ID', from: 'home' },
					{ id: 'indigency', name: 'Certificate of indigency', from: 'barangay' },
					{ id: 'request', name: 'Laboratory request form', from: 'office' }
				],
				after: [
					{ at: 'Laboratory', text: 'Give your request form and details.' },
					{ at: 'Laboratory', text: 'Give your sample. The staff tells you when to come back.' },
					{ at: 'Laboratory', text: 'Claim your result.' }
				],
				note: 'Tests: CBC, urinalysis, fecalysis, platelet count and blood typing. You must be enrolled in PhilHealth YAKAP with the Tanauan Health Office as your provider. Ask the laboratory if you do not have all the papers.'
			},
			{
				id: 'philhealth',
				label: 'PhilHealth',
				title: 'PhilHealth registration or update',
				time: '20 minutes',
				staff: ['buendia', 'redona-irene', 'almaden', 'balmes'],
				form: { file: 'pmrf', name: 'the PhilHealth form (PMRF)' },
				papers: [
					{ id: 'id', name: 'Valid ID', from: 'home' },
					{ id: 'birth', name: 'Birth certificate', from: 'home' },
					{ id: 'baptismal', name: 'Baptismal certificate', from: 'home' },
					{ id: 'pmrf', name: 'PhilHealth Member Registration Form (PMRF)', from: 'form' }
				],
				after: [
					{ at: 'PhilHealth desk', text: 'Give your form and papers for checking.' },
					{ at: 'PhilHealth desk', text: 'Wait while it is processed and ask what comes next.' }
				],
				note: 'Use this to register, add a dependent or correct your record.'
			},
			{
				id: 'medico-legal',
				label: 'Medico-legal',
				title: 'Medico-legal certificate',
				time: 'About 30 to 50 minutes',
				fee: '₱180',
				staff: ['santo'],
				papers: [{ id: 'police', name: 'Police request', from: 'police' }],
				after: [
					{ at: 'Health Office', text: 'Have the police request checked.' },
					{ at: "Treasurer's Office", text: 'Pay ₱180 and keep the official receipt.' },
					{ at: 'Health Office', text: 'Show the receipt and have your examination.' },
					{ at: 'Health Office', text: 'Receive the signed certificate.' }
				]
			}
		]
	},
	{
		id: 'sanitation',
		programs: [
			{
				id: 'permit',
				label: 'Sanitary permit',
				title: 'Sanitary permit',
				time: '12 to 18 minutes',
				staff: INSPECTORS,
				papers: [
					{ ...BUSINESS_FORM, note: 'Filled up completely, with the requirements it asks for' }
				],
				after: [
					{ at: 'Sanitation', text: 'Give your form and papers for checking.' },
					{ at: 'Health Office', text: 'The Municipal Health Officer signs the permit.' },
					{ at: 'Sanitation', text: 'Receive your signed permit.' }
				],
				note: 'Given on Tuesdays and Thursdays. The charter lists no fee, so ask the office.'
			},
			HEALTH_CARD,
			{
				id: 'chlorine',
				label: 'Chlorine for water',
				title: 'Chlorine granules for safe water',
				time: '10 minutes',
				staff: INSPECTORS,
				papers: [],
				after: [
					{ at: 'Health Office', text: 'Write your details in the dispensary logbook.' },
					{ at: 'Health Office', text: 'Receive the chlorine and learn how to use it properly.' }
				],
				note: 'Follow the amount the staff gives you for your water source.'
			},
			{
				id: 'complaint',
				label: 'Complaint',
				title: 'Report a sanitation problem',
				time: 'About 2 working days',
				staff: INSPECTORS,
				papers: [{ id: 'letter', name: 'Signed letter of complaint', from: 'home' }],
				after: [
					{
						at: 'Health Office',
						text: 'Submit your letter. The staff checks it in 1 to 5 minutes.'
					},
					{
						at: 'At the place',
						text: 'If it is valid, inspectors call on the barangay chairman, visit and take pictures within 1 working day.'
					},
					{ at: 'Health Office', text: 'The inspectors write a report with what should be done.' },
					{
						at: 'Barangay hall',
						text: 'The barangay gets a copy within 1 working day. Ask your barangay officials for the update.'
					}
				]
			}
		]
	},
	{
		id: 'dental',
		programs: [
			{
				id: 'extraction',
				label: 'Tooth extraction',
				title: 'Tooth extraction',
				time: 'Depends on the case',
				fee: '₱50 a tooth',
				staff: ['leones', 'odtuhan'],
				form: { file: 'dental_form', name: 'the treatment record form' },
				papers: [
					{ id: 'barangay', name: 'Updated barangay health certificate', from: 'barangay' },
					{ id: 'record', name: 'Individual Patient Treatment Record Form', from: 'office' }
				],
				after: [
					{ at: 'Health Office', text: 'List your name and contact number for an appointment.' },
					{ at: 'Dental', text: 'On your day, give your papers for checking.' },
					{ at: "Treasurer's Office", text: 'Pay ₱50 for each tooth and keep the receipt.' },
					{ at: 'Dental', text: 'Show the receipt and have the tooth pulled.' }
				],
				note: 'Mondays and Thursdays, only for those already on the list. No walk-ins.'
			},
			{
				id: 'dental-certificate',
				label: 'Dental certificate',
				title: 'Dental health certificate',
				time: '10 to 15 minutes',
				fee: '₱80',
				staff: ['leones', 'odtuhan'],
				form: { file: 'dental_form', name: 'the treatment record form' },
				papers: [
					{ id: 'barangay', name: 'Updated barangay health certificate', from: 'barangay' },
					{ id: 'record', name: 'Individual Patient Treatment Record Form', from: 'office' }
				],
				after: [
					{
						at: 'Dental',
						text: 'Tell the staff early that you need a certificate, so it is added to your payment.'
					},
					{ at: "Treasurer's Office", text: 'Pay ₱80 and keep the official receipt.' },
					{ at: 'Dental', text: 'Receive your dental health certificate.' }
				]
			}
		]
	}
];

/** Everyone in the organizational chart, by unit */
export const units = [
	[
		'Nurses and midwives',
		[
			['margallo', 'Tita C. Margallo', 'Public Health Nurse II'],
			['coronado', 'Mary Jay E. Coronado', 'Public Health Nurse II'],
			['cabrera', 'Reinah Mary Feb S. Cabrera', 'Nurse'],
			['gomez', 'Lany O. Gomez', 'Midwife'],
			['igrobay', 'Golda May B. Igrobay', 'Midwife'],
			['redona-bernadette', 'Bernadette M. Redona', 'Midwife'],
			['paujana', 'Lupicina C. Paujana', 'Midwife'],
			['esquivel', 'Fatima C. Esquivel', 'Midwife'],
			['lamata', 'Elvira J. Lamata', 'Midwife']
		]
	],
	[
		'Triage',
		[
			['salvacion', 'Ma. Lourdes D. Salvacion', 'Nurse'],
			['pardales', 'Darlene O. Pardales', 'Midwife'],
			['dalo', 'Mariel Ruth Dalo', 'Midwife']
		]
	],
	[
		'Pharmacy',
		[
			['corilla', 'Dyna Marie S. Corilla', 'Pharmacist'],
			['mendiola', 'Liza Mendiola', 'Pharmacy Assistant']
		]
	],
	[
		'Laboratory',
		[
			['mercado', 'Andrew Nathaniel F. Mercado', 'Medical Technologist'],
			['severino', 'Jessa Mae Severino', 'Laboratory Aide']
		]
	],
	[
		'Dental',
		[
			['leones', 'Dr. Karen Mae C. Leones', 'Dentist II'],
			['odtuhan', 'Katherine C. Odtuhan', 'Dental Aide']
		]
	],
	[
		'Sanitation',
		[
			['artogue', 'Jennifer B. Artogue', 'Sanitation Inspector II'],
			['salubon', 'Victorino A. Salubon', 'Sanitation Inspector I'],
			['ripalda', 'Elmer U. Ripalda', 'Sanitation Inspector I']
		]
	],
	[
		'PhilHealth',
		[
			['buendia', 'Rodel A. Buendia', 'PhilHealth Coordinator'],
			['redona-irene', 'Irene Redona', 'PhilHealth Staff'],
			['almaden', 'Sherlyn Almaden', 'PhilHealth Staff'],
			['balmes', 'Joy Balmes', 'PhilHealth Staff']
		]
	],
	[
		'Records and office',
		[
			['angelio', 'Zaira B. Angelio', 'Medical Record Officer and Encoder'],
			['golar', 'Ivanajean P. Golar', 'Clerical Aide']
		]
	],
	[
		'Drivers and support',
		[
			['cuayzon', 'Jhon Davis V. Cuayzon', 'Ambulance Driver'],
			['modesto', 'Antonio B. Modesto Jr.', 'Ambulance Driver'],
			['tiolo', 'Mariel Tiolo', 'Utility Worker'],
			['arandia', 'Lorenzo Arandia', 'Utility Worker'],
			['arcena', 'John Ray Arcena', 'Utility Worker'],
			['parone', 'Lea Parone', 'Utility Worker']
		]
	]
].map(([name, people]) => ({
	name,
	people: people.map(([id, person, title]) => ({ id, name: person, title }))
}));

const staff = [
	{ id: 'santo', name: 'Dr. Arlene V. Santo', title: 'Municipal Health Officer' },
	...units.flatMap((unit) => unit.people)
];

/** What the shared checklist needs to know about this office */
export const health = {
	key: 'health',
	source: 'From the Municipal Health Office of Tanauan, Leyte',
	needs,
	places,
	staff,
	photo
};
