// Everything the Cultural Heritage page says.
import surgeBack from '../spots/photos/surge-back.webp';
import surgeFigures from '../spots/photos/surge-figures.webp';

// `photo` is a file in ./photos and becomes the view from that window. Leave it out and the
// window stays closed behind capiz shutters until a real photo is added.
const files = import.meta.glob('./photos/*.webp', { eager: true, import: 'default' });
export const photo = (name) => files[`./photos/${name}.webp`];

/** One window each, from the foot of the tower to the top. `focus` is the part to center on. */
export const floors = [
	{
		id: 'church',
		title: 'Assumption of Our Lady Parish Church',
		note: 'Completed in 1704',
		photo: 'church',
		focus: 0.39,
		text: [
			'A magnificent testament to faith and resilience, built by Jesuit missionaries with coral stone walls that have withstood centuries of history.',
			'Originally constructed as a fortress against Moro raids, this sacred landmark features an ornate baroque facade and houses precious relics that chronicle Tanauan’s spiritual journey through the ages. It is home to the image of Nuestra Señora de la Asuncion, one of the oldest Marian images in the province.'
		],
		more: [
			{ src: '/Tourism/church/chruch-1.jpg', caption: 'The parish church from the street' },
			{ src: '/Tourism/church/church-2.jpg', caption: 'The bell tower and facade' }
		]
	},
	{
		id: 'singers',
		title: 'Balinsasayaw Singers',
		note: 'Choral group for Waray folk music',
		photo: 'singers',
		focus: 0.52,
		text: [
			'The Balinsasayaw Singers are a celebrated choral ensemble from Tanauan, Leyte, renowned for preserving and performing traditional Waray folk music.',
			'Named after the balinsasayaw (swiftlet bird), this distinguished group has carried the melodic heritage of Eastern Visayas to national prominence, recording beloved folk songs like “Singsing” and performing at cultural events across the Philippines.'
		],
		more: [{ src: '/Tourism/Balinsasayaw/1000033017.jpg', caption: 'The Balinsasayaw Singers' }]
	},
	{
		id: 'pasaka',
		title: 'Pasaka Festival',
		note: 'Grand champion at Aliwan Fiesta and Pintados-Kasadyaan',
		photo: 'pasaka',
		focus: 0.42,
		text: [
			'A vibrant thanksgiving festival celebrated every August in honor of Tanauan’s patroness, Our Lady of the Assumption.',
			'The name “Pasaka” comes from the Waray word for “assumption.” The festival is a spectacular showcase of street dancing, elaborate costumes, and rhythmic drumbeats that tell the story of the town’s rich culture, resilience, and faith.'
		],
		more: [
			{ src: '/Tourism/pasaka/pasaka-hero.webp', caption: 'Dancers carrying the festival name' },
			{ src: '/Tourism/pasaka/pasaka.jpg', caption: 'Costumes from the festival parade' },
			{
				src: '/Tourism/pasaka/history_pasaka.jpg',
				caption: 'A street dancer',
				credit: 'Leif Kent Nicolas Cañas'
			}
		]
	},
	{
		id: 'plaza',
		title: 'Tanauan Public Plaza',
		note: 'Heart of the community',
		photo: 'plaza',
		focus: 0.57,
		text: [
			'Beneath the canopy of centuries-old acacia trees, the plaza stands as a gathering place where community bonds are forged and celebrations come alive.',
			'The mini-amphitheater hosts cultural performances, civic events, and the daily rhythm of Tanauan life, a testament to the enduring spirit of togetherness.'
		],
		more: [
			{ src: '/Tourism/plaza/plaza-1.jpg', caption: 'The “I love Tanauan” sign' },
			{ src: '/Tourism/plaza/plaza-2.jpg', caption: 'The flag and monument' },
			{ src: '/Tourism/plaza/plaza-3.jpg', caption: 'The mini-amphitheater' }
		]
	},
	{
		id: 'hall',
		title: 'Tanauan Municipal Hall',
		note: 'Established 1910, since reimagined through modern development',
		photo: 'hall',
		focus: 0.47,
		text: [
			'A landmark of civic leadership and public service, the Municipal Hall stands as a symbol of Tanauan’s commitment to progress while preserving its historical roots.',
			'Over the decades, the structure has evolved through several architectural improvements, blending traditional Filipino municipal design with modern government infrastructure. It serves as the seat of local governance and a symbol of civic pride for Tanauanons.'
		],
		more: [
			{ src: '/Tourism/municipyo/_MG_1774.JPG', caption: 'The front of the municipal hall' },
			{
				src: '/Tourism/municipyo/e858fe29-3f1c-461f-8f5a-ce47be22a9b3.jpg',
				caption: 'The municipal hall from the road'
			},
			{ src: '/Tourism/municipyo/municipyo-1.jpg', caption: 'The side of the municipal hall' }
		]
	},
	{
		id: 'airstrip',
		title: 'Tanauan Airstrip',
		note: 'World War II site',
		text: [
			'Built during World War II by American forces, the Tanauan Airstrip played a crucial role in the liberation of Leyte and the Pacific campaign.',
			'Though little remains today, the site stands as a testament to the bravery and strategic importance of Tanauan in Philippine history during the Allied liberation campaign.'
		],
		// Only small copies exist, so they hang beside the words at their real size
		get more() {
			return this.prints;
		},
		prints: [
			{
				src: '/Tourism/Cultural Heritage/images-2.webp',
				caption: 'The airstrip from the air, with camps beside it',
				width: 277,
				height: 182
			},
			{
				src: '/Tourism/Cultural Heritage/images.webp',
				caption: 'The airstrip along the coast',
				width: 274,
				height: 184
			}
		]
	},
	{
		id: 'surge',
		title: 'Surge of Hope',
		note: 'Community resilience project',
		photo: 'surge',
		focus: 0.42,
		text: [
			'A heartwarming initiative where the community comes together to support those in need, symbolizing hope, unity, and shared responsibility.',
			'The project highlights the spirit of Tanauan, where collective efforts transform challenges into opportunities for growth and compassion.'
		],
		more: [
			{ src: surgeFigures, caption: 'Figures at the Surge of Hope monument' },
			{ src: surgeBack, caption: 'The back of the monument, with its plaque and candle stand' }
		]
	},
	{
		id: 'bride',
		title: 'Hanging Bride',
		note: 'Tradition of Barangay Balud',
		text: [
			'A fascinating and rare tradition where stories and rituals come alive through local folklore, capturing the imagination of visitors and locals alike.',
			'This event reflects Barangay Balud’s rich cultural tapestry, preserving ancestral practices and keeping heritage alive for future generations.'
		]
	}
];

export const treasures = [
	[
		'Tinikling',
		'Professor Agustin el O’ Mora of nearby Palo said that the national dance and its music came from Tanauan.'
	],
	[
		'The Tanauan Hymn',
		'Danny Basas, musical director of the Balinsasayaw Singers, composed what is now the town’s official hymn.'
	],
	[
		'Santa Cruz de Mayo',
		'Every year, groups across the town hold three nights of prayer and singing that end in a feast.'
	],
	[
		'Stations of the Cross',
		'The parish church keeps carved wooden Stations of the Cross from the Spanish era. Only two sets of this kind are known in the Philippines.'
	],
	[
		'The saint at the seashore',
		'Legend says Our Lady of the Assumption appeared at the seashore during a severe storm in the 17th century and stopped a tidal wave from reaching the town.'
	],
	[
		'Pottery and weaving',
		'Canramos is known for its potters and as a source of clay. Mat weaving is another traditional craft of the town.'
	]
];
