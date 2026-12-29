// Everything here comes from the office's own step-by-step guides. The hotline numbers are the
// ones printed on its emergency, transport and evacuation guides.
export const hotlines = ['0916-197-7360', '0931-736-3333'];
export const radio = '167.600 MHz';
export const evacuationCall = '0995-005-8959';

const guide = (file) => ({ url: `/docs/mdrrmo/${file}.pdf`, name: "the office's guide" });

export const roads = [
	{
		id: 'emergency',
		name: 'Emergency',
		guide: guide('emergency-response-and-medical-transport'),
		stops: [
			{
				title: 'You call',
				text: 'Tell them these things clearly:',
				say: [
					'What happened and the exact place',
					'How many people, and what it is like there',
					'Your name and number'
				]
			},
			{
				title: 'Rescuers arrive',
				text: 'They give first aid or basic life support and move people out of danger.'
			},
			{
				title: 'To the hospital',
				text: 'If someone needs more care, they drive to the nearest hospital or health facility and hand over to the medical staff.'
			},
			{
				title: 'The report',
				text: 'The team writes down what happened and what they did, for the official record.'
			}
		]
	},
	{
		id: 'evacuation',
		name: 'Evacuation',
		guide: guide('evacuation-support-services'),
		stops: [
			{
				title: 'You call',
				text: 'Call Arleen B. Cinco of the Social Welfare Office and say:',
				call: evacuationCall,
				say: ['Where you are', 'How many people', 'Any special needs']
			},
			{
				title: 'The office checks',
				text: 'The disaster office confirms the situation and decides what help to send.'
			},
			{
				title: 'Your barangay plans',
				text: 'Barangay officials choose where you are picked up and dropped off, and tell you what to do.'
			},
			{
				title: 'To the center',
				text: 'The team brings you from the pick-up point to the evacuation center.'
			}
		]
	}
];

const OFFICE = 'Disaster office (MDRRMO)';
const TO = 'Addressed to Mayor Ma. Gina E. Merilo, through Ricardo Alejo N. Mazo of the MDRRMO';
const APPROVAL = {
	id: 'approval',
	name: 'Approval on your letter',
	from: 'mayor'
};
const PLAN =
	'The staff check your letter, find a vehicle and crew, and confirm the schedule with you.';

