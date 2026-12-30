import { portraits } from '$lib/offices/portraits.js';

const files = import.meta.glob('./photos/*', { eager: true, query: '?url', import: 'default' });
export const photo = portraits(files);
// From the office's own charter and staff chart
const MPCO = 'Property Custodian Office';
const MAYOR = "Mayor's Office";

// The portraits the office sent are marked as computer-made, so staff are listed by name
export const staff = [
	['fiel', 'Grace S. Fiel', 'MPCO Section Head'],
	['magayones', 'Virginia Magayones', 'Administrative Aide III'],
	['soyosa', 'Michelle Soyosa', 'Administrative IV'],
	['francisco', 'Myralin Francisco', 'MPCO Staff'],
	['martinez', 'April Martinez', 'MPCO Staff'],
	['castil', 'Sarah Jane T. Castil', 'MPCO Staff']
].map(([id, name, title]) => ({ id, name, title }));

export const custodian = {
	key: 'mpco',
	source: 'From the Municipal Property Custodian Office of Tanauan, Leyte',
	needs: [
		{
			id: 'property',
			programs: [
				{
					id: 'borrow',
					label: 'Borrow property',
					title: 'Borrow municipal property or equipment',
					time: '3 to 4 working days',
					who: {
						question: 'Who will borrow it?',
						options: [
							['resident', 'A resident or organization'],
							['employee', 'A municipal employee']
						]
					},
					papers: [
						{
							id: 'letter',
							name: 'Request letter',
							note: 'Write it to the Mayor, through the Property Custodian. Give the purpose and date of use',
							from: 'ready'
						},
						{ id: 'id', name: 'Valid ID', who: ['resident'], from: 'ready' },
						{
							id: 'endorsement',
							name: 'Endorsement from the head of your office',
							who: ['employee'],
							from: 'head'
						},
						{ id: 'slip', name: "Borrower's slip", from: 'mpco' }
					],
					after: [
						{ at: MPCO, text: 'Hand in your request. This takes 5 minutes.' },
						{ at: MPCO, text: 'The staff check and review it within 1 day.' },
						{
							at: MAYOR,
							text: 'The Mayor or the Municipal Administrator approves it in 2 to 3 days.'
						},
						{ at: MPCO, text: "Sign the borrower's slip and get the property." },
						{ at: MPCO, text: 'Bring it back. The staff inspect it.' }
					],
					note: 'You are responsible for any damage to what you borrow.'
				},
				{
					id: 'issue',
					label: 'Receive an item',
					title: 'Get a receipt for property issued to you',
					time: '1 working day',
					papers: [
						{ id: 'memo', name: 'Memorandum of assignment', from: 'ready' },
						{
							id: 'order',
							name: 'Approved purchase order or delivery receipt',
							from: 'ready'
						}
					],
					after: [
						{ at: MPCO, text: 'Submit your papers.' },
						{
							at: MPCO,
							text: 'The staff tag the item and issue a Property Acknowledgement Receipt (PAR) or an Inventory Custodian Slip (ICS).'
						},
						{ at: MPCO, text: 'Sign for the item.' }
					],
					note: 'This is for municipal employees who are given government property.'
				},
				{
					id: 'report',
					label: 'Report a loss or damage',
					title: 'Report lost, damaged or unusable property',
					who: {
						question: 'What happened to it?',
						options: [
							['lost', 'It is lost'],
							['damaged', 'It is damaged'],
							['unusable', 'It can no longer be used']
						]
					},
					papers: [
						{ id: 'affidavit', name: 'Affidavit of loss or incident report', from: 'ready' },
						{
							id: 'board',
							name: 'Board resolution for disposal',
							who: ['unusable'],
							from: 'ready'
						},
						{ id: 'inspection', name: 'Inspection report', from: 'mpco' }
					],
					after: [
						{ at: MPCO, text: 'Report it right away, then submit your affidavit.' },
						{ at: MPCO, text: 'The staff investigate and act on your report.' },
						{ text: 'Your report is endorsed and approved.' },
						{ text: 'It is entered in the accounting records and filed.' }
					],
					note: 'This is for officers and employees who signed for the property.'
				},
				{
					id: 'clear',
					label: 'Get cleared',
					title: 'Turn over property and get cleared',
					papers: [
						{ id: 'form', name: 'Clearance form', from: 'ready' },
						{
							id: 'items',
							name: 'All the property you signed for',
							note: 'You turn over every item',
							from: 'ready'
						}
					],
					after: [
						{ at: MPCO, text: 'Ask for the transfer.' },
						{ at: MPCO, text: 'The staff inspect the property and prepare the papers.' },
						{ text: 'Get the signatures.' },
						{ at: MPCO, text: 'The transfer is recorded and you get your copies.' }
					],
					note: 'This is for employees who are transferring, retiring or resigning.'
				}
			]
		}
	],
	places: {
		ready: 'Prepare these first',
		head: 'Head of your office',
		mpco: MPCO
	},
	staff,
	photo
};
