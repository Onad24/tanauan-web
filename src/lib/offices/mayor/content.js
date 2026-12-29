/** Requests that start at the Mayor's Office. Each comes from the office that carries it out. */
import { agriculture } from '../agriculture/content.js';
import { gso } from '../gso/content.js';
import { hrmo } from '../hrmo/content.js';
import { menro } from '../menro/content.js';

const files = import.meta.glob('./photos/*', { eager: true, query: '?url', import: 'default' });
const list = [
	[gso, 'venue', 'General Services Office'],
	[agriculture, 'machine', 'Agriculture Office'],
	[agriculture, 'livestock', 'Agriculture Office'],
	[agriculture, 'livelihood', 'Agriculture Office'],
	[menro, 'pickup', 'MENRO'],
	[menro, 'complaint', 'MENRO'],
	[menro, 'cleanup', 'MENRO'],
	[hrmo, 'intern', 'HRMO']
];
const programs = list.map(([book, id, office]) => ({
	...book.needs.flatMap((n) => n.programs).find((p) => p.id === id),
	office,
	staff: []
}));
export const mayor = {
	key: 'mayor',
	source: 'From the offices of the Municipality of Tanauan, Leyte',
	needs: [{ id: 'ask', programs }],
	places: {
		...menro.places,
		...hrmo.places,
		...gso.places,
		...agriculture.places,
		...{ gso: 'General Services Office' }
	},
	staff: [
		{ id: 'merilo', name: 'Hon. Ma. Gina E. Merilo', title: 'Municipal Mayor' },
		{ id: 'abando', name: 'Atty. Ephrem S. Abando', title: 'Municipal Administrator' }
	],
	photo: (name) => ({ avif: files[`./photos/${name}.avif`], webp: files[`./photos/${name}.webp`] })
};
/** What people come for, and the office that takes care of it. Shown at the Administrator's page. */
export const doors = [
	[
		'papers',
		'Birth or marriage papers',
		'Civil Registrar',
		'It keeps the records of births, marriages and deaths.',
		'/Departments/Civil Registrar'
	],
	[
		'help',
		'Money or medical help',
		'Social Welfare Office',
		'It helps families in need, seniors, solo parents and people with disabilities.',
		'/Departments/MSWDO'
	],
	[
		'health',
		'A check-up',
		'Health Office',
		'It has consultations, vaccines, laboratory tests and a dentist.',
		'/Departments/Health Office'
	],
	[
		'shop',
		'A business permit',
		'Licensing Office',
		'It takes new permits, renewals and closures.',
		'/Departments/Licensing'
	],
	[
		'land',
		'Land and taxes',
		"Assessor's Office",
		'It keeps the records of land and buildings. You pay the tax at the Treasurer.',
		'/Departments/Assessors'
	],
	[
		'build',
		'Building a house',
		'Engineering Office',
		'It gives building, electrical and other permits.',
		'/Departments/Engineering'
	],
	['job', 'A job', 'PESO', 'It helps you find work, training and livelihood.', '/Departments/PESO'],
	[
		'storm',
		'Danger or disaster',
		'MDRRMO',
		'It answers emergencies and prepares the town for storms.',
		'/Departments/MDRRMO'
	]
];
