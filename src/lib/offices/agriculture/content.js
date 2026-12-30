// From the office's "Services Offered", its forms and its organizational structure
const MAO = 'Agriculture Office';
const MAYOR = "Mayor's Office";
const form = (file, name) => ({ url: `/forms/agriculture/${file}.pdf`, name });
const rsbsa = { id: 'rsbsa', name: 'RSBSA number', note: 'From your registration', from: 'home' };
const id = { id: 'id', name: 'Valid ID', from: 'home' };
const letter = (to) => ({
	id: 'letter',
	name: 'Request letter',
	note: `Addressed to ${to}`,
	from: 'home'
});
const land = {
	id: 'land',
	name: 'Proof of land or farming agreement',
	note: 'Title, tax declaration, CLOA, lease, tenancy or other proof',
	from: 'home'
};
const sheet = (name) => ({
	id: 'form',
	name,
	note: 'Print it from this page, or get one there',
	from: 'mao'
});
const give = (text) => [{ at: MAO, text }];
const service = (key, label, title, papers, after, more = {}) => ({
	id: key,
	label,
	title,
	fee: 'Free',
	papers,
	after,
	...more
});

export const needs = [
	{
		id: 'crops',
		name: 'Rice, corn and vegetables',
		programs: [
			service(
				'farmer',
				'Register as a farmer',
				'Register as a farmer (RSBSA)',
				[id, land, sheet('RSBSA form')],
				give('Submit your papers. You get a reference number, which the other programs ask for.'),
				{ time: 'About 10 minutes', form: form('RSBSA_Enrollment_Form', 'the RSBSA form') }
			),
			service(
				'rice',
				'Rice seeds',
				'Rice seeds',
				[rsbsa, id],
				give('The staff check your name on the master list, then release the seeds.'),
				{ time: 'About 8 minutes', note: 'Some programs ask for more papers.' }
			),
			service(
				'vegetable',
				'Vegetable seeds',
				'Vegetable seeds',
				[rsbsa, id],
				give('The staff check your name on the master list, then release the seeds.'),
				{ time: 'About 8 minutes', note: 'Households can ask too.' }
			),
			service(
				'machine',
				'Farm machines',
				'Borrow a tractor or farm machine',
				[letter('the Mayor'), rsbsa, id],
				[
					{ at: MAYOR, text: 'Submit your letter for approval.' },
					{ at: MAO, text: 'Get your schedule from the Municipal Agriculturist.' },
					{ at: 'Motor pool', text: 'Return the machine after use. The staff inspect it.' }
				],
				{ form: form('Hangyu_ha_Paggamit_hin_Tractor', 'the tractor request form') }
			),
			service(
				'insurance',
				'Crop insurance',
				'Crop insurance (PCIC)',
				[
					{ id: 'stub', name: 'RSBSA stub or document', note: 'Photocopy', from: 'home' },
					{ ...id, note: 'Photocopy' },
					{ id: 'form', name: 'Insurance application form', note: '2 copies', from: 'mao' }
				],
				give('Submit your papers. The office sends them to PCIC.'),
				{ form: form('PCIC_Application_Rice_Corn_Insurance', 'the insurance form') }
			),
			service(
				'claim',
				'Insurance claim',
				'Claim for damaged crops',
				[
					{
						id: 'form',
						name: 'Claim of indemnity form',
						note: 'The original and 2 photocopies',
						from: 'mao'
					}
				],
				give('Submit the form and copies for processing.'),
				{
					form: form('PCIC_Claim_for_Indemnity_Damage', 'the claim form'),
					note: 'For farmers with PCIC insurance.'
				}
			)
		]
	},
	{
		id: 'animals',
		name: 'Farm animals and pets',
		programs: [
			service(
				'medicine',
				'Medicine or vaccine',
				'Animal medicine or vaccine',
				[rsbsa],
				give('Tell the staff what your animal needs. They give it if there is stock.'),
				{ time: 'About 5 minutes' }
			),
			service(
				'livestock',
				'Livestock to raise',
				'Livestock to raise',
				[letter('the Mayor'), rsbsa, id],
				[
					{ at: MAYOR, text: 'Submit your letter for approval.' },
					{
						at: MAO,
						text: 'The staff visit your place, then you sign the contract and receive the animals.'
					}
				]
			)
		]
	},
	{
		id: 'sea',
		name: 'Fishing and fishponds',
		programs: [
			service(
				'fisher',
				'Register as a fisher',
				'Register as a fisher',
				[
					id,
					{
						id: 'proof',
						name: 'Proof that you fish for a living',
						note: 'Or a barangay certification',
						from: 'home'
					},
					{ id: 'form', name: 'Fisher registration form', from: 'mao' }
				],
				give('Submit the form to the fisheries staff and get your reference number.'),
				{ time: 'About 15 minutes' }
			),
			service(
				'boat',
				'Register a boat',
				'Register a boat of 3 tons and below',
				[
					letter('the Agriculture Office'),
					{ id: 'picture', name: 'Clear picture of the boat', from: 'home' },
					{ ...id, note: "The owner's" },
					{
						id: 'owner',
						name: 'Proof that you own the boat',
						note: 'Deed of sale, receipt for materials or affidavit',
						from: 'home'
					}
				],
				[
					{ at: MAO, text: 'Submit your letter to the fisheries staff.' },
					{ at: 'Your boat', text: 'They measure it, which takes about half a day.' },
					{ at: MAO, text: 'Complete the forms and get your registration.' }
				]
			),
			service(
				'fingerlings',
				'Fingerlings',
				'Fingerlings for your fishpond',
				[{ ...rsbsa, name: 'RSBSA or fisher registration number' }, id, sheet('Request form')],
				[
					{ at: 'Your fishpond', text: 'The staff inspect it, in about a day.' },
					{ at: 'BFAR', text: 'BFAR approves the request, in about 3 weeks.' },
					{ at: MAO, text: 'Attend a short briefing and receive the fingerlings.' }
				],
				{ form: form('BFAR_Request_for_Grow_Out_Form', 'the fingerlings request form') }
			),
			service(
				'patrol',
				'Illegal fishing',
				'Bantay Dagat, the sea patrol',
				[],
				[
					{ text: 'The team patrols the waters of Tanauan and watches fishing activities.' },
					{ text: 'It helps enforce the fishing laws and stop illegal fishing.' },
					{ at: MAO, text: 'Visit the office to report a problem at sea.' }
				]
			)
		]
	},
	{
		id: 'coconut',
		name: 'Coconut trees',
		programs: [
			service(
				'cut',
				'Cut a coconut tree',
				'Permit to cut a coconut tree',
				[
					{
						id: 'title',
						name: 'Land title or tax declaration',
						note: 'Photocopy of the latest',
						from: 'home'
					},
					{ ...id, note: "The landowner's" },
					{ id: 'chainsaw', name: 'Chainsaw registration', note: 'Photocopy', from: 'home' },
					{
						id: 'authority',
						name: 'Authorization letter or SPA',
						note: 'If you are not the owner. A child of the owner brings a birth certificate',
						from: 'home'
					},
					{ id: 'barangay', name: 'Barangay certification', from: 'barangay' },
					{ id: 'form', name: 'Permit application form', from: 'mao' }
				],
				[
					{ at: MAO, text: 'Submit your papers at the coconut desk (PCA).' },
					{ at: 'Your land', text: 'A coconut officer inspects the trees and writes a report.' },
					{ at: 'PCA', text: 'The Philippine Coconut Authority releases the permit.' }
				],
				{
					form: form('Permit_to_Cut_Requirements', 'the full checklist'),
					note: 'Public works projects also need a program of works and a notice to proceed.'
				}
			),
			service(
				'coconut-farmer',
				'Register as a coconut farmer',
				'Register as a coconut farmer',
				[id, land, { id: 'form', name: 'PCA registration form', from: 'mao' }],
				give('Submit your papers at the coconut desk. The staff record you in the national list.'),
				{ time: 'About 10 minutes' }
			)
		]
	},
	{
		id: 'group',
		name: 'Farmer and fisher groups',
		programs: [
			service(
				'association',
				'Register a group',
				'Help registering an association',
				[
					{ id: 'letter', name: 'Request letter', from: 'home' },
					{ id: 'name', name: 'Proposed name and details of the group', from: 'home' },
					{ id: 'members', name: 'List of officers and members', from: 'home' },
					{ id: 'bylaws', name: 'Constitution or by-laws', from: 'home' },
					{ id: 'cedula', name: 'Cedula', from: 'treasurer' }
				],
				[
					{
						at: MAO,
						text: 'Submit your letter. The staff meet your group and help with the papers.'
					},
					{
						at: 'DOLE, SEC or CDA',
						text: 'Submit the finished papers there, with help from the office.'
					}
				],
				{ time: 'About 1 day' }
			),
			service(
				'livelihood',
				'Livelihood help',
				'Livelihood help',
				[
					letter('the Mayor'),
					{ id: 'ids', name: 'Valid IDs of the members or officers', from: 'home' },
					{ id: 'finance', name: 'Financial statement of the group', from: 'home' },
					{ id: 'business', name: 'Business permit', note: 'Only if it applies', from: 'home' },
					{ id: 'cedula', name: 'Cedula', from: 'treasurer' }
				],
				[
					{ at: MAYOR, text: 'Submit your request.' },
					{ at: MAO, text: 'If it is approved, the staff check the members and release the help.' }
				],
				{ time: 'About 2 days' }
			)
		]
	}
];
export const agriculture = {
	key: 'agriculture',
	source: 'From the Municipal Agriculture Office of Tanauan, Leyte',
	needs,
	places: {
		home: 'Bring from home',
		barangay: 'Your barangay hall',
		treasurer: "Treasurer's Office",
		mao: 'Get it from the Agriculture Office'
	},
	staff: [{ id: 'miranda', name: 'Susana O. Miranda', title: 'Municipal Agriculturist' }],
	// Listed by name until the office gives portraits
	photo: () => null
};
export const crew = [
	{
		name: 'Sections',
		people: [
			['Jimmy Lou Tebrero', 'Agricultural Technologist II, livestock'],
			['Claridyl T. Abas', 'Agricultural Technologist, crops'],
			['Mariel C. Cornejo', 'Agricultural Technologist, rice and high-value crops'],
			['Roselyn M. Casilan', 'Agricultural Technologist, fisheries'],
			['Glen C. Gil', 'Agricultural Technologist II'],
			['Mary Cris G. Ripalda', 'Corn and cassava'],
			['Hospicio Cesar', 'Coconut (PCA)']
		]
	},
	{
		name: 'Farm support',
		people: [
			['Micheal Salvaña', 'Extension services'],
			['Ma. Theresa Almacin', 'Extension services'],
			['Loueza Mae N. Games', 'Agricultural Extension Worker'],
			['Ma. Teresa Arcena', 'Community Organizer'],
			['Exuperio Cordero', 'Monitoring and evaluation'],
			['Rommel De San Miguel', 'Monitoring and evaluation'],
			['Willy Moralina', 'Crop insurance (PCIC)'],
			['Lenneth Soyosa', 'Crop insurance (PCIC)'],
			['Colin D. Ripalda', 'Geotagging and IT'],
			['Jneen Y. Villamor', 'Seed distribution']
		]
	},
	{
		name: 'Field team',
		people: [
			['Kenn Gene C. Avila', 'Tractor Operator'],
			['Jovito De Paz', 'Tractor Operator'],
			['Sofronio Estabillo'],
			['Anthony Duaban'],
			['Joel Abasola'],
			['Jason Cijas']
		]
	},
	{
		name: 'Fishery law enforcement',
		people: [
			['Alex L. Tabuyan'],
			['Eje Estalane'],
			['Mark C. Dela Cruz'],
			['Randy Alicer'],
			['Romeo Pahayahay'],
			['Romarico Maglinte'],
			['Pelagio Cadion'],
			['Diosdado Lobres'],
			['Roger Nogueras'],
			['Christopher Catan'],
			['Marbel Operio']
		]
	}
];
