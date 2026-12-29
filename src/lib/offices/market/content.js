// Papers, times and duties come from the office's own charter, duties list and organizational chart
import form from './forms/stall-verification-form.png?url';

const OFFICE = 'Municipal Market Office';
// This office has not given portraits
export const photo = () => null;

const needs = [
	{
		id: 'stall',
		programs: [
			{
				id: 'verify',
				title: 'Stall or space verification',
				time: '31 minutes',
				fee: 'Free',
				staff: ['bengero', 'mercado', 'pica'],
				form: { url: form, name: 'the verification form' },
				papers: [
					{
						id: 'number',
						name: 'Your stall number, section and serial number',
						note: 'If you have them',
						from: 'home'
					},
					{
						id: 'permit',
						name: 'Latest business permit',
						note: 'The original, if you have one',
						from: 'home'
					},
					{ id: 'lease', name: 'Lease contract', note: 'Existing or new, if any', from: 'home' },
					{
						id: 'bill',
						name: 'Receipt of your last electric or water bill',
						note: 'If your stall has its own meter or account',
						from: 'home'
					},
					{
						id: 'other',
						name: 'Other supporting papers',
						note: 'Such as a meat inspection certificate or sanitary permit, if they apply to you',
						from: 'home'
					},
					{ id: 'dti', name: 'DTI registration', note: 'If you have one', from: 'dti' },
					{
						id: 'rent',
						name: 'Receipt of your last monthly rental',
						from: 'treasurer'
					}
				],
				after: [
					{
						at: OFFICE,
						text: 'Ask for the verification. The staff check your papers and records.'
					},
					{ at: OFFICE, text: 'Let the inspector see your stall if an inspection is needed.' },
					{ at: OFFICE, text: 'Receive your signed verification form.' },
					{ at: 'Business Permit Office', text: 'Bring it with your business permit papers.' }
				],
				note: 'It can take longer when a paper is missing or the records do not match.'
			}
		]
	}
];

export const market = {
	key: 'market',
	source: 'Municipal Market Office, Municipality of Tanauan, Leyte',
	needs,
	photo,
	places: {
		home: 'Bring from home',
		dti: 'DTI',
		treasurer: "Treasurer's Office"
	},
	staff: [
		{ id: 'bengero', name: 'Louwhe Jane R. Bengero', title: 'Administrative clerk' },
		{ id: 'mercado', name: 'Manuel Mercado', title: 'In charge of market operation' },
		{ id: 'pica', name: 'Felmer Pica', title: 'In charge of market operation' }
	]
};
export const crew = [
	{ name: 'Market collectors', people: [['Lorna Tangpuz'], ['Ericson Aguipo'], ['Stephen Lopez']] },
	{
		name: 'Sweepers',
		wide: true,
		people: [
			['Rhojelito Mendiola'],
			['Joseph Mendiola'],
			['Lolito Cuna'],
			['Ponciano Lugasan'],
			['Virginia A. Montilla'],
			['Neil Salarda'],
			['Junel Guiron'],
			['Carmelo Villero'],
			['Bonifacio Lopez']
		]
	}
];
