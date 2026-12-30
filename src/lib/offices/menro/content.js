// Papers, times and fees come from the office's Citizen's Charter and its checklists.
// The truck days come from its schedule of garbage collection.
const files = import.meta.glob('./photos/*', { eager: true, query: '?url', import: 'default' });
export const photo = (name) => ({
	avif: files[`./photos/${name}.avif`],
	webp: files[`./photos/${name}.webp`]
});

const MENRO = 'MENRO';
const MAYOR = "Mayor's Office";
const TREASURER = "Treasurer's Office";

/** From Monday. Each stop is a barangay and, when the schedule names one, the part of it. */
export const week = [
	{
		day: 'Monday',
		stops: [
			['Baras'],
			['Cabalagnan'],
			['Maribi', 'Housing'],
			['Kiling', 'Highway'],
			['Salvador', 'Highway'],
			['San Roque', 'Burgos St.'],
			['San Roque', 'Barangay hall'],
			['Catigbian'],
			['Binong-toan'],
			['Hilagpad'],
			['Maghulod'],
			['Bantagan'],
			['Guingauan', 'Sulod']
		]
	},
	{
		day: 'Tuesday',
		stops: [
			['Sto. Niño', 'Bachelor'],
			['Sto. Niño', 'Pawa'],
			['Sto. Niño', 'Kalinginan'],
			['Sto. Niño', 'Highway'],
			['Magay', 'Sulod'],
			['San Roque', 'Highway'],
			['San Roque', 'Zone 2'],
			['San Roque', 'Zone 4'],
			['Bislig', 'Sulod'],
			['Sta. Cruz'],
			['Limbuhan Daku'],
			['Canramos', 'Don Guillermo St.']
		]
	},
	{
		day: 'Wednesday',
		stops: [
			['Licod'],
			['Cabuynan', 'Highway'],
			['Bislig', 'Highway'],
			['Magay', 'Highway'],
			['Buntay'],
			['Canramos', 'E. Ramos'],
			['Sta. Elena'],
			['San Isidro'],
			['Malaguicay', 'Sulod']
		]
	},
	{
		day: 'Thursday',
		stops: [
			['Amanluran'],
			['Linao'],
			['Arado'],
			['Catmon'],
			['Cogon'],
			['Cogon', 'Boundary to Calsadahay Highway'],
			['San Miguel', 'Highway'],
			['Calogcog', 'Highway'],
			['Mohon', 'Highway'],
			['Solano', 'Highway'],
			['Lapay'],
			['Tugop'],
			['Pasil'],
			['Binolo'],
			['Talolora'],
			['Picas'],
			['Canbalisara'],
			['Ada'],
			['Cabunga-an'],
			['Limbuhan Guti'],
			['San Victor', 'Sulod']
		]
	},
	{
		day: 'Friday',
		stops: [
			['Canramos'],
			['Canramos', 'Imperio St.'],
			['Canramos', 'Buri'],
			['Canramos', 'Sta. Isabel'],
			['San Miguel', 'Sulod'],
			['Pago', 'Highway'],
			['Maribi', 'Highway'],
			['Malaguicay'],
			['Camire'],
			['Atipolo', 'Naliwatan'],
			['Mohon', 'Sulod']
		]
	},
	{
		day: 'Saturday',
		stops: [
			['Sacme'],
			['Sacme', 'Mont Eagle'],
			['Bangon', 'Highway'],
			['Calsadahay', 'Highway'],
			['San Victor', 'Highway'],
			['Cabuynan', 'Sulod'],
			['Pago', 'GK']
		]
	},
	{
		day: 'Sunday',
		stops: [
			['Pago', 'SOS'],
			['Cahumayhumayan', 'Highway'],
			['Guingauan', 'Highway'],
			['Guindag-an'],
			['Cabarasan Guti'],
			['Balud'],
			['Sta. Elena', 'Sulod']
		]
	}
];
export const barangays = [...new Set(week.flatMap((d) => d.stops.map(([name]) => name)))].sort(
	(a, b) => a.localeCompare(b)
);

