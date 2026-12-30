import { portraits } from '$lib/offices/portraits.js';

const files = import.meta.glob('./photos/*', { eager: true, query: '?url', import: 'default' });
export const photo = portraits(files);
// Stages follow the rules of RA 12009 (sections 51 to 66). Names come from the office's staff chart.
export const stages = [
	[
		'The town asks for bids',
		'The invitation is posted on the PhilGEPS website, with what the town needs and the deadline.'
	],
	[
		'Bidders ask questions',
		'A meeting clears up the requirements. It is a must for projects of ₱3 million or more.'
	],
	[
		'Bids come in, sealed',
		'Each bidder submits an offer before the deadline. Nobody sees the prices yet.'
	],
	[
		'All bids are opened',
		'The Bids and Awards Committee opens every bid at the time and place it announced.'
	],
	[
		'The offers are compared',
		'The committee checks the bids against the requirements and compares them.'
	],
	[
		'The best bidder is checked',
		'The committee confirms that the papers and claims of that bidder are true.'
	],
	['The contract is awarded', 'The winner gets a notice of award, then signs the contract.']
];
export const procurement = {
	key: 'procurement',
	staff: [
		{ id: 'coronado', name: 'Fernando P. Coronado Jr.', title: 'Procurement Designate, Clerk I' }
	],
	photo
};
export const crew = [
	{
		name: 'Canvassers',
		people: [
			['Perry P. Pumanes Sr.', 'Clerk I', 'pumanes'],
			['Yolle Marl V. Songalia', '', 'songalia'],
			['Aron B. Dacdac', '', 'dacdac']
		]
	},
	{
		name: 'Office staff',
		people: [
			['Arlene A. Candela', 'Clerical Aide', 'candela'],
			['Valjan O. Palabio', 'Clerical Aide', 'palabio'],
			['Marizel B. Comora', 'Clerical Aide', 'comora'],
			['John Wyne P. Gallaron', 'Clerical Aide', 'gallaron']
		]
	},
	{ name: 'Driver', people: [['Mario E. Creer', '', 'creer']] }
];
