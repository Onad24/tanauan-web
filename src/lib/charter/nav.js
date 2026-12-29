import { offices, services } from './services.js';

const stroke = {
	home: 'M4 11l8-7 8 7v9h-5v-6H9v6H4z',
	calendar: 'M5 6h14v14H5zM5 10h14M9 3v4M15 3v4',
	form: 'M6 3h8l4 4v14H6zM9 12h6M9 16h6',
	chat: 'M4 5h16v11H10l-5 4v-4H4z',
	records: 'M5 4h11a3 3 0 013 3v13H8a3 3 0 01-3-3zM9 9h6M9 13h6',
	cross: 'M9 4h6v5h5v6h-5v5H9v-5H4V9h5z',
	leaf: 'M5 19c0-9 5-14 15-14 0 10-5 14-11 14M5 21c1-5 4-8 8-10',
	shop: 'M4 9l2-5h12l2 5M5 9v11h14V9M4 9h16M10 20v-6h4v6',
	sum: 'M6 3h12v18H6zM9 7h6M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01',
	bag: 'M4 8h16v11H4zM9 8V5h6v3M4 13h16',
	heart: 'M12 20s-8-5-8-11a4.4 4.4 0 018-2.4 4.4 4.4 0 018 2.4c0 6-8 11-8 11z',
	hall: 'M3 9l9-5 9 5M4 20h16M6 10v8M10 10v8M14 10v8M18 10v8',
	tree: 'M12 21v-7M12 14c-4 0-6-2-6-5s3-6 6-6 6 3 6 6-2 5-6 5z',
	coins: 'M5 7c0-4 14-4 14 0s-14 4-14 0zM5 7v5c0 4 14 4 14 0V7M5 12v5c0 4 14 4 14 0v-5',
	map: 'M4 6l5-2 6 2 5-2v14l-5 2-6-2-5 2zM9 4v14M15 6v14',
	people:
		'M9 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM3 20c0-8 12-8 12 0M16 4.5a3.5 3.5 0 010 6M18 14c2 1 3 3 3 6',
	helmet: 'M4 17a8 8 0 0116 0M3 17h18M10 9V6h4v3',
	tag: 'M4 4h8l8 8-8 8-8-8zM8 8h.01',
	peso: 'M8 20V4h5a4.5 4.5 0 010 9H8M5 7h14M5 10h14',
	scale: 'M12 4v16M7 20h10M5 7h14M5 7l-2 6h5zM19 7l-3 6h5z',
	basket: 'M4 10h16l-2 10H6zM8 10l3-6M16 10l-3-6',
	tent: 'M12 4L3 20h18zM12 11l-4 9M12 11l4 9'
};
const icons = {
	'civil-registrar': 'records',
	health: 'cross',
	agriculture: 'leaf',
	'business-permit': 'shop',
	accounting: 'sum',
	peso: 'bag',
	'social-welfare': 'heart',
	sanggunian: 'hall',
	environment: 'tree',
	budget: 'coins',
	planning: 'map',
	hr: 'people',
	engineering: 'helmet',
	assessor: 'tag',
	treasurer: 'peso',
	ABATTOIR: 'scale',
	market: 'basket',
	gso: 'tent'
};
export const guide = [
	{ href: '/citizens-charter', name: 'Overview', icon: stroke.home },
	{ href: '/citizens-charter/services', name: 'Services & Processes', icon: stroke.calendar },
	{ href: '/citizens-charter/forms', name: 'Forms & Templates', icon: stroke.form },
	{ href: '/citizens-charter/feedback', name: 'Feedback & Redress', icon: stroke.chat }
];
export const officeLinks = offices.map(({ slug, name }) => ({
	href: `/citizens-charter/${slug}`,
	name: slug === 'gso' ? 'General Services (GSO)' : name,
	icon: stroke[icons[slug]],
	count: services.filter((s) => s.office === slug).length
}));

/** Icon and color for each kind of service, in the colors of the municipal seal */
export const kinds = {
	family: { icon: stroke.records, color: '#0674a8' },
	business: { icon: stroke.shop, color: '#c2410c' },
	land: { icon: stroke.home, color: '#7a5a00' },
	farm: { icon: stroke.leaf, color: '#2f7a35' },
	health: { icon: stroke.cross, color: '#c02b3a' },
	work: { icon: stroke.bag, color: '#5b45b0' },
	place: { icon: stroke.tree, color: '#0b7a75' },
	gov: { icon: stroke.hall, color: '#3a4578' }
};
