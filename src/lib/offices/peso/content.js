// Papers, times and fees come from the office's Citizen's Charter and its scholarship guides.
// Forms are the ones it uploaded. Names and titles come from its job description sheets.
const files = import.meta.glob('./photos/*', { eager: true, query: '?url', import: 'default' });
export const photo = (name) => ({
	avif: files[`./photos/${name}.avif`],
	webp: files[`./photos/${name}.webp`]
});

const sheets = import.meta.glob('./forms/*', { eager: true, query: '?url', import: 'default' });
const file = (name, label) => ({ url: sheets[`./forms/${name}.pdf`], name: label });

const PESO = 'PESO';
const BOARD = 'Scholarship Board';

const needs = [
	{
		id: 'seeker',
		name: 'Looking for work',
		programs: [
			{
				id: 'register',
				label: 'Find a job',
				title: 'Register to find a job',
				staff: ['lugasan', 'macanaya'],
				form: { file: 'nsrp_form_1', name: 'the registration form' },
				papers: [
					{
						id: 'nsrp-1',
						name: 'Job seeker registration form (NSRP Form 1)',
						note: 'Write in block letters and answer everything. Write NA if it does not apply',
						from: 'peso'
					}
				],
				after: [
					{ at: PESO, text: 'Submit the form to the PESO Manager or staff.' },
					{ at: PESO, text: 'The staff screen your details and refer you to job openings.' }
				]
			},
			{
				id: 'tesda',
				label: 'Free skills training',
				title: 'TESDA training or scholarship',
				time: '7 working days',
				fee: 'Free',
				staff: ['olguera'],
				form: file('tesda-registration-form', 'the TESDA registration form'),
				papers: [
					{ id: 'small', name: 'Two 1x1 ID pictures', from: 'home' },
					{
						id: 'passport',
						name: 'One passport-size picture',
						note: 'With your name printed on it',
						from: 'home'
					},
					{ id: 'birth', name: 'Birth certificate', note: '3 photocopies', from: 'home' },
					{ id: 'id', name: 'Any valid ID', note: '3 photocopies', from: 'home' },
					{ id: 'school', name: 'Any school record', note: '3 photocopies', from: 'home' },
					{ id: 'email', name: 'An email address you still use', from: 'home' },
					{ id: 'envelope', name: 'Long brown envelope and long folder', from: 'home' },
					{
						id: 'form',
						name: 'TESDA registration form',
						note: 'Print it from this page, or get one there',
						from: 'peso'
					},
					{ id: 'intent', name: 'Letter of intent or referral', from: 'peso' }
				],
				after: [
					{ at: PESO, text: 'Ask which courses are open, their schedule and the free slots.' },
					{
						at: PESO,
						text: 'Submit your papers. The staff check them and send your name to TESDA.'
					},
					{
						at: PESO,
						text: 'Wait for word on your slot, with the date and place of the training.'
					},
					{ at: 'TESDA or the training center', text: 'Attend the orientation, then start.' }
				],
				note: 'A slot depends on how many TESDA has open.'
			}
		]
	},
	{
		id: 'student',
		name: 'A student',
		programs: [
			{
				id: 'spes',
				label: 'Student job (SPES)',
				title: 'Student job, or SPES',
				time: 'About 20 working days',
				fee: 'Free',
				staff: ['lugasan'],
				form: [
					file('spes-application-form', 'the SPES application form'),
					{ file: 'spes_oath', name: 'the SPES oath form' },
					file('spes-contract', 'the SPES contract')
				],
				who: {
					question: 'Are you in school?',
					options: [
						['student', 'Yes'],
						['out', 'No, out of school']
					]
				},
				papers: [
					{
						id: 'form',
						name: 'SPES application form',
						note: 'With passport-size pictures. Print it from this page, or get one there',
						from: 'peso'
					},
					{ id: 'intent', name: 'Letter of intent', from: 'home' },
					{ id: 'resume', name: 'Resume', from: 'home' },
					{ id: 'spes-02', name: 'Personal assessment form (SPES 02)', from: 'peso' },
					{
						id: 'birth',
						name: 'PSA birth certificate',
						note: 'Photocopy. SPES is for ages 15 to 30',
						from: 'psa'
					},
					{
						id: 'income',
						name: "Proof of your parents' income",
						note: 'Certificate of indigency or low income from the barangay or MSWDO. Their latest tax return or a BIR tax exemption also works',
						from: 'barangay'
					},
					{
						id: 'out',
						name: 'Out-of-school youth certification',
						note: 'Original, from the barangay or MSWDO',
						from: 'barangay',
						who: ['out']
					},
					{
						id: 'form-138',
						name: 'Form 138',
						note: 'Copy, for high school and senior high school',
						from: 'school',
						who: ['student']
					},
					{
						id: 'grades',
						name: 'Recent grades and school registration',
						note: 'Second semester if you can. No grades yet? Bring a certification from the school registrar',
						from: 'school',
						who: ['student']
					}
				],
				after: [
					{ at: PESO, text: 'Visit in person. The staff explain the program.' },
					{ at: PESO, text: 'Fill up the forms and submit your papers.' },
					{ at: PESO, text: 'The staff check if you qualify and match you to a workplace.' },
					{
						at: PESO,
						text: 'Sign your contract, attend the orientation, then work while the office monitors you.'
					},
					{ at: PESO, text: 'Receive your pay. The payout takes about 30 minutes.' }
				],
				note: 'If you are below 18, a parent or guardian also signs the oath. The contract is for reading first. You sign it at PESO.'
			},
			{
				id: 'scholarship',
				label: 'Municipal scholarship',
				title: 'Municipal scholarship',
				amount: '₱1,000 a month',
				fee: 'Free',
				staff: ['simborio'],
				papers: [
					{ id: 'letter', name: 'Application letter', from: 'home' },
					{
						id: 'income',
						name: 'Proof of family income',
						note: 'Not more than ₱25,000 a year',
						from: 'home'
					},
					{ id: 'registration', name: 'Certificate of registration', from: 'school' },
					{
						id: 'grades',
						name: 'Certificate of grades',
						note: 'General average of at least 85%',
						from: 'school'
					},
					{ id: 'card', name: 'Form 138 or school card', note: 'Photocopy', from: 'school' },
					{ id: 'diploma', name: 'School diploma', note: 'Photocopy', from: 'school' },
					{ id: 'moral', name: 'Good moral certificate', note: 'Photocopy', from: 'school' },
					{
						id: 'barangay',
						name: 'Barangay certification or clearance',
						note: 'Shows you live in Tanauan and have no bad record',
						from: 'barangay'
					}
				],
				after: [
					{ at: PESO, text: 'Submit your application and papers for checking.' },
					{
						at: BOARD,
						text: 'Take the 1-hour exam. You need 80% to pass. Pugay Tagumpay applicants skip it.'
					},
					{
						at: BOARD,
						text: 'The board picks the scholars, depending on the funds, and gives them a certification.'
					},
					{ at: 'Your college', text: 'Enroll in a college or vocational course in Tanauan.' },
					{ at: "Treasurer's Office", text: 'Receive ₱1,000 every month through the payroll.' }
				]
			},
			{
				id: 'evsu',
				label: 'EVSU top 15',
				title: 'Help for the top 15 students of EVSU Tanauan',
				staff: ['simborio'],
				papers: [
					{ id: 'form', name: 'Application form', from: 'peso' },
					{ id: 'id', name: 'Valid ID', from: 'home' },
					{ id: 'rank', name: 'Proof that you are in the top 15', from: 'evsu' },
					{ id: 'enrollment', name: 'Certificate of enrollment', from: 'evsu' },
					{ id: 'grades', name: 'Copy of your grades', from: 'evsu' },
					{
						id: 'residency',
						name: 'Proof that you live here',
						note: 'Barangay or municipal certification, if they ask for it',
						from: 'barangay'
					}
				],
				after: [
					{ at: PESO, text: 'Wait for the announcement, then submit your application.' },
					{ at: PESO, text: 'The office checks your papers and confirms your rank with EVSU.' },
					{ at: 'Municipal hall', text: 'The final list goes up for approval.' },
					{
						at: 'Release',
						text: 'You are told the date, time and place. Bring your ID and sign for the money.'
					}
				],
				note: 'The office may ask for other papers.'
			},
			{
				id: 'tdp',
				label: 'Tulong Dunong',
				title: 'Tulong Dunong Program',
				staff: ['simborio'],
				form: { file: 'camscanner', name: 'the application form' },
				papers: [
					{
						id: 'form',
						name: 'Application form',
						note: 'With a 2x2 picture. Answer everything, or write NA',
						from: 'peso'
					},
					{
						id: 'enrollment',
						name: 'Certificate of enrollment or registration',
						from: 'school'
					},
					{
						id: 'indigency',
						name: 'Certificate of indigency',
						note: 'If you cannot get one: a tax exemption certificate, or a case study by a registered social worker',
						from: 'barangay'
					}
				],
				after: [
					{ at: PESO, text: 'Ask the scholarship staff how and when to submit.' },
					{ at: 'CHED', text: 'The CHED regional office checks the applications.' }
				],
				note: 'For students in a first undergraduate degree who do not already get other government aid for school. The form lists what does not count.'
			},
			{
				id: 'certificate',
				label: 'SPES certificate',
				title: 'Certificate of SPES employment',
				time: '3 working days or less',
				fee: 'Free',
				staff: ['lugasan'],
				papers: [{ id: 'dtr', name: 'Proof of attendance or daily time record', from: 'peso' }],
				after: [
					{ at: PESO, text: 'Ask for the certificate, then answer a short interview.' },
					{ at: PESO, text: 'Receive your certificate.' }
				]
			}
		]
	},
	{
		id: 'business',
		name: 'Starting a small business',
		programs: [
			{
				id: 'livelihood',
				label: 'Livelihood help',
				title: 'Help to start a livelihood',
				time: '3 to 20 working days a step',
				fee: 'Free',
				staff: ['durana'],
				form: { file: 'dilp_', name: 'the DILP beneficiary form' },
				who: {
					question: 'Who is it for?',
					options: [
						['one', 'Just me'],
						['group', 'Our group']
					]
				},
				by: {
					group: {
						title: 'Help for a group livelihood',
						note: 'DOLE lists help of up to ₱250,000 for 15 to 25 members, ₱500,000 for 26 to 50, and ₱1,000,000 for more than 50. The real amount depends on your project and the funds. Government and LGU employees and 4Ps members generally do not qualify.',
						after: [
							{ at: PESO, text: 'Tell the staff about your group and your plan.' },
							{ at: PESO, text: 'Submit your papers and choose who will manage the project.' },
							{ at: 'DOLE', text: 'DOLE checks the plan, and may visit your group and the place.' },
							{ at: 'DOLE', text: 'If it is approved, your group signs an agreement with DOLE.' },
							{
								at: 'DOLE and PESO',
								text: 'Attend the training and receive the help. They check on your livelihood.'
							}
						]
					}
				},
				papers: [
					{
						id: 'id',
						name: 'Valid ID',
						note: 'Photocopy, issued by the government',
						from: 'home',
						who: ['one']
					},
					{
						id: 'proposal',
						name: 'Livelihood proposal',
						note: 'Your business, the tools and materials, the cost, who will buy, and the income you expect. PESO can help you write it',
						from: 'home'
					},
					{ id: 'registration', name: 'Certificate of registration', from: 'home', who: ['group'] },
					{ id: 'bylaws', name: 'Constitution and by-laws', from: 'home', who: ['group'] },
					{
						id: 'members',
						name: 'Group profile, with a list of officers and members',
						from: 'home',
						who: ['group']
					},
					{ id: 'resolution', name: 'Resolution of the group', from: 'home', who: ['group'] },
					{ id: 'ids', name: 'Valid ID of each member', from: 'home', who: ['group'] },
					{
						id: 'dilp',
						name: 'DILP beneficiary form',
						note: 'With a picture. A group needs one for each member',
						from: 'peso'
					}
				],
				after: [
					{
						at: PESO,
						text: 'Submit your papers. The office helps you complete the proposal and recommends it to DOLE.'
					},
					{ at: PESO, text: 'Sign the proposal once it is ready.' },
					{
						at: 'DOLE',
						text: 'DOLE checks if the plan can work, then decides. PESO does not approve it.'
					},
					{
						at: PESO,
						text: 'Attend the training and receive the help, usually tools and materials, not cash.'
					}
				],
				note: 'For self-employed people with low income, unpaid family workers, low-paid, seasonal and displaced workers, farmers, fisherfolk, women, youth, PWDs, seniors and indigenous peoples. Government and LGU employees and 4Ps members generally do not qualify.'
			}
		]
	},
	{
		id: 'abroad',
		name: 'Back from work abroad',
		programs: [
			{
				id: 'helpdesk',
				label: 'Help desk',
				title: 'Help desk for returning workers',
				time: '7 working days a step',
				fee: 'Free',
				staff: ['retaga'],
				papers: [
					{
						id: 'documents',
						name: 'Any papers about your problem',
						note: 'Such as referrals, pictures or police reports',
						from: 'home'
					}
				],
				after: [
					{ at: PESO, text: 'Report to the office with your papers for checking.' },
					{ at: PESO, text: 'Answer an interview.' },
					{ at: PESO, text: 'The office refers you to the help you need.' }
				]
			}
		]
	},
	{
		id: 'employer',
		name: 'Hiring workers',
		programs: [
			{
				id: 'vacancy',
				label: 'Post a job',
				title: 'Register your business and post a job',
				staff: ['macanaya', 'lugasan'],
				form: { file: 'nsrp_form_2', name: 'the employer form' },
				papers: [
					{
						id: 'nsrp-2',
						name: 'Establishment registration form (NSRP Form 2)',
						note: 'With your TIN and the details of the job',
						from: 'peso'
					}
				],
				after: [{ at: PESO, text: 'Submit the form to the PESO Manager or staff.' }]
			},
			{
				id: 'recruit',
				label: 'Recruit in Tanauan',
				title: 'Hold a recruitment activity',
				time: '1 day a step',
				fee: '₱500 or ₱1,000',
				staff: ['retaga'],
				papers: [{ id: 'intent', name: 'Letter of intent to the municipality', from: 'home' }],
				after: [
					{ at: PESO, text: 'Submit your letter.' },
					{ at: "Treasurer's Office", text: 'Pay for the Certificate of No Objection.' },
					{ at: PESO, text: 'Receive the certificate for your recruitment activity.' }
				],
				note: 'Ask the office which fee applies to you.'
			}
		]
	}
];