export const bins = [
	{
		id: 'bio',
		name: 'Biodegradable',
		local: 'Nabubulok',
		items: ['Fruit and vegetable peels', 'Fish guts and bones', 'Dry leaves', 'Leftover food']
	},
	{
		id: 'recycle',
		name: 'Recyclable',
		local: 'Nareresiklo',
		items: ['Paper', 'Cardboard', 'Bottles', 'Tin cans', 'Plastic bottles']
	},
	{
		id: 'residual',
		name: 'Residual',
		local: 'Di-nareresiklo',
		items: ['Sanitary napkins', 'Disposable diapers', 'Sachets', 'Candy wrappers', 'Tissue']
	},
	{
		id: 'special',
		name: 'Special',
		local: 'Special waste',
		items: ['Paint', 'Spray cans', 'Thinner', 'Batteries', 'Broken TV or radio']
	}
];

const request = [
	{ at: MAYOR, text: 'File your request.' },
	{ at: MENRO, text: 'Check that your request reached the office, then talk to the staff.' }
];

const needs = [
	{
		id: 'menro',
		programs: [
			{
				id: 'pickup',
				label: 'Extra garbage pick-up',
				title: 'Ask for a garbage pick-up',
				time: '1 to 2 days',
				fee: 'Free',
				staff: ['gil'],
				papers: [
					{
						id: 'letter',
						name: 'Request letter or barangay resolution',
						note: 'A letter from a person, a resolution from a barangay',
						from: 'home'
					}
				],
				after: [...request, { at: MENRO, text: 'The office sends a collection team.' }],
				note: 'For homes, businesses and barangays outside the regular collection.'
			},
			{
				id: 'tree',
				label: 'Cut a tree',
				title: 'Certification to cut a tree',
				time: '10 minutes',
				fee: '₱80 for each tree',
				staff: ['badion'],
				papers: [
					{ id: 'picture', name: 'Picture of the tree', from: 'home' },
					{ id: 'planted', name: 'Picture of a newly planted tree', from: 'home' },
					{
						id: 'intent',
						name: 'Letter of intent',
						note: 'Addressed to the CENR Officer',
						from: 'home'
					},
					{
						id: 'declaration',
						name: 'Tax declaration or land title',
						note: 'Photocopy. If you are not the landowner, add a photocopy of the affidavit of heirship',
						from: 'home'
					},
					{
						id: 'barangay',
						name: 'Barangay certification of no objection',
						note: '2 original copies',
						from: 'barangay'
					},
					{ id: 'receipt', name: 'Receipt for the fee', from: 'treasurer' }
				],
				after: [
					{ at: TREASURER, text: 'Pay the fee and keep the receipt.' },
					{ at: MENRO, text: 'Submit your papers and receive the certification.' }
				],
				note: "If you have no tax declaration, ask the Assessor's Office."
			},
			{
				id: 'business',
				label: 'For a business permit',
				title: 'Certification for a business permit',
				time: '10 minutes',
				fee: '₱80',
				staff: ['badion'],
				papers: [
					{ id: 'cnc', name: 'CNC or ACC', note: 'From the DENR', from: 'denr' },
					{ id: 'resolution', name: 'Barangay resolution', from: 'barangay' },
					{ id: 'receipt', name: 'Receipt for the fee', from: 'treasurer' }
				],
				after: [
					{ at: TREASURER, text: 'Pay the fee and keep the receipt.' },
					{ at: MENRO, text: 'Submit your papers and receive the certification.' }
				]
			},
			{
				id: 'complaint',
				label: 'Report pollution',
				title: 'Report pollution or toxic waste',
				time: '1 to 2 days to act',
				fee: 'Free',
				staff: ['cinco'],
				papers: [{ id: 'complaint', name: 'Written complaint or request', from: 'home' }],
				after: [
					{ at: MAYOR, text: 'File your complaint.' },
					{
						at: MENRO,
						text: 'Check that it reached the office. The staff set a date to inspect the place.'
					},
					{
						at: MENRO,
						text: 'If there is a violation, the office can order it to stop after notice and a hearing.'
					}
				],
				note: 'For chemicals, hazardous waste, dirty air or water, and poor sanitation.'
			},
			{
				id: 'cleanup',
				label: 'Coastal clean-up',
				title: 'Ask for a coastal clean-up',
				time: '1 to 2 days',
				fee: 'Free',
				staff: ['gil'],
				papers: [{ id: 'letter', name: 'Request letter', from: 'home' }],
				after: [
					...request,
					{
						at: MENRO,
						text: 'The staff inspect the area and set it up with the barangay and volunteers.'
					}
				]
			}
		]
	}
];

