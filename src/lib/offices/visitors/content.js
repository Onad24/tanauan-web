// From the Tourism Office's own service guide, application form and staff chart
const files = import.meta.glob('./photos/*', { eager: true, query: '?url', import: 'default' });
const sheets = import.meta.glob('./forms/*', { eager: true, query: '?url', import: 'default' });
const TOURISM = 'Tourism Office';
const TREASURER = "Treasurer's Office";
export const tourism = {
	key: 'tourism',
	source: 'From the Municipal Tourism Office of Tanauan, Leyte',
	needs: [
		{
			id: 'ask',
			programs: [
				{
					id: 'guide',
					label: 'Visit with a guide',
					title: 'Maps, travel help and a tour guide',
					time: 'About 20 minutes',
					fee: 'Free',
					papers: [
						{ id: 'id', name: 'Valid ID', from: 'home' },
						{
							id: 'letter',
							name: 'Request letter',
							note: 'Only if a group needs a tour guide',
							from: 'home'
						}
					],
					after: [
						{
							at: TOURISM,
							text: 'Sign the visitor logbook and tell the staff what you want to see.'
						},
						{ at: TOURISM, text: 'Get your maps or your guide, and a short safety briefing.' }
					]
				},
				{
					id: 'venue',
					label: 'Hold an event',
					title: 'A tourism venue or help with an event',
					time: 'Up to 7 days',
					fee: 'Set by ordinance, if there is one',
					papers: [
						{
							id: 'intent',
							name: 'Letter of intent',
							note: 'Addressed to the Mayor, attention to the Tourism Office',
							from: 'home'
						},
						{ id: 'program', name: 'Event program or proposal', from: 'home' },
						{ id: 'plan', name: 'Clean-up, waste and safety plan', from: 'home' }
					],
					after: [
						{ at: TOURISM, text: 'Submit your papers. The staff check if the venue is free.' },
						{ at: TOURISM, text: 'Join a short meeting about safety, if they call one.' },
						{ at: TREASURER, text: 'Pay the rent or garbage deposit, if there is one.' },
						{ at: TOURISM, text: 'Receive your signed venue permit.' }
					],
					note: 'For parks, public plazas and heritage centers.'
				},
				{
					id: 'business',
					label: 'Tourism business',
					title: 'Endorsement of a tourism business',
					time: 'Up to 3 days',
					fee: 'Set by the Revenue Code',
					form: { url: sheets['./forms/accreditation.pdf'], name: 'the application form' },
					papers: [
						{ id: 'dti', name: 'DTI, SEC or CDA registration', from: 'home' },
						{ id: 'owner', name: "Owner's valid ID", from: 'home' },
						{ id: 'form', name: 'Tourism application form', from: 'home' },
						{ id: 'barangay', name: 'Barangay business clearance', from: 'barangay' },
						{ id: 'fire', name: 'Fire safety certificate (FSIC)', from: 'fire' },
						{ id: 'sanitary', name: 'Sanitary permit', from: 'health' }
					],
					after: [
						{ at: TOURISM, text: 'Submit your papers. An officer may inspect your place.' },
						{ at: TREASURER, text: 'Pay the fee and keep the receipt.' },
						{ at: TOURISM, text: 'Show the receipt and receive your endorsement.' }
					],
					note: "For resorts, hotels, restaurants, tour operators and similar businesses. You need it for the Mayor's permit or DOT accreditation."
				},
				{
					id: 'data',
					label: 'Research',
					title: 'Tourism data for research',
					time: 'Within the day',
					fee: 'Free',
					papers: [
						{ id: 'school', name: 'School or company ID', from: 'home' },
						{
							id: 'endorsement',
							name: 'Endorsement letter',
							note: 'From your school or company, addressed to the Municipal Tourism Officer',
							from: 'home'
						}
					],
					after: [
						{
							at: TOURISM,
							text: 'Submit the letter, then wait about 30 minutes for the printed data.'
						}
					]
				},
				{
					id: 'appearance',
					label: 'Official visit',
					title: 'Certificate of appearance',
					time: 'About 6 minutes',
					fee: 'Free',
					papers: [
						{ id: 'order', name: 'Travel order or itinerary', from: 'home' },
						{ id: 'agency', name: 'Government or agency ID', from: 'home' }
					],
					after: [
						{
							at: TOURISM,
							text: 'Show your papers, wait for the certificate, then sign the logbook.'
						}
					],
					note: 'For visitors from other government offices and partners.'
				}
			]
		}
	],
	places: {
		home: 'Bring these',
		barangay: 'Your barangay hall',
		fire: 'Fire station',
		health: 'Health Office'
	},
	staff: [
		{ id: 'naraja', name: 'Meone C. Naraja Jr.', title: 'Tourism Operations Officer I' },
		{ id: 'cobacha', name: 'Christian Xavier S. Cobacha', title: 'Tourism Staff' },
		{ id: 'borela', name: 'Shiela May Borela', title: 'Tourism Staff' }
	],
	photo: (name) => ({ avif: files[`./photos/${name}.avif`], webp: files[`./photos/${name}.webp`] })
};
