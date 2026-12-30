import { portraits } from '$lib/offices/portraits.js';

// Papers, steps and times come from the office's own Citizen's Charter and organizational chart
const OFFICE = 'Municipal Slaughterhouse';
const TREASURER = "Treasurer's Office";
const files = import.meta.glob('./photos/*', { eager: true, query: '?url', import: 'default' });
export const photo = portraits(files);

const needs = [
	{
		id: 'slaughter',
		programs: [
			{
				id: 'animal',
				title: 'Slaughter of hogs or cattle',
				time: 'About 3 hours 40 minutes',
				fee: 'Based on the assessment',
				staff: ['tiu', 'morot', 'tolibas'],
				who: {
					question: 'What animal is it?',
					options: [
						['hog', 'Hog'],
						['cattle', 'Cattle']
					]
				},
				papers: [
					{
						id: 'permit',
						name: 'Business permit',
						note: 'Only for meat vendors',
						from: 'home'
					},
					{
						id: 'proof',
						name: 'Barangay certification',
						note: 'Proves that you own the animal',
						from: 'barangay'
					},
					{ id: 'health', name: 'Animal health certificate', from: 'agriculture' },
					{ id: 'owner', name: 'Certificate of ownership', from: 'treasurer' },
					{
						id: 'transfer',
						name: 'Certificate of transfer for large animals',
						from: 'treasurer',
						who: ['cattle']
					}
				],
				after: [
					{ at: OFFICE, text: 'Ask for the service. The meat inspector prepares your assessment.' },
					{ at: OFFICE, text: 'Bring the animal to the holding pen and show your papers.' },
					{ at: TREASURER, text: 'Pay the amount on the assessment and keep the receipt.' },
					{
						at: OFFICE,
						text: 'Show the receipt. Receive your meat and its inspection certificate.'
					}
				]
			}
		]
	}
];

export const slaughter = {
	key: 'slaughter',
	source: 'Municipal Abattoir Office, Municipality of Tanauan, Leyte',
	needs,
	photo,
	places: {
		home: 'Bring from home',
		barangay: 'Your barangay hall',
		agriculture: 'Municipal Agriculture Office',
		treasurer: TREASURER
	},
	staff: [
		{ id: 'tiu', name: 'Ralph Reo R. Tiu', title: 'Meat inspector' },
		{ id: 'morot', name: 'Pacifico M. Morot', title: 'Meat inspector' },
		{ id: 'tolibas', name: 'Albert C. Tolibas', title: 'Meat inspector' },
		{ id: 'catudio', name: 'Hendrix P. Catudio', title: 'Administrative aide' },
		{ id: 'nolasco', name: 'Gilbert M. Nolasco', title: 'Administrative aide' }
	]
};
