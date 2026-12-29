// From the office's Citizen's Charter and its staff chart
const files = import.meta.glob('./photos/*', { eager: true, query: '?url', import: 'default' });
const photo = (name) => ({
	avif: files[`./photos/${name}.avif`],
	webp: files[`./photos/${name}.webp`]
});
const HR = 'HRMO';
const MAYOR = "Mayor's Office";
const pds = { id: 'pds', name: 'Personal Data Sheet (CS Form 212)', from: 'home' };
export const staff = [
	['tizon', 'Atty. Federico C. Tizon', 'HRMO III'],
	['perez', 'John Carlo A. Perez', 'HRMA'],
	['demegillo', 'Emerson C. Demegillo', 'Clerk I'],
	['ending', 'Ronjo R. Ending', 'Clerk I'],
	['almarines', 'Melissa T. Almarines', 'Admin Aide I'],
	['caonte', 'Diana D. Caonte', 'Clerical Aide']
].map(([id, name, title]) => ({ id, name, title }));
export const hrmo = {
	key: 'hrmo',
	source: 'From the Human Resource Management Office of Tanauan, Leyte',
	needs: [
		{
			id: 'ask',
			programs: [
				{
					id: 'permanent',
					label: 'Permanent job',
					title: 'Apply for a permanent job',
					time: '4 to 5 hours in all',
					fee: 'Free',
					papers: [
						{
							id: 'letter',
							name: 'Application letter',
							note: 'Addressed to the Municipal Mayor',
							from: 'home'
						},
						pds,
						{
							id: 'school',
							name: 'Transcript of records and diploma',
							note: 'Authenticated',
							from: 'home'
						},
						{
							id: 'eligibility',
							name: 'Civil service or PRC eligibility',
							note: 'Authenticated',
							from: 'home'
						},
						{ id: 'medical', name: 'Medical certificate and clearances', from: 'request' }
					],
					after: [
						{ at: HR, text: 'Check the posted vacancies, then submit your papers.' },
						{ at: HR, text: 'The selection board reviews your papers and interviews you.' },
						{ at: HR, text: 'If you qualify, complete your requirements and take your oath.' }
					]
				},
				{
					id: 'casual',
					label: 'Job order or casual',
					title: 'Apply for a job order or casual job',
					time: '30 to 45 minutes a step',
					fee: 'Free',
					papers: [
						pds,
						{ id: 'medical', name: 'Medical certificate', from: 'request' },
						{ id: 'clearance', name: 'Barangay, court and police clearance', from: 'request' }
					],
					after: [
						{ at: HR, text: 'Submit your Personal Data Sheet.' },
						{ at: HR, text: 'Join the interview. The office recommends you to the Mayor.' },
						{ at: HR, text: 'Sign your contract, then attend the orientation.' }
					]
				},
				{
					id: 'intern',
					label: 'College internship',
					title: 'Internship for college students',
					time: '30 minutes to 1 hour a step',
					fee: 'Free',
					papers: [
						{
							id: 'endorsement',
							name: 'Endorsement letter',
							note: 'From your OJT coordinator or dean',
							from: 'school'
						},
						{ id: 'resume', name: 'Resume with a recent picture', from: 'home' }
					],
					after: [
						{ at: MAYOR, text: 'Submit your endorsement letter.' },
						{ at: HR, text: 'Learn your start date and attend the orientation.' },
						{ at: HR, text: 'When you finish, submit your report and rating sheet.' }
					]
				},
				{
					id: 'immersion',
					label: 'Grade 12 immersion',
					title: 'Work immersion for Grade 12',
					time: 'About 30 minutes a step',
					fee: 'Free',
					papers: [
						{ id: 'moa', name: 'Memorandum of agreement', from: 'school' },
						{ id: 'letter', name: 'Application letter and resume', from: 'home' },
						{ id: 'consent', name: "Parent's consent", from: 'home' },
						{ id: 'medical', name: 'Medical certificate', from: 'request' },
						{ id: 'resolution', name: 'Council resolution', from: 'council' }
					],
					after: [
						{ at: MAYOR, text: 'The school submits its endorsement and agreement.' },
						{ at: HR, text: 'Attend the orientation and get your assigned office.' },
						{ at: HR, text: 'Submit your report, rating sheet and time record at the end.' }
					]
				},
				{
					id: 'certificate',
					label: 'Certificate of employment',
					title: 'Certificate of employment',
					time: '10 to 15 minutes',
					fee: '₱30',
					papers: [
						{ id: 'receipt', name: 'Receipt for the ₱30 fee', from: 'treasurer' },
						{
							id: 'authority',
							name: 'Authorization letter and valid IDs',
							note: 'Only if someone claims it for you',
							from: 'home'
						}
					],
					after: [{ at: HR, text: 'Ask for the certificate, show your receipt and wait for it.' }],
					note: 'For people who work here now, and those who resigned or retired.'
				},
				{
					id: 'staff',
					label: 'I already work here',
					title: 'Leave and clearance forms',
					form: [
						{
							url: '/forms/hrmo/CS_Form_No_6_Application_for_Leave.pdf',
							name: 'the leave form (CS Form 6)'
						},
						{
							url: '/forms/hrmo/CS_Form_No_7_Clearance_Form.pdf',
							name: 'the clearance form (CS Form 7)'
						}
					],
					papers: [
						{
							id: 'form',
							name: 'Leave form or clearance form',
							note: 'Print it from this page',
							from: 'home'
						}
					],
					after: [{ at: HR, text: 'Fill up the form you need and submit it.' }]
				}
			]
		}
	],
	places: {
		home: 'Bring from home',
		school: 'Your school',
		request: 'Request these first',
		council: 'Sangguniang Bayan',
		treasurer: "Treasurer's Office"
	},
	staff,
	photo
};
