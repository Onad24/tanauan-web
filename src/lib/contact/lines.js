/** Every public hotline of the municipality. Change a number here and the whole page follows. */
const line = (number, network = '') => {
	const digits = number.replace(/\D/g, '');
	// Shown the way people dial it here: 0916 197 7360 or (053) 123 4567
	const local = `0${digits.slice(2)}`;
	return {
		network,
		tel: `+${digits}`,
		text: local.startsWith('09')
			? local.replace(/(\d{4})(\d{3})(\d{4})/, '$1 $2 $3')
			: local.replace(/(\d{3})(\d{3})(\d{4})/, '($1) $2 $3')
	};
};

export const teams = [
	{
		id: 'national',
		name: 'National Emergency Hotline',
		text: 'Free, 24/7. For police, fire, medical and rescue nationwide.',
		numbers: [{ network: '', tel: '911', text: '911' }]
	},
	{
		id: 'rescue',
		name: 'Tanauan Rescue (MDRRMO)',
		text: '24/7 medical emergencies, ambulance transport, and disaster response.',
		reply: 'About 7 minutes',
		numbers: [
			line('+63 916-197-7360', 'Globe'),
			line('+63 912-936-6706', 'Smart'),
			line('+63 931-736-3333', 'Smart')
		]
	},
	{
		id: 'fire',
		name: 'Bureau of Fire Protection',
		text: 'Fire suppression, prevention, rescue operations, and safety inspections.',
		reply: 'About 5 minutes',
		numbers: [
			line('+63 916-197-4504', 'Globe'),
			line('+63 922-344-8887', 'Smart'),
			line('+63 938-839-0259', 'Smart')
		]
	},
	{
		id: 'police',
		name: 'Philippine National Police',
		text: 'Law enforcement, public safety maintenance, and community security.',
		reply: 'Immediate dispatch',
		numbers: [line('+63 917-120-5207', 'Globe'), line('+63 951-633-3878', 'Smart')]
	},
	{
		id: 'health',
		name: 'Rural Health Unit (RHU)',
		text: 'The health unit of Tanauan.',
		numbers: [line('+63 912-057-1447', 'Smart')]
	},
	{
		id: 'hall',
		name: 'Municipal Hall',
		text: 'General inquiries, public administration, and local government services.',
		reply: 'Office hours',
		numbers: [line('+63 53 123 4567'), line('+63 912 345 6789')]
	}
];

/** VHF radio channels, in MHz */
export const radio = [
	['MDRRMO Operations Center', '167.600'],
	['Kabalikat Civicom', '146.860'],
	['RADNET', '144.860'],
	['Tambayan', '144.250']
];

/** What is happening: [id, button, who answers, the first words of the call] */
export const needs = [
	['hurt', 'Someone is hurt or sick', 'rescue', 'We need an ambulance.'],
	['fire', 'Fire', 'fire', 'There is a fire.'],
	['crime', 'Crime or danger', 'police', 'We need the police.'],
	['flood', 'Flood, storm or landslide', 'rescue', 'We need rescue.'],
	['ask', 'A question for the town hall', 'hall', '']
];

export const guide = [
	[
		'Maintain composure',
		'Take deep breaths. Speak slowly and clearly. Relaying structured information calmly reduces overall dispatch time.'
	],
	[
		'Specify location',
		'Lead with the precise street address, barangay, and recognizable nearby landmarks so units navigate directly to you.'
	],
	[
		'Detail the situation',
		'State what happened, the number of individuals affected, any obvious injuries, and active hazards (fire, traffic, etc.).'
	],
	[
		'Stay connected',
		'Do not terminate the call until the responder prompts you. Prepare to receive call-backs from the responding crew.'
	]
];

export const barangays = [
	'Ada',
	'Amanluran',
	'Arado',
	'Atipolo',
	'Balud',
	'Bangon',
	'Bantagan',
	'Baras',
	'Binolo',
	'Binong-toan',
	'Bislig',
	'Buntay',
	'Cabalagnan',
	'Cabarasan Guti',
	'Cabunga-an',
	'Cabuynan',
	'Cahumayhumayan',
	'Calogcog',
	'Calsadahay',
	'Camire',
	'Canbalisara',
	'Canramos',
	'Catigbian',
	'Catmon',
	'Cogon',
	'Guindag-an',
	'Guingauan',
	'Hilagpad',
	'Kiling',
	'Lapay',
	'Licod',
	'Limbuhan Daku',
	'Limbuhan Guti',
	'Linao',
	'Magay',
	'Maghulod',
	'Malaguicay',
	'Maribi',
	'Mohon',
	'Pago',
	'Pasil',
	'Picas',
	'Sacme',
	'Salvador',
	'San Isidro',
	'San Miguel',
	'San Roque',
	'San Victor',
	'Solano',
	'Sta. Cruz',
	'Sta. Elena',
	'Sto. Niño',
	'Talolora',
	'Tugop'
];
