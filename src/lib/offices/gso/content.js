// From the office's own list of services and its staff chart
const files = import.meta.glob('./photos/*', { eager: true, query: '?url', import: 'default' });
// The other portraits the office sent look computer-made, so those staff are listed by name
const photo = (name) =>
	files[`./photos/${name}.webp`]
		? { avif: files[`./photos/${name}.avif`], webp: files[`./photos/${name}.webp`] }
		: null;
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
