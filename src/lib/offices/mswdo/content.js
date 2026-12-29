import Accessibility from 'lucide-svelte/icons/accessibility';
import Baby from 'lucide-svelte/icons/baby';
import Cake from 'lucide-svelte/icons/cake';
import Droplets from 'lucide-svelte/icons/droplets';
import FileText from 'lucide-svelte/icons/file-text';
import Flame from 'lucide-svelte/icons/flame';
import Flower from 'lucide-svelte/icons/flower-2';
import Gem from 'lucide-svelte/icons/gem';
import HandHeart from 'lucide-svelte/icons/hand-heart';
import Pill from 'lucide-svelte/icons/pill';
import Users from 'lucide-svelte/icons/users';
import Utensils from 'lucide-svelte/icons/utensils';

// Papers and steps come from the office's "Programs, process and requirements" (2026).
// Times, fees and the staff in charge come from its Citizen's Charter (2025).
const files = import.meta.glob('./photos/*', { eager: true, query: '?url', import: 'default' });
export const photo = (name) => ({
	avif: files[`./photos/${name}.avif`],
	webp: files[`./photos/${name}.webp`]
});

const sheets = import.meta.glob('./forms/*', { eager: true, query: '?url', import: 'default' });
const file = (name, label) => ({ url: sheets[`./forms/${name}.pdf`], name: label });

/** The places a paper can come from. Stops follow the order of each paper list. */
export const places = {
	home: 'Bring from home',
	request: 'Request these first',
	group: 'From your group',
	doctor: 'Doctor or hospital',
	center: 'Hospital or dialysis center',
	pharmacy: 'Any pharmacy',
	rhu: 'Rural Health Unit (RHU)',
	funeral: 'Funeral parlor',
	bfp: 'Fire station (BFP)',
	mdrrmo: 'MDRRM Office',
	barangay: 'Your barangay hall',
	registrar: "Civil Registrar's Office",
	pdao: 'Persons with Disability Affairs Office (PDAO)',
	osca: 'Office of Senior Citizens Affairs (OSCA)',
	treasurer: "Treasurer's Office",
	mswdo: 'Social Welfare Office (MSWDO)'
};

const SIGNED = 'Signed by you and the barangay chairman, with the purpose written on it';
const TANAUAN_ID = {
	id: 'id',
	name: 'Valid ID',
	note: 'It must show a Tanauan address',
	from: 'home'
};
const INDIGENCY = { id: 'indigency', name: 'Barangay indigency', note: SIGNED, from: 'barangay' };
const birth = (name = 'Birth certificate') => ({
	id: 'birth',
	name,
	note: 'Photocopy, to show you are the son or daughter',
	from: 'home',
	who: ['child']
});
const marriage = (name = 'Marriage contract') => ({
	id: 'marriage',
	name,
	note: 'Photocopy, to show you are the husband or wife',
	from: 'home',
	who: ['spouse']
});
const KIN = {
	question: 'Who will process the papers?',
	options: [
		['child', 'Son or daughter'],
		['spouse', 'Husband or wife'],
		['other', 'Someone else']
	]
};
const CASH = [
	{ at: 'Social Welfare Office (MSWDO)', text: 'Give your papers and answer a short interview.' },
	{ at: "Mayor's Office", text: 'Have the documents signed.' },
	{ at: "Treasurer's Office", text: 'Receive the cash assistance.' }
];
const PRESENT = [
	{ at: 'Social Welfare Office (MSWDO)', text: 'Present all your papers at the office.' }
];
const age = (years) => ({
	id: `turned-${years}`,
	label: `Turned ${years}`,
	title: `${years === 90 ? 'Nonagenarian' : 'Centenarian'} program`,
	time: '5 days',
	staff: ['niemes'],
	who: {
		question: 'Is the senior citizen married?',
		options: [
			['married', 'Married'],
			['single', 'Not married']
		]
	},
	papers: [
		{ id: 'birth', name: 'PSA birth certificate', note: 'Photocopy', from: 'home' },
		{ id: 'senior-id', name: 'Senior Citizen ID', note: 'Photocopy', from: 'home' },
		{ id: 'marriage', name: 'Marriage contract', from: 'home', who: ['married'] },
		{ id: 'indigency', name: 'Barangay indigency', from: 'barangay' },
		{
			id: 'age',
			name: 'Barangay certificate of age',
			note: `It must say the person is already ${years} years old`,
			from: 'barangay'
		}
	],
	after: PRESENT
});
const indigency = (id, label, title, note) => ({
	id: `indigency-${id}`,
	label,
	title,
	form: file('indigency-slip', 'the personal information slip'),
	papers: [{ id: 'indigency', name: 'Barangay indigency', note, from: 'barangay' }],
	after: PRESENT
});