/** What the shared checklist needs to know about this office */
export const menro = {
	key: 'menro',
	source: 'From the environment office (MENRO) of Tanauan, Leyte',
	needs,
	places: {
		home: 'Bring from home',
		barangay: 'Your barangay hall',
		denr: 'DENR',
		treasurer: TREASURER
	},
	staff: [
		{ id: 'cinco', name: 'Mark Leo T. Cinco', title: 'MENRO Designate' },
		{ id: 'badion', name: 'Catherine B. Badion', title: 'Clerical Aide, Natural Resources' },
		{ id: 'gil', name: 'Glen M. Gil', title: 'Agriculturist II, Solid Waste Management' }
	],
	photo
};

export const crew = [
	{
		name: 'Drivers and operators',
		people: [
			['Glicerio Roa, Jr.', '', 'roa-glicerio'],
			['Bernardo Gerilla', '', 'gerilla'],
			['Bernie Songalia', '', 'songalia-bernie'],
			['Semion Roa', '', 'roa-semion'],
			['Paulo Songalia', '', 'songalia-paulo'],
			['Renee Primer', 'Driver and mechanic', 'primer'],
			['Efren Zabala', 'Heavy equipment operator'],
			['Arjohn Mark A. Perez', 'Heavy equipment operator', 'perez-arjohn']
		]
	},
	{
		name: 'Collectors',
		wide: true,
		people: [
			['Carlito Olimberio, Jr.', '', 'olimberio'],
			['Mark Abalos', '', 'abalos'],
			['Emanuel Cinco', '', 'cinco-emanuel'],
			['Florentino Tabalno', '', 'tabalno'],
			['Lolito Lumanta', '', 'lumanta'],
			['Reymark Cinco', '', 'cinco-reymark'],
			['Jodel Basco', '', 'basco'],
			['Rico Flores', '', 'flores'],
			['Ephraim Moreto', '', 'moreto'],
			['Rudy Catindoy', '', 'catindoy'],
			['Alejandro Maca', '', 'maca'],
			['Ariel Obalan'],
			['Peter Corales', '', 'corales'],
			['Antonio De Paz', '', 'de-paz'],
			['Joevinaldo Tuscano', '', 'tuscano'],
			['Jeffrey Salazar', '', 'salazar'],
			['Arnel Abas', '', 'abas']
		]
	},
	{
		name: 'Sorters and staff',
		people: [
			['Aldwin B. Varona', 'Sorter', 'varona'],
			['Lester S. Renomeron', 'Sorter', 'renomeron'],
			['Joesua G. Bandalan', 'Sorter', 'bandalan'],
			['Jhon Rey C. Cinco', 'Sorter', 'cinco-jhon-rey'],
			['Jasper N. Garrate', 'Sorter', 'garrate'],
			['Harvey S. Perez', 'Sorter', 'perez-harvey'],
			['Juanito Caonte', 'Utility', 'caonte'],
			['Christine M. Enetorio', 'Staff', 'enetorio'],
			['Lalaine B. Monte', 'Staff', 'monte'],
			['Ace C. Miralles', 'Staff', 'miralles'],
			['Marlon Madrigal', 'Staff', 'madrigal'],
			['Arlene Berdan', 'Staff', 'berdan']
		]
	}
];
