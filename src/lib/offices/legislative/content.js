import { council, vice } from '../council/content.js';

/** How a municipal law is made, from RA 7160, sections 54 to 59 */
export const steps = [
	[
		'Someone proposes it',
		'A council member files a draft of the ordinance. The staff put it on the list for the session.'
	],
	[
		'A committee studies it',
		'The committee checks the draft, hears the people it affects, and reports back.'
	],
	['The council votes', 'The council reads and debates the draft in session, then votes on it.'],
	[
		'The Mayor signs it',
		'The Mayor signs every page, or returns it with reasons. The council can still pass it with a two-thirds vote.'
	],
	[
		'It is posted',
		'The law is posted where people can read it. It usually takes effect 10 days later.'
	],
	['The staff keep it', 'The staff keep the record. Anyone can ask for a certified copy.']
];
export const legislative = {
	...council,
	key: 'legislative',
	needs: [
		{
			id: 'ask',
			programs: [
				vice.needs[0].programs[0],
				...council.needs[0].programs.filter((p) => p.id === 'budget')
			]
		}
	],
	staff: [
		{ id: 'natividad', name: 'Atty. Miamor D. Natividad', title: 'Local Legislative Officer IV' },
		...council.staff
	],
	photo: (id) => (id === 'natividad' ? null : council.photo(id))
};

// From the council's organizational structure, September 2026. Natividad, Seva and Obejas are shown above this list.
export const crew = [
	{
		name: 'Officers',
		people: [
			['Eleuterio T. Lerios', 'SB Secretary'],
			['Dante B. Cumpio', 'Local Legislative Officer I'],
			['Gedson B. Redoña', 'Stenographer I']
		]
	},
	{
		name: 'Local legislative staff',
		people: [
			['Rhodetta A. Tondo', 'Local Legislative Staff II'],
			['Jemmalyn C. Barcala', 'Local Legislative Staff II'],
			['Juan Ermilo T. Rosal', 'Local Legislative Staff II']
		]
	},
	{ name: 'Administrative aides', people: [['Policarpio Vergara'], ['Ryan Pangatungan']] }
];
