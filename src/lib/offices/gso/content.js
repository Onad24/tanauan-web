import { portraits } from '$lib/offices/portraits.js';

// From the office's own list of services and its staff chart
const files = import.meta.glob('./photos/*', { eager: true, query: '?url', import: 'default' });
// Portraits are the ones the office sent, matched by file name
export const photo = portraits(files);
const GSO = 'General Services Office';
const slip = {
	url: '/forms/gso/Borrower_and_Return_Slips.pdf',
	name: 'the borrower and return slip'
};
const letter = (what) => ({
	id: 'letter',
	name: 'Request letter',
	note: `Write ${what}. You can make one at the top of this page`,
	from: 'home'
});
export const staff = [
	['ramos-eugenio', 'Eugenio C. Ramos, Jr.', 'GSO Head and Operation Manager'],
	['soyosa-honeyline', 'Honeyline B. Soyosa', 'Clerical and Utility Worker'],
	['naraja-pamela', 'Pamela Naraja', 'Book Binder'],
	['glory-roger', 'Roger Glory', 'Logistics'],
	['candila-ahrjean', 'Ahrjean A. Candila', 'Clerical Aide'],
	['duma-pedro', 'Pedro C. Duma', 'Clerical Aide'],
	['avila-aiza', 'Aiza Avila', 'Clerical Aide'],
	['banares-remilyn', 'Remilyn Bañares', 'Clerical Aide'],
	['gobenciong-ginna', 'Ginna Gobenciong', 'Clerical Aide'],
	['lumbre-asuncion', 'Asuncion Lumbre', 'Clerical Aide'],
	['tizon-loreto', 'Loreto Tizon', 'Clerical Aide']
].map(([id, name, title]) => ({ id, name, title }));
// Field workers as listed on the office's chart, grouped by job
export const crew = [
	{ name: 'Office staff', people: staff.slice(1).map((s) => [s.name, s.title, s.id]) },
	{
		name: 'Drivers, trades and support',
		people: [
			['Dennis Daya-on', 'Driver', 'daya-on-dennis'],
			['Mel Ivan Parungao', 'Driver', 'parungao-mel-ivan'],
			['Rechard Redoña', 'Driver', 'redona-rechard'],
			['Rolando Songalia', 'Electrician', 'songalia-rolando'],
			['Paul Redoña', 'Assistant Electrician', 'redona-paul'],
			['Jayric Alicando', 'Assistant Electrician', 'alicando-jayric'],
			['Reggie Boy Naraja', 'Assistant Electrician', 'naraja-reggie-boy'],
			['Mannix Soyosa', 'Assistant Electrician', 'soyosa-mannix'],
			['Ranel Repasa', 'Carpenter', 'repasa-ranel'],
			['Anthony Hubahib', 'Welder', 'hubahib-anthony'],
			['Jerry Garcia', 'Gardener', 'garcia-jerry'],
			['Adamson Odullada', 'Park Attendant', 'odullada-adamson'],
			['Janeth Elona', 'Clerical Aide', 'elona-janeth'],
			['Meljohn Parungao', 'Clerical Aide', 'parungao-meljohn']
		]
	},
	{
		name: 'Utility workers',
		people: [
			['Rosie C. Arcena', '', 'arcena-rosie'],
			['Daryl Badrina', '', 'badrina-daryl'],
			['Rayle M. Cadion', '', 'cadion-rayle'],
			['Geraldine Dandan', '', 'dandan-geraldine'],
			['Christal Echaque', '', 'echaque-christal'],
			['Lordeliza A. Gausin', '', 'gausin-lordeliza'],
			['Jesusito Marchadesch', '', 'marchadesch-jesusito'],
			['May D. Mariano', '', 'mariano-may'],
			['Eleuterio P. Dulay', '', 'dulay-eleuterio'],
			['Raymond Abaño', '', 'abano-raymond'],
			['Allan Abarientos', '', 'abarientos-allan'],
			['Junjie Alicer', '', 'alicer-junjie'],
			['Dominic Badeo', '', 'badeo-dominic'],
			['Rommel Badeo', '', 'badeo-rommel'],
			['Jeffrey Bete', '', 'bete-jeffrey'],
			['Marjoy Catudio', '', 'catudio-marjoy'],
			['Joey Corales', '', 'corales-joey'],
			['Rogelio Cumpio', '', 'cumpio-rogelio'],
			['Zosima Cumpio', '', 'cumpio-zosima'],
			['Dennis Dalagan', '', 'dalagan-dennis'],
			['Melody Daya-on', '', 'daya-on-melody'],
			['Siony De Veyra', '', 'de-veyra-siony'],
			['Larry Durana', '', 'durana-larry'],
			['Joel Hababag', '', 'hababag-joel'],
			['Alex Mercado', '', 'mercado-alex'],
			['Alfonso Nerja', '', 'nerja-alfonso'],
			['Carlos Miguel Olimberio', '', 'olimberio-carlos-miguel'],
			['Felix Palo', '', 'palo-felix'],
			['Rosell Raz', '', 'raz-rosell'],
			['Roque Rebano', '', 'rebano-roque'],
			['Aljhon Royeras', '', 'royeras-aljhon'],
			['Sales Santos', '', 'santos-sales'],
			['Ryan Soledad', '', 'soledad-ryan'],
			['Byron Tolibas', '', 'tolibas-byron'],
			['Concordio Villamor', '', 'villamor-concordio']
		]
	}
];
export const gso = {
	key: 'gso',
	source: 'From the General Services Office of Tanauan, Leyte',
	needs: [
		{
			id: 'ask',
			programs: [
				{
					id: 'borrow',
					label: 'Borrow equipment',
					title: 'Borrow tents, tables, chairs or a sound system',
					time: '15 to 25 minutes',
					fee: 'Free for public use',
					staff: ['soyosa-honeyline'],
					form: slip,
					papers: [
						letter('the equipment, date, time and place'),
						{ id: 'id', name: 'Valid government ID', from: 'home' },
						{
							id: 'slip',
							name: "Borrower's slip",
							note: 'Fill it up once they say the items are free',
							from: 'gso'
						}
					],
					after: [
						{
							at: GSO,
							text: 'Bring your approved letter. The staff check what is free on your date.'
						},
						{ at: GSO, text: "Fill up the borrower's slip and get the equipment." },
						{ at: GSO, text: 'Bring everything back and fill up the return slip.' }
					],
					note: 'If a sound system, table or chair is lost or damaged, you replace it or pay for it.'
				},
				{
					id: 'venue',
					label: 'Reserve a venue',
					title: 'Reserve a venue',
					time: '1 to 2 working days',
					fee: 'Free for public use. Private events may pay',
					staff: ['soyosa-honeyline'],
					papers: [
						letter('the activity, date, time, venue and how many will come'),
						{
							id: 'approval',
							name: "The Mayor's approval",
							note: 'Bring a copy of the letter there yourself',
							from: 'mayor'
						},
						{
							id: 'receipt',
							name: 'Receipt for the venue fee',
							note: 'Only for private or commercial events',
							from: 'treasurer'
						}
					],
					after: [
						{ at: GSO, text: 'Show the approved letter. The staff put your event on the schedule.' }
					],
					note: 'You can reserve the Tanauan Amphitheater, the Municipal and Presidencia lobbies, and the Tanauan Civic Center.'
				}
			]
		}
	],
	places: {
		home: 'Bring from home',
		gso: GSO,
		mayor: "Mayor's Office",
		treasurer: "Treasurer's Office"
	},
	staff,
	photo
};
