import heritage from './photos/heritage.webp';
import products from './photos/products.webp';
import pasaka from './photos/pasaka.webp';
import christmas from './photos/christmas.webp';
import skimboarding from './photos/skimboarding.webp';
import spots from './photos/spots.webp';
import infrastructures from './photos/infrastructures.webp';

/** The menu bar. The offices come from the admin page, everything else is listed here. */
export const sections = [
	{
		id: 'municipality',
		name: 'Our municipality',
		columns: [
			{
				name: 'The town',
				links: [
					{ name: 'Vision and Mission', href: '/Mission and Vision' },
					{ name: 'History', href: '/History' },
					{ name: 'Geography', href: '/Geography' },
					{ name: 'Climate', href: '/Climate' }
				]
			},
			{
				name: 'The people',
				links: [
					{ name: 'Demographics', href: '/Demographics' },
					{ name: 'Barangays', href: '/Barangays' },
					{ name: 'Religion', href: '/Religion' },
					{ name: 'Language', href: '/Language' }
				]
			},
			{
				name: 'The government',
				links: [
					{ name: 'Mayor’s Corner', href: '/Mayors Corner' },
					{ name: 'Elected Officials', href: '/Officials' },
					{ name: 'Awards and Citations', href: '/Awards and Citations' },
					{ name: 'Tax and Fees', href: '/Tax and Fees' }
				]
			}
		],
		wide: [
			{ name: 'Facts and Figures', href: '/Facts and Figures' },
			{
				name: 'Hazard & Emergency Map',
				href: '/Community Hazard & Preparedness Interactive Map'
			}
		]
	},
	{ id: 'offices', name: 'Offices', under: '/Departments/' },
	{
		id: 'tourism',
		name: 'Tourism',
		links: [
			{ name: 'Cultural Heritage', href: '/Tourism/Cultural Heritage', photo: heritage },
			{ name: 'Our Products', href: '/Tourism/Our Products', photo: products },
			{ name: 'Pasaka Festival', href: '/Tourism/Pasaka Festival', photo: pasaka },
			{ name: 'Christmas Festival', href: '/Tourism/Christmas Festival', photo: christmas },
			{ name: 'Skimboarding', href: '/Tourism/Skimboarding', photo: skimboarding },
			{ name: 'Tourist Spots', href: '/Tourism/Tourist-Spots', photo: spots },
			{ name: 'Infrastructures', href: '/Tourism/Infrastructures', photo: infrastructures }
		]
	},
	{
		id: 'news',
		name: 'News releases',
		links: [
			{ name: 'Local and Abroad', href: '/News/Local and Abroad' },
			{ name: 'Events', href: '/News/Events' }
		]
	},
	{
		id: 'transparency',
		name: 'Transparency',
		under: '/citizens-charter/',
		links: [
			{ name: 'Full Disclosure Portal', href: '/full-disclosure-portal' },
			{ name: 'Citizen’s Charter', href: '/citizens-charter' },
			{ name: 'Bids and Awards', href: '/bids-and-awards' },
			{ name: 'Citizen Satisfaction Survey', href: '/Survey' }
		]
	}
];

export const linksOf = (section) => [
	...(section.columns?.flatMap((column) => column.links) ?? []),
	...(section.wide ?? []),
	...(section.links ?? [])
];

/** The section that holds the open page, if any */
export const sectionOf = (path) =>
	sections.find(
		(section) =>
			(section.under && path.startsWith(section.under)) ||
			linksOf(section).some((link) => link.href === path)
	)?.id;

/** Office groups with only what visitors may see: local offices first, then national agencies */
export function officeGroups(groups) {
	const shown = groups
		.map((group) => ({
			name: group.group,
			national: group.category === 'national',
			links: (group.offices ?? [])
				.filter((office) => office.visible !== false)
				.map((office) => ({
					name: office.name === 'Mayors-Office' ? 'Mayor’s Office' : office.name,
					href: office.href
				}))
		}))
		.filter((group) => group.links.length);
	return [...shown.filter((g) => !g.national), ...shown.filter((g) => g.national)];
}

export const groupOf = (groups, path) =>
	Math.max(
		0,
		groups.findIndex((group) => group.links.some((link) => link.href.split('#')[0] === path))
	);
