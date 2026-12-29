import { offices, services } from './services.js';

export const groups = [
	{ id: 'family', name: 'Family and records' },
	{ id: 'business', name: 'Business' },
	{ id: 'land', name: 'House and land' },
	{ id: 'farm', name: 'Farming and fishing' },
	{ id: 'health', name: 'Health and assistance' },
	{ id: 'work', name: 'Jobs and school' },
	{ id: 'place', name: 'Community' },
	{ id: 'gov', name: 'Barangays and offices' }
].map((group) => ({
	...group,
	count: services.filter((s) => s.groups.includes(group.id)).length
}));

export const officeOf = (service) => offices.find((o) => o.slug === service.office);
export const pageOf = (service) =>
	`/citizens-charter/${service.office}#${service.anchor ?? service.id}`;

const plain = (text) =>
	text
		.toLowerCase()
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '')
		.replace(/[^a-z0-9]+/g, ' ')
		.trim();
const index = services.map((service) => ({
	service,
	name: plain(service.name),
	extra: plain(`${service.words} ${service.title} ${officeOf(service).name}`),
	rest: plain(service.about)
}));
const SKIP = new Set('a an and at for get how i in is my need of on or the to want'.split(' '));

/** Services where every word is found, the closest names first */
export function find(text, group = '') {
	const all = plain(text).split(' ').filter(Boolean);
	const useful = all.filter((word) => !SKIP.has(word));
	const words = useful.length ? useful : all;
	return index
		.filter((row) => !group || row.service.groups.includes(group))
		.map((row) => {
			let score = 0;
			for (const word of words) {
				const starts = (field) => ` ${field}`.includes(` ${word}`);
				if (starts(row.name)) score += 4;
				else if (starts(row.extra)) score += 2;
				else if (starts(row.rest)) score += 1;
				else return null;
			}
			return { service: row.service, score };
		})
		.filter(Boolean)
		.sort((a, b) => b.score - a.score)
		.map((row) => row.service);
}