const needs = [
	{
		id: 'request',
		programs: [
			{
				id: 'patient',
				label: 'Ride for a patient',
				title: 'Ride for a patient, not an emergency',
				send: '24 to 48 hours before',
				form: guide('emergency-response-and-medical-transport'),
				papers: [
					{
						id: 'letter',
						name: 'Request letter',
						note: `${TO}, with your contact number`,
						from: 'home'
					},
					APPROVAL
				],
				after: [
					{
						at: OFFICE,
						text: 'Submit the approved letter in person, 24 to 48 hours before the trip.'
					},
					{ at: OFFICE, text: PLAN },
					{
						at: 'Your place',
						text: 'The crew helps the patient into the vehicle and watches over them.'
					},
					{
						at: 'Hospital or home',
						text: 'The crew hands the patient over to the family or medical staff.'
					}
				],
				note: 'If someone is in danger now, do not write a letter. Call the hotline.'
			},
			{
				id: 'vehicle',
				label: 'Vehicle for an activity',
				title: 'Vehicle for a burial or activity',
				send: '24 to 48 hours before',
				form: guide('community-services-support'),
				papers: [
					{
						id: 'letter',
						name: 'Request letter',
						note: `${TO}. Say exactly what you need, such as a burial vehicle or a ride for a school activity, and add your contact number`,
						from: 'home'
					},
					{ id: 'support', name: 'Supporting papers', note: 'If you have any', from: 'home' },
					APPROVAL
				],
				after: [
					{
						at: OFFICE,
						text: 'Submit the approved letter in person, 24 to 48 hours before the date.'
					},
					{ at: OFFICE, text: PLAN },
					{ at: 'Pick-up point', text: 'The vehicle and crew arrive at the agreed time.' }
				]
			},
			{
				id: 'training',
				label: 'Training or drill',
				title: 'Disaster training, seminar or drill',
				send: 'At least 1 week before',
				form: { file: 'trainings', name: "the office's guide" },
				papers: [
					{
						id: 'letter',
						name: 'Request letter',
						note: 'Addressed to the Mayor or the MDRRM Officer. Write the training you need, how many will join, the dates and place, and the name and number of the person in charge',
						from: 'home'
					}
				],
				after: [
					{
						at: "Mayor's Office or disaster office",
						text: 'Submit the letter at least 1 week before your activity.'
					},
					{ at: OFFICE, text: 'Meet the Training Officer to settle the details.' },
					{ at: OFFICE, text: 'Get a copy of your approved letter.' },
					{ at: 'Your venue', text: 'Gather everyone. The training team runs the activity.' }
				]
			},
			{
				id: 'certificate',
				label: 'Incident certificate',
				title: 'Disaster incident certificate',
				form: guide('disaster-incident-certification'),
				papers: [
					{ id: 'request', name: 'Request for the certificate', from: 'home' },
					{
						id: 'details',
						name: 'Details of the incident',
						note: 'Name of the person or family, address, date, place, and kind of disaster',
						from: 'home'
					},
					{
						id: 'report',
						name: 'Official report',
						note: 'Blotter, incident report or spot report',
						from: 'agency'
					}
				],
				after: [
					{ at: OFFICE, text: 'Submit your request with the report.' },
					{
						at: OFFICE,
						text: 'Wait while the staff check the details and prepare the certificate.'
					},
					{ at: OFFICE, text: 'Receive the certificate once it is approved.' }
				]
			}
		]
	}
];

/** What the shared checklist needs to know about this office */
export const mdrrmo = {
	key: 'mdrrmo',
	source: 'From the disaster office (MDRRMO) of Tanauan, Leyte',
	needs,
	places: {
		home: 'Bring from home',
		mayor: "Mayor's Office",
		agency: 'Police, fire station or barangay'
	},
	staff: [{ id: 'mazo', name: 'Ricardo Alejo N. Mazo', title: 'MDRRM Officer' }],
	// The office has not given portraits yet
	photo: () => null
};

// From the office's own staff chart. Its head is shown above this list.
export const crew = [
	{
		name: 'Officers',
		people: [
			['Marco Jemsboy Arcena', 'Admin and Training Officer'],
			['Dominico Tobilla', 'Operations and Warning Officer'],
			['Chen Anthony C. Salva', 'Research and Planning Officer']
		]
	},
	{
		name: 'Hotline and base radio',
		people: [
			['Melchor Floro Creer'],
			['Raymund Cañeda'],
			['Carlo Redondo'],
			['Pantaleon Costiniano']
		]
	},
	{
		name: 'Responders',
		wide: true,
		people: [
			['Ivan Po'],
			['Salvador Paco'],
			['Jade Desoyo'],
			['Prince Mhar Demegillo'],
			['Regine Magayones'],
			['William Corregidor'],
			['Geoffrey Demegillo'],
			['Michael Jay Demegillo'],
			['Pedro Tingal Jr.'],
			['Romulo Abunales'],
			['Erica Sibayan'],
			['Diana C. Miralles']
		]
	},
	{
		name: 'Emergency vehicle drivers',
		wide: true,
		people: [
			['Reynan Cadayengan'],
			['Jeffrey Operio'],
			['Mark Joseph Arcena'],
			['Alijandro Creer'],
			['Nelson Mueva'],
			['Edison Odtuhan'],
			['Henry Joseco'],
			['Michael Batis'],
			['Nario Palaña'],
			['McDouglas Latina'],
			['Vicente Costales Jr.'],
			['Glenn Montero'],
			['Ricky Roble'],
			['Jeffrey Bonsay']
		]
	}
];
