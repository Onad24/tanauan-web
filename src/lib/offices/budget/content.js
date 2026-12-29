// From the office's Citizen's Charter
const OFFICE = 'Budget Office';
export const budget = {
	key: 'budget',
	source: 'From the Municipal Budget Office of Tanauan, Leyte',
	needs: [
		{
			id: 'ask',
			programs: [
				{
					id: 'barangay',
					label: 'Barangay or SK budget',
					title: 'Review of a barangay or SK budget',
					time: '1 day',
					fee: 'Free',
					staff: ['martija', 'pilola'],
					papers: [
						{ id: 'ordinance', name: 'Appropriation ordinance', from: 'barangay' },
						{
							id: 'plans',
							name: 'Programs, investment and procurement plans',
							note: 'Your PPAs, AIP and APP',
							from: 'barangay'
						},
						{ id: 'forms', name: 'Budget forms', from: 'office' }
					],
					after: [
						{ at: OFFICE, text: 'The staff review your programs and the parts the law requires.' },
						{
							at: 'Sangguniang Bayan',
							text: 'If all is in order, the office sends it to the council for approval.'
						}
					],
					note: 'For the barangay treasurer, Punong Barangay, SK chairperson or SK treasurer.'
				},
				{
					id: 'purchase',
					label: 'Purchase request',
					title: 'Purchase request',
					time: '15 minutes',
					fee: 'Free',
					staff: ['bacolod', 'martija'],
					papers: [
						{
							id: 'request',
							name: 'Approved purchase request',
							note: 'Signed by your department head, the supply officer and the Mayor',
							from: 'own'
						},
						{ id: 'ppmp', name: 'Updated PPMP', note: 'Only if it is needed', from: 'own' }
					],
					after: [
						{
							at: OFFICE,
							text: 'The staff check the item in the budget and certify that there are funds.'
						}
					],
					note: 'For offices of the municipality.'
				},
				{
					id: 'obligation',
					label: 'Obligation slip and voucher',
					title: 'Obligation slip and voucher',
					time: '20 minutes',
					fee: 'Free',
					staff: ['bacolod', 'martija'],
					papers: [
						{ id: 'slip', name: 'Approved obligation slip', from: 'own' },
						{ id: 'order', name: 'Purchase request and purchase order', from: 'own' },
						{ id: 'canvass', name: 'Canvass and abstract', from: 'own' },
						{ id: 'inspection', name: 'Inspection report', from: 'own' },
						{ id: 'ppmp', name: 'PPMP and other attachments', from: 'own' }
					],
					after: [
						{
							at: OFFICE,
							text: 'The staff check the papers and send them to the Accounting Office.'
						}
					],
					note: 'For offices of the municipality.'
				}
			]
		}
	],
	places: {
		barangay: 'From your barangay',
		own: 'From your office',
		office: 'Get it from the Budget Office'
	},
	staff: [
		{ id: 'martija', name: 'Charito Martija', title: 'Budget Office' },
		{ id: 'bacolod', name: 'Geraldine A. Bacolod', title: 'Budget Office' },
		{ id: 'pilola', name: 'Ermel Milo A. Pilola', title: 'Budget Office' }
	],
	// The office has not given portraits yet
	photo: () => null
};