export const needs = [
	{
		id: 'medicine',
		text: 'I need medicine or a lab test',
		icon: Pill,
		programs: [
			{
				id: 'medicine',
				label: 'Medicine',
				title: 'Help with medicine',
				time: '5 to 10 minutes',
				fee: 'Free',
				staff: ['dela-cruz'],
				papers: [
					TANAUAN_ID,
					{
						id: 'prescription',
						name: "Doctor's prescription",
						note: "From a public doctor, hospital or RHU doctor, with the doctor's name, license number and signature",
						from: 'doctor'
					},
					{ id: 'quotation', name: 'Price quotation for the medicine', from: 'pharmacy' },
					{
						id: 'rhu',
						name: 'RHU certificate',
						note: "With the patient's name and the pharmacist's signature",
						from: 'rhu'
					},
					INDIGENCY
				],
				after: CASH
			},
			{
				id: 'laboratory',
				label: 'Lab test',
				title: 'Help with a lab test',
				time: '5 to 10 minutes',
				fee: 'Free',
				staff: ['dela-cruz'],
				papers: [
					TANAUAN_ID,
					{
						id: 'request',
						name: "Doctor's laboratory request",
						note: "From a public doctor, hospital or RHU doctor, with the doctor's name, license number and signature",
						from: 'doctor'
					},
					INDIGENCY
				],
				after: CASH
			}
		]
	},
	{
		id: 'dialysis',
		text: 'I need help with dialysis',
		icon: Droplets,
		programs: [
			{
				id: 'dialysis',
				title: 'Dialysis assistance',
				who: {
					question: 'Who will process the papers?',
					options: [['patient', 'The patient'], ...KIN.options]
				},
				papers: [
					{ id: 'patient-id', name: "Patient's valid ID", note: 'Photocopy', from: 'home' },
					{
						id: 'own-id',
						name: 'Your valid ID',
						note: 'Photocopy, as the representative',
						from: 'home',
						who: ['child', 'spouse', 'other']
					},
					birth(),
					marriage('Marriage certificate'),
					{ id: 'estimate', name: 'Cost estimate or price quotation', from: 'center' },
					{ id: 'abstract', name: 'Medical abstract', from: 'center' },
					{ id: 'indigency', name: 'Barangay indigency', from: 'barangay' }
				],
				after: PRESENT
			}
		]
	},
	{
		id: 'burial',
		text: 'Someone in my family died',
		icon: Flower,
		question: 'Which burial help fits?',
		note: 'Not sure which one fits, or if you can ask for more than one? The office will tell you.',
		programs: [
			{
				id: 'burial-senior',
				label: 'For a senior citizen, ₱2,000',
				title: 'Burial help for a senior citizen',
				amount: '₱2,000',
				time: '5 days',
				staff: ['niemes'],
				who: KIN,
				papers: [
					{ id: 'id', name: 'Your valid ID', from: 'home' },
					{
						id: 'senior-id',
						name: "Deceased's Senior Citizen ID",
						note: 'Photocopy',
						from: 'home'
					},
					{
						id: 'death',
						name: 'Death certificate',
						note: 'It must be authenticated',
						from: 'request'
					},
					birth(),
					marriage(),
					{ id: 'indigency', name: 'Barangay indigency', note: 'In your name', from: 'barangay' }
				],
				after: PRESENT
			},
			{
				id: 'burial-volunteer',
				label: 'For a barangay volunteer, ₱10,000',
				title: 'Burial help for a barangay volunteer',
				amount: '₱10,000',
				time: '5 days',
				staff: ['niemes'],
				who: KIN,
				papers: [
					{ id: 'id', name: 'Your valid ID', from: 'home' },
					{ id: 'volunteer-id', name: "Volunteer's valid ID", from: 'home' },
					{
						id: 'death',
						name: 'Death certificate',
						note: 'Registered, certified true copy',
						from: 'request'
					},
					birth(),
					marriage(),
					{ id: 'oath', name: 'Appointment and oath of office', from: 'request' },
					{
						id: 'resolution',
						name: 'Resolution of service',
						note: 'It must say the volunteer served and can claim the burial help',
						from: 'request'
					},
					{
						id: 'volunteer',
						name: 'Barangay certification of the volunteer',
						from: 'barangay'
					},
					{ id: 'indigency', name: 'Barangay indigency', note: 'In your name', from: 'barangay' }
				],
				after: PRESENT
			},
			{
				id: 'burial-parlor',
				label: 'Paid to the funeral parlor, ₱5,000',
				title: 'Burial help paid to the funeral parlor',
				amount: '₱5,000',
				who: KIN,
				papers: [
					{ id: 'id', name: 'Your valid ID', note: 'Photocopy', from: 'home' },
					{
						id: 'death',
						name: 'Death certificate',
						note: 'It must be authenticated',
						from: 'request'
					},
					birth('PSA birth certificate'),
					marriage(),
					{ id: 'contract', name: 'Funeral contract', note: 'The original', from: 'funeral' },
					{
						id: 'indigency',
						name: 'Barangay indigency',
						note: 'The original, in your name',
						from: 'barangay'
					}
				],
				after: [
					...PRESENT,
					{ at: 'Funeral parlor', text: 'The ₱5,000 is paid straight to the funeral parlor.' }
				]
			},
			{
				id: 'burial',
				label: 'For anyone else',
				title: 'Burial help for families in crisis',
				time: '5 to 10 minutes',
				fee: 'Free',
				staff: ['dela-cruz'],
				papers: [
					TANAUAN_ID,
					{
						id: 'death',
						name: 'Death certificate',
						note: 'Certified true copy, with the registry number',
						from: 'request'
					},
					{
						id: 'indigency',
						name: 'Barangay indigency',
						note: 'For the nearest kin, such as the husband, wife or daughter',
						from: 'barangay'
					}
				],
				after: CASH
			}
		]
	},
	{
		id: 'daily-needs',
		text: 'We need help with daily needs',
		icon: Utensils,
		programs: [
			{
				id: 'daily-needs',
				title: 'Help with daily needs',
				time: '5 to 10 minutes',
				fee: 'Free',
				staff: ['dela-cruz'],
				papers: [TANAUAN_ID, INDIGENCY],
				after: CASH
			}
		]
	},
	{
		id: 'fire',
		text: 'Our house burned',
		icon: Flame,
		programs: [
			{
				id: 'fire',
				title: 'Fire assistance',
				papers: [
					{ id: 'id', name: 'Your valid ID', note: 'Photocopy', from: 'home' },
					{ id: 'photos', name: 'Photos of the fire', from: 'home' },
					{ id: 'bfp', name: 'BFP certification', from: 'bfp' },
					{ id: 'mdr', name: 'MDR certification', from: 'mdrrmo' },
					{ id: 'indigency', name: 'Barangay indigency', note: 'In your name', from: 'barangay' },
					{ id: 'report', name: 'Fire incident report', from: 'mswdo' },
					{ id: 'eligibility', name: 'Certificate of eligibility', from: 'mswdo' }
				],
				after: PRESENT
			}
		]
	},
	{
		id: 'senior',
		text: "I'm a senior citizen",
		icon: Cake,
		question: 'What do you need?',
		programs: [
			{
				id: 'senior-id',
				label: 'Senior Citizen ID',
				title: 'Senior Citizen ID',
				form: file('senior-id-form', 'the OSCA ID form'),
				staff: ['tolibas'],
				papers: [
					{
						id: 'id',
						name: 'Valid ID',
						note: "Photocopy, such as a National ID, Voter's ID or PhilHealth ID",
						from: 'home'
					},
					{ id: 'picture', name: '1x1 ID picture', from: 'home' },
					{ id: 'residency', name: 'Certificate of residency', from: 'barangay' },
					{
						id: 'form',
						name: 'OSCA ID application form',
						note: 'Print it from this page, or fill it up there',
						from: 'osca'
					}
				],
				after: [
					{ at: 'OSCA', text: 'Submit the form with your papers. OSCA prints your ID.' },
					{ at: "MSWDO and Mayor's Office", text: 'OSCA sends your ID to both for signature.' },
					{ at: 'OSCA', text: 'Claim your Senior Citizen ID from the staff.' }
				]
			},
			age(90),
			age(100)
		]
	},
	{
		id: 'disability',
		text: 'I have a disability',
		icon: Accessibility,
		question: 'What do you need?',
		programs: [
			{
				id: 'pwd-id',
				label: 'PWD ID',
				title: 'PWD ID and booklet',
				time: '1 to 2 days',
				form: file('pwd-id-form', 'the PWD form'),
				staff: ['cinco'],
				papers: [
					{ id: 'pictures', name: 'Two 1x1 ID pictures', from: 'home' },
					{
						id: 'medical',
						name: 'Medical certificate',
						note: 'From the RHU or any medical doctor',
						from: 'doctor'
					},
					{
						id: 'residency',
						name: 'Barangay certificate',
						note: 'As proof that you live there',
						from: 'barangay'
					},
					{
						id: 'form',
						name: 'PWD application form',
						note: 'Print it from this page, or fill it up there',
						from: 'pdao'
					}
				],
				after: [
					{ at: 'PDAO', text: 'Submit your papers for assessment.' },
					{ at: 'PDAO', text: 'Receive your ID card and booklet.' }
				]
			},
			{
				id: 'pwd-complaint',
				label: 'File a complaint',
				title: 'File a complaint as a person with disability',
				staff: ['cinco'],
				papers: [],
				after: [
					{ text: 'File your complaint. Someone will help you do it.' },
					{ text: 'It is recorded, and you are told it was received.' },
					{
						text: 'It gets a first assessment, then goes to the right office or to the committee.'
					},
					{ text: 'The facts are checked, or both sides meet in mediation.' },
					{ text: 'A decision or action is made, and you are told about it.' },
					{ text: 'The case is followed up, then closed and put on file.' }
				]
			}
		]
	},
	{
		id: 'solo-parent',
		text: "I'm a solo parent",
		icon: Baby,
		programs: [
			{
				id: 'solo-parent',
				title: 'Solo Parent ID',
				fee: '₱100',
				form: file('solo-parent-form', 'the Solo Parent form'),
				staff: ['capilo'],
				who: {
					question: 'Has your spouse died?',
					options: [
						['no', 'No'],
						['widowed', 'Yes']
					]
				},
				papers: [
					{ id: 'id', name: 'Valid ID', note: '1 photocopy', from: 'home' },
					{ id: 'two', name: 'One 2x2 ID picture', from: 'home' },
					{ id: 'one', name: 'One 1x1 ID picture', from: 'home' },
					{
						id: 'births',
						name: "Children's birth certificates",
						note: 'For children 22 years old and below',
						from: 'home'
					},
					{ id: 'death', name: "Spouse's death certificate", from: 'request', who: ['widowed'] },
					{
						id: 'child',
						name: 'Barangay certificate',
						note: "It must state your child's name",
						from: 'barangay'
					},
					{
						id: 'form',
						name: 'Solo Parent application form',
						note: 'Print it from this page, or get one there',
						from: 'mswdo'
					},
					{ id: 'receipt', name: 'Receipt for the ₱100 fee', from: 'treasurer' }
				],
				after: [{ at: 'Solo Parent focal person', text: 'Submit all your papers for assessment.' }],
				note: "The Citizen's Charter also lists a marriage contract if you are married, and a sworn statement. Ask the office if you need them."
			}
		]
	},
	{
		id: 'marriage',
		text: "We're getting married",
		icon: Gem,
		programs: [
			{
				id: 'marriage',
				title: 'Pre-marriage counseling',
				time: '2 hours',
				fee: 'Paid at the Treasurer',
				staff: ['salubon'],
				papers: [
					{
						id: 'cenomar',
						name: 'CENOMAR of both partners',
						note: 'Certificate of No Marriage Record, from the PSA',
						from: 'request'
					},
					{ id: 'checklist', name: 'Checklist', from: 'registrar' },
					{ id: 'receipt', name: 'Official receipt', from: 'treasurer' }
				],
				after: [
					{
						at: 'Social Welfare Office (MSWDO)',
						text: 'Show your papers, then attend the counseling.'
					},
					{
						at: 'Social Welfare Office (MSWDO)',
						text: 'Receive your counseling certificate for the marriage license.'
					}
				],
				note: 'The office lists the counseling for ages 25 and below. The same papers are needed for the pre-marriage certificate of compliance.'
			}
		]
	},
	{
		id: 'indigency',
		text: 'I need a certificate of indigency',
		icon: FileText,
		question: 'What is it for?',
		programs: [
			indigency(
				'philhealth',
				'PhilHealth',
				'Municipal indigency for PhilHealth',
				"With the PhilHealth member's name and the purpose"
			),
			indigency(
				'scholarship',
				'Scholarship',
				'Municipal indigency for a scholarship',
				"With the student's name, both parents' names, occupations and annual income, and the barangay chairman's signature"
			),
			indigency(
				'legal',
				'Legal help (PAO or IBP)',
				'Municipal indigency for legal help',
				"With the client's name, occupation, the purpose and the barangay chairman's signature"
			),
			indigency(
				'record',
				'Correcting a record',
				'Municipal indigency for a clerical error or change of gender',
				"With the client's name, the purpose and the barangay chairman's signature"
			)
		]
	},
	{
		id: 'youth',
		text: "We're a youth group",
		icon: Users,
		programs: [
			{
				id: 'youth',
				title: 'Youth organization certificate (YORP)',
				time: 'About 6 days',
				staff: ['ripalda'],
				papers: [
					{ id: 'profile', name: 'Organization profile', from: 'group' },
					{ id: 'officers', name: 'Registration and directory of officers', from: 'group' },
					{ id: 'members', name: 'List of members in good standing', from: 'group' },
					{ id: 'bylaws', name: 'Constitution and by-laws', from: 'group' },
					{ id: 'president', name: "President's ID card", from: 'group' }
				],
				after: [
					{
						at: 'Local Youth Development Office LGU Tanauan on Facebook',
						text: 'Answer the registration form and send the requirements.'
					},
					{
						at: 'Local Youth Development Office',
						text: 'Your group gets its registration number and the certificate is printed.'
					},
					{
						at: 'Local Youth Development Office',
						text: 'The youth development officer signs it, then it is released to you.'
					}
				]
			}
		]
	},
	{
		id: 'referral',
		text: 'I need help from another agency',
		icon: HandHeart,
		question: 'What is the help for?',
		programs: [
			{
				id: 'referral-medical',
				label: 'Medical',
				title: 'Referral for medical help',
				time: '15 to 20 minutes',
				fee: 'Free',
				staff: ['salubon', 'cinco'],
				papers: [
					{ id: 'id', name: 'Valid ID', from: 'home' },
					{ id: 'abstract', name: 'Medical abstract or certificate', from: 'doctor' },
					{
						id: 'request',
						name: 'Laboratory request, prescription or hospital bill',
						from: 'doctor'
					},
					{ id: 'indigency', name: 'Barangay indigency', from: 'barangay' }
				],
				after: [
					{
						at: 'Social Welfare Office (MSWDO)',
						text: 'Answer an interview. The staff write your social case study report.'
					},
					{ at: 'The recommended agency', text: 'Go to the agency the office sends you to.' }
				]
			},
			{
				id: 'referral-burial',
				label: 'Burial',
				title: 'Referral for burial help',
				time: '15 to 20 minutes',
				fee: 'Free',
				staff: ['salubon', 'cinco'],
				papers: [
					{ id: 'id', name: 'Valid ID', from: 'home' },
					{ id: 'death', name: 'Registered death certificate', from: 'request' },
					{ id: 'contract', name: 'Funeral contract', from: 'funeral' },
					{ id: 'indigency', name: 'Barangay indigency', from: 'barangay' }
				],
				after: [
					{
						at: 'Social Welfare Office (MSWDO)',
						text: 'Answer an interview. The staff write your social case study report.'
					},
					{ at: 'The recommended agency', text: 'Go to the agency the office sends you to.' }
				]
			}
		]
	}
];