export const staff = [
	{ id: 'lugasan', name: 'Mikee S. Lugasan', title: 'Employment Facilitation Officer, SPES' },
	{
		id: 'durana',
		name: 'Keisha Dominique P. Durana',
		title: 'Livelihood and Community Employment Coordinator'
	},
	{
		id: 'simborio',
		name: 'Chona T. Simborio',
		title: 'Administrative Assistant, scholarships'
	},
	{
		id: 'olguera',
		name: 'Carmilo Ruel L. Olguera',
		title: 'Skills Training Coordinator and Liaison Officer'
	},
	{
		id: 'macanaya',
		name: 'Dayanara Dely O. Macanaya',
		title: 'Labor Market Information Officer'
	}
];

/** What the shared checklist needs to know about this office */
export const peso = {
	key: 'peso',
	source: 'From the Public Employment Service Office of Tanauan, Leyte',
	needs,
	places: {
		home: 'Bring from home',
		peso: 'Get it from PESO',
		psa: 'Philippine Statistics Authority (PSA)',
		school: 'Your school',
		evsu: 'EVSU Tanauan',
		barangay: 'Your barangay hall'
	},
	staff: [{ id: 'retaga', name: 'Joselita L. Retaga', title: 'PESO Manager' }, ...staff],
	photo
};
