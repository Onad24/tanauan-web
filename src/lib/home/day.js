import dawn from './photos/dawn.webp';
import dawnPhone from './photos/dawn-phone.webp';
import day from './photos/day.webp';
import dayPhone from './photos/day-phone.webp';
import dusk from './photos/dusk.webp';
import duskPhone from './photos/dusk-phone.webp';
import night from './photos/night.webp';
import nightPhone from './photos/night-phone.webp';
import plazaDusk from './photos/plaza-dusk.webp';
import plazaDuskPhone from './photos/plaza-dusk-phone.webp';
import plazaNight from './photos/plaza-night.webp';
import plazaNightPhone from './photos/plaza-night-phone.webp';
import fiesta from './photos/fiesta.webp';
import fiestaPhone from './photos/fiesta-phone.webp';
import flag from './photos/flag.webp';
import flagPhone from './photos/flag-phone.webp';
import churchEve from './photos/church-eve.webp';
import churchEvePhone from './photos/church-eve-phone.webp';
import churchNight from './photos/church-night.webp';
import churchNightPhone from './photos/church-night-phone.webp';
import hope from './photos/hope.webp';
import hopePhone from './photos/hope-phone.webp';

/**
 * The hero's four times of day, in order.
 * `from` is when it begins and `clock` the time shown for it, both in minutes past midnight.
 * `source` is where its light spreads from (0 to 1, from the bottom left), `byLight` how much the
 * brightest parts lead, `glow` the color of the changing edge, and `life` moves [the sea, the lights].
 */
export const scenes = [
	{
		id: 'dawn',
		label: 'Dawn',
		from: 300,
		clock: 350,
		photo: dawn,
		phone: dawnPhone,
		alt: 'The sun rising over the sea in front of Tanauan, seen from the air',
		headline: 'Pristine Coastal Waters',
		subtext: "Experience the beauty of Tanauan's stunning coastline",
		source: [0.45, 0.7],
		byLight: 0.45,
		glow: [1, 0.66, 0.28],
		life: [1, 0]
	},
	{
		id: 'day',
		label: 'Day',
		from: 480,
		clock: 600,
		photo: day,
		phone: dayPhone,
		alt: 'The coast, bridge and rooftops of Tanauan on a clear day, seen from the air',
		headline: 'Serving Our Community',
		subtext: 'Committed to transparent and efficient governance',
		source: [0.4, 1],
		byLight: 0.35,
		glow: [1, 0.86, 0.6],
		life: [0, 0]
	},
	{
		id: 'dusk',
		label: 'Dusk',
		from: 1020,
		clock: 1065,
		photo: dusk,
		phone: duskPhone,
		alt: 'The church and town center of Tanauan as the lights come on at dusk',
		headline: 'Historic Our Lady Of Assumption Church',
		subtext: 'A testament to our rich cultural heritage and faith',
		source: [0.1, 0.75],
		byLight: 0.4,
		glow: [1, 0.45, 0.35],
		life: [0, 0.6]
	},
	{
		id: 'night',
		label: 'Night',
		from: 1125,
		clock: 1200,
		photo: night,
		phone: nightPhone,
		alt: 'The lit courts and pathway of the Tanauan plaza at night, seen from above',
		headline: 'Heart of Tanauan',
		subtext: 'Where history meets modern community life',
		source: [0.45, 0.3],
		byLight: 0.85,
		glow: [1, 0.72, 0.3],
		life: [0, 1]
	}
];

const plaza = {
	dusk: {
		photo: plazaDusk,
		phone: plazaDuskPhone,
		alt: 'The giant Christmas tree, the church and the plaza of Tanauan at dusk, seen from the air',
		life: [0, 1]
	},
	night: {
		photo: plazaNight,
		phone: plazaNightPhone,
		alt: 'The Christmas tree, the church and the tunnel of lights shining at night in the plaza',
		sameViewAs: 'dusk'
	}
};
const still = { life: [0, 0] };
/** The photos each holiday puts in place of the everyday ones. */
const holidayPhotos = {
	christmas: plaza,
	newyear: plaza,
	holyweek: {
		dusk: {
			...still,
			photo: churchEve,
			phone: churchEvePhone,
			alt: 'The stone front and bell tower of Our Lady of the Assumption Church in evening light'
		}
	},
	independence: {
		day: {
			...still,
			photo: flag,
			phone: flagPhone,
			alt: 'The Philippine flag on its pole above the monument in the Tanauan plaza'
		}
	},
	pasaka: {
		day: {
			...still,
			photo: fiesta,
			phone: fiestaPhone,
			alt: 'A Pasaka Festival dancer in gold, holding a crowned religious statue'
		}
	},
	undas: {
		night: {
			...still,
			photo: churchNight,
			phone: churchNightPhone,
			alt: 'Our Lady of the Assumption Church between its trees, in night colors'
		}
	},
	yolanda: {
		night: {
			...still,
			photo: hope,
			phone: hopePhone,
			alt: 'The Surge of Hope memorial: figures reaching upward between blue waves'
		}
	}
};

/** The four times of day, dressed for a holiday if there is one. */
export const scenesFor = (holiday) =>
	scenes.map((scene) => ({ ...scene, ...holidayPhotos[holiday]?.[scene.id] }));

/** The photo behind the loading screen and the footer on a holiday. */
export function backdropFor(holiday) {
	const photos = holidayPhotos[holiday];
	return photos && (photos.night ?? Object.values(photos)[0]).photo;
}

/** Minutes past midnight in Tanauan, wherever the visitor is. */
export function manilaMinutes(date = new Date()) {
	return (date.getUTCHours() * 60 + date.getUTCMinutes() + 480) % 1440;
}

export function sceneAt(minutes) {
	const index = scenes.findLastIndex((scene) => minutes >= scene.from);
	return index < 0 ? scenes.length - 1 : index;
}