/** `help` is the choice at the top of the page that this person handles */
export const staff = [
	{
		id: 'borja',
		name: 'Jasmin U. Borja, RSW',
		title: 'Municipal Social Welfare and Development Officer'
	},
	{
		id: 'salubon',
		name: 'Ruth Josephine T. Salubon, RSW',
		title: 'Social Welfare Officer',
		help: ['marriage', 'Pre-marriage counseling']
	},
	{
		id: 'cinco',
		name: 'Arleen B. Cinco, RSW',
		title: 'Social Welfare Assistant and PDAO focal person',
		help: ['disability', 'PWD ID']
	},
	{
		id: 'tolibas',
		name: 'Marina T. Tolibas, RSW',
		title: 'OSCA Head',
		help: ['senior', 'Senior Citizen ID']
	},
	{
		id: 'capilo',
		name: 'Jean M. Capilo',
		title: 'LGU link for Pantawid and Solo Parent focal person',
		help: ['solo-parent', 'Solo Parent ID']
	},
	{ id: 'gonzaga', name: 'Edward C. Gonzaga, LPT', title: 'Day Care Officer' },
	{
		id: 'ripalda',
		name: 'Renato Ripalda',
		title: 'Local Youth Development Officer I',
		help: ['youth', 'Youth groups']
	},
	{
		id: 'niemes',
		name: 'Crisman Niemes',
		title: 'Elderly Welfare Designate',
		help: ['burial', 'Burial help']
	},
	{ id: 'quinos', name: 'Ginny C. Quinos', title: 'Clerk I' },
	{
		id: 'dela-cruz',
		name: 'Josephine T. Dela Cruz',
		title: 'Clerical Aide',
		help: ['medicine', 'Help in a crisis']
	},
	{ id: 'meniano', name: 'Angel T. Meniano', title: 'Clerical Aide' },
	{ id: 'abella', name: 'Christian Benedict A. Abella', title: 'Clerical Aide' }
];

export const about = [
	[
		'Vision',
		'A society where the poor, vulnerable and disadvantaged are empowered for an improved quality of life.'
	],
	[
		'Mission',
		'To develop, implement and coordinate social protection and poverty reduction solutions for and with the poor, vulnerable and disadvantaged.'
	]
];
export const pages = [
	['Day Care Services', '/Departments/Day Care'],
	['Senior Citizens (OSCA)', '/Departments/OSCA'],
	['Local Youth Development', '/Departments/LYDO'],
	['Solo Parent', '/Departments/Solo-Parent'],
	['Persons with Disability', '/Departments/PWD']
];

/** What the shared checklist needs to know about this office */
export const mswdo = {
	key: 'mswdo',
	source: 'From the Municipal Social Welfare and Development Office of Tanauan, Leyte',
	needs,
	places,
	staff,
	photo
};
