// Canonical office registry and slug normalization helpers.
// Pure module: safe to import from SvelteKit server/client code and plain Node scripts.

/**
 * Canonical catalog of all 39 municipal office routes under src/routes/(app)/Departments/.
 * Every database record, RBAC claim, media folder, and Citizen's Charter link keys off `officeId`.
 */
export const CANONICAL_OFFICES = [
	{
		officeId: 'accounting',
		routeDir: 'Accounting',
		charterSlug: 'accounting',
		deptDefaultsKey: 'Accounting',
		contentModule: 'accounting',
		layoutTemplate: 'sister',
		displayName: 'Municipal Accounting Office',
		aliases: ['accounting', 'mao-acc', 'municipal accounting office', 'municipal-accounting-office']
	},
	{
		officeId: 'agriculture',
		routeDir: 'Agriculture',
		charterSlug: 'agriculture',
		deptDefaultsKey: 'Agriculture',
		contentModule: 'agriculture',
		layoutTemplate: 'sister',
		displayName: 'Municipal Agriculture Office',
		aliases: ['agriculture', 'municipal agriculture office', 'municipal-agriculture-office', 'mao-agri']
	},
	{
		officeId: 'assessor',
		routeDir: 'Assessors',
		charterSlug: 'assessor',
		deptDefaultsKey: 'Assessors',
		contentModule: 'assessor',
		layoutTemplate: 'sister',
		displayName: "Municipal Assessor's Office",
		aliases: ['assessors', 'assessor', 'masso', 'asmt', "municipal assessor's office", 'municipal-assessors-office']
	},
	{
		officeId: 'budget',
		routeDir: 'Budget',
		charterSlug: 'budget',
		deptDefaultsKey: 'Budget',
		contentModule: 'budget',
		layoutTemplate: 'sister',
		displayName: 'Municipal Budget Office',
		aliases: ['budget', 'mbo', 'municipal budget office', 'municipal-budget-office']
	},
	{
		officeId: 'cemetery',
		routeDir: 'Cemetery',
		charterSlug: null,
		deptDefaultsKey: 'Cemetery',
		contentModule: 'cemetery',
		layoutTemplate: 'sister',
		displayName: 'Municipal Cemetery Office',
		aliases: ['cemetery', 'mco', 'municipal cemetery office', 'municipal-cemetery-office']
	},
	{
		officeId: 'civil-registrar',
		routeDir: 'Civil Registrar',
		charterSlug: 'civil-registrar',
		deptDefaultsKey: 'Civil Registrar',
		contentModule: 'registrar',
		layoutTemplate: 'sister',
		displayName: 'Municipal Civil Registrar Office',
		aliases: ['civil registrar', 'civil-registrar', 'mcr', 'mcro', 'lcr', 'registrar', 'local civil registrar']
	},
	{
		officeId: 'day-care',
		routeDir: 'Day Care',
		charterSlug: null,
		deptDefaultsKey: 'Day Care',
		contentModule: null,
		layoutTemplate: 'sister',
		displayName: 'Municipal Day Care Services Office',
		aliases: ['day care', 'day-care', 'dcso', 'daycare']
	},
	{
		officeId: 'dental',
		routeDir: 'Dental',
		charterSlug: null,
		deptDefaultsKey: 'Dental',
		contentModule: 'health',
		layoutTemplate: 'sister',
		displayName: 'Municipal Dental Office',
		aliases: ['dental', 'mdo', 'municipal dental office']
	},
	{
		officeId: 'economic-enterprise',
		routeDir: 'Economic Enterprise',
		charterSlug: null,
		deptDefaultsKey: 'Economic Enterprise',
		contentModule: null,
		layoutTemplate: 'sister',
		displayName: 'Municipal Economic Enterprise Office',
		aliases: ['economic enterprise', 'economic-enterprise', 'meeo']
	},
	{
		officeId: 'engineering',
		routeDir: 'Engineering',
		charterSlug: 'engineering',
		deptDefaultsKey: 'Engineering',
		contentModule: 'engineering',
		layoutTemplate: 'sister',
		displayName: 'Municipal Engineering Office',
		aliases: ['engineering', 'meo', 'municipal engineering office']
	},
	{
		officeId: 'gso',
		routeDir: 'GSO',
		charterSlug: 'gso',
		deptDefaultsKey: 'GSO',
		contentModule: 'gso',
		layoutTemplate: 'sister',
		displayName: 'General Services Office',
		aliases: ['gso', 'general services office', 'general-services-office']
	},
	{
		officeId: 'health',
		routeDir: 'Health Office',
		charterSlug: 'health',
		deptDefaultsKey: 'Health Office',
		contentModule: 'health',
		layoutTemplate: 'sister',
		displayName: 'Municipal Health Office',
		aliases: ['health office', 'health-office', 'health', 'mho', 'rhu', 'municipal health office']
	},
	{
		officeId: 'hrmo',
		routeDir: 'HRMO',
		charterSlug: 'hr',
		deptDefaultsKey: 'HRMO',
		contentModule: 'hrmo',
		layoutTemplate: 'sister',
		displayName: 'Human Resource Management Office',
		aliases: ['hrmo', 'hr', 'human resource management office', 'human resources']
	},
	{
		officeId: 'it',
		routeDir: 'IT',
		charterSlug: null,
		deptDefaultsKey: 'IT',
		contentModule: null,
		layoutTemplate: 'sister',
		displayName: 'Information Technology Office',
		aliases: ['it', 'ict', 'mis', 'information technology office']
	},
	{
		officeId: 'legislative-staff',
		routeDir: 'Legislative Staff',
		charterSlug: null,
		deptDefaultsKey: 'Legislative Staff',
		contentModule: 'legislative',
		layoutTemplate: 'sister',
		displayName: 'Office of the Legislative Staff',
		aliases: ['legislative staff', 'legislative-staff', 'legislative', 'sb-secretariat']
	},
	{
		officeId: 'licensing',
		routeDir: 'Licensing',
		charterSlug: 'business-permit',
		deptDefaultsKey: 'Licensing',
		contentModule: 'permits',
		layoutTemplate: 'sister',
		displayName: 'Business Permit and Licensing Office',
		aliases: ['licensing', 'bplo', 'bpls', 'business permit', 'business-permit', 'permits']
	},
	{
		officeId: 'lydo',
		routeDir: 'LYDO',
		charterSlug: null,
		deptDefaultsKey: 'LYDO',
		contentModule: null,
		layoutTemplate: 'sister',
		displayName: 'Local Youth Development Office',
		aliases: ['lydo', 'local youth development office']
	},
	{
		officeId: 'market',
		routeDir: 'Market',
		charterSlug: 'market',
		deptDefaultsKey: 'Market',
		contentModule: 'market',
		layoutTemplate: 'sister',
		displayName: 'Municipal Public Market Office',
		aliases: ['market', 'public market', 'municipal public market office']
	},
	{
		officeId: 'mayor',
		routeDir: 'Mayors-Office',
		charterSlug: null,
		deptDefaultsKey: 'Mayors-Office',
		contentModule: 'mayor',
		layoutTemplate: 'sister',
		displayName: "Office of the Municipal Mayor",
		aliases: ['mayors-office', "mayor's office", 'mayor', 'office of the mayor', 'office-of-the-mayor']
	},
	{
		officeId: 'mdrrmo',
		routeDir: 'MDRRMO',
		charterSlug: null,
		deptDefaultsKey: 'MDRRMO',
		contentModule: 'mdrrmo',
		layoutTemplate: 'sister',
		displayName: 'Municipal Disaster Risk Reduction and Management Office',
		aliases: ['mdrrmo', 'disaster office', 'drrmo']
	},
	{
		officeId: 'menro',
		routeDir: 'MENRO',
		charterSlug: 'environment',
		deptDefaultsKey: 'MENRO',
		contentModule: 'menro',
		layoutTemplate: 'sister',
		displayName: 'Municipal Environment and Natural Resources Office',
		aliases: ['menro', 'environment', 'municipal environment and natural resources office']
	},
	{
		officeId: 'mpco',
		routeDir: 'MPCO',
		charterSlug: null,
		deptDefaultsKey: 'MPCO',
		contentModule: 'custodian',
		layoutTemplate: 'sister',
		displayName: 'Municipal Property Custodian Office',
		aliases: ['mpco', 'property custodian', 'property custodian office', 'municipal property custodian office']
	},
	{
		officeId: 'mswdo',
		routeDir: 'MSWDO',
		charterSlug: 'social-welfare',
		deptDefaultsKey: 'MSWDO',
		contentModule: 'mswdo',
		layoutTemplate: 'mswdo',
		displayName: 'Municipal Social Welfare and Development Office',
		aliases: ['mswdo', 'social welfare', 'social-welfare', 'mswd']
	},
	{
		officeId: 'municipal-administrator',
		routeDir: 'Municipal-Administrator',
		charterSlug: null,
		deptDefaultsKey: 'Municipal-Administrator',
		contentModule: 'mayor',
		layoutTemplate: 'sister',
		displayName: 'Office of the Municipal Administrator',
		aliases: ['municipal-administrator', 'municipal administrator', 'mao', 'administrator']
	},
	{
		officeId: 'osca',
		routeDir: 'OSCA',
		charterSlug: null,
		deptDefaultsKey: 'OSCA',
		contentModule: null,
		layoutTemplate: 'sister',
		displayName: 'Office of the Senior Citizens Affairs',
		aliases: ['osca', 'senior citizens', 'office of the senior citizens affairs']
	},
	{
		officeId: 'peso',
		routeDir: 'PESO',
		charterSlug: 'peso',
		deptDefaultsKey: 'Peso',
		contentModule: 'peso',
		layoutTemplate: 'sister',
		displayName: 'Public Employment Service Office',
		aliases: ['peso', 'public employment service office']
	},
	{
		officeId: 'philhealth',
		routeDir: 'PhilHealth',
		charterSlug: null,
		deptDefaultsKey: 'PhilHealth',
		contentModule: 'philhealth',
		layoutTemplate: 'sister',
		displayName: 'Municipal PhilHealth Office',
		aliases: ['philhealth', 'phil health', 'yakap']
	},
	{
		officeId: 'planning',
		routeDir: 'Planning',
		charterSlug: 'planning',
		deptDefaultsKey: 'Planning',
		contentModule: 'planning',
		layoutTemplate: 'planning',
		displayName: 'Municipal Planning and Development Office',
		aliases: ['planning', 'mpdo', 'mpdc', 'municipal planning and development office']
	},
	{
		officeId: 'procurement',
		routeDir: 'Procurement',
		charterSlug: null,
		deptDefaultsKey: 'Procurement',
		contentModule: 'procurement',
		layoutTemplate: 'sister',
		displayName: 'Municipal Procurement Section',
		aliases: ['procurement', 'bac', 'bids and awards', 'bids-and-awards']
	},
	{
		officeId: 'pwd',
		routeDir: 'PWD',
		charterSlug: null,
		deptDefaultsKey: 'PWD',
		contentModule: null,
		layoutTemplate: 'sister',
		displayName: 'Persons with Disability Affairs Office',
		aliases: ['pwd', 'pdao', 'persons with disability']
	},
	{
		officeId: 'sangguniang-bayan',
		routeDir: 'Sangguniang-Bayan',
		charterSlug: 'sanggunian',
		deptDefaultsKey: 'Sangguniang_Bayan',
		contentModule: 'council',
		layoutTemplate: 'sister',
		displayName: 'Office of the Sangguniang Bayan',
		aliases: ['sangguniang-bayan', 'sangguniang bayan', 'sanggunian', 'sb', 'council']
	},
	{
		officeId: 'sanitation',
		routeDir: 'Sanitation',
		charterSlug: null,
		deptDefaultsKey: 'Sanitation',
		contentModule: 'health',
		layoutTemplate: 'sister',
		displayName: 'Municipal Sanitation Office',
		aliases: ['sanitation', 'sanitary']
	},
	{
		officeId: 'slaughterhouse',
		routeDir: 'Slaugtherhouse',
		charterSlug: 'abattoir',
		deptDefaultsKey: 'Slaugtherhouse',
		contentModule: 'slaughter',
		layoutTemplate: 'sister',
		displayName: 'Municipal Slaughterhouse / Abattoir',
		aliases: ['slaughterhouse', 'slaugtherhouse', 'abattoir', 'slaughter', 'municipal abattoir']
	},
	{
		officeId: 'solo-parent',
		routeDir: 'Solo-Parent',
		charterSlug: null,
		deptDefaultsKey: 'Solo-Parent',
		contentModule: null,
		layoutTemplate: 'sister',
		displayName: 'Solo Parent Affairs Office',
		aliases: ['solo-parent', 'solo parent', 'soloparent']
	},
	{
		officeId: 'tame',
		routeDir: 'TAME',
		charterSlug: null,
		deptDefaultsKey: 'TAME',
		contentModule: null,
		layoutTemplate: 'sister',
		displayName: 'Tanauan Association of Municipal Employees',
		aliases: ['tame']
	},
	{
		officeId: 'tourism',
		routeDir: 'Tourism',
		charterSlug: null,
		deptDefaultsKey: 'Tourism',
		contentModule: 'visitors',
		layoutTemplate: 'sister',
		displayName: 'Municipal Tourism Office',
		aliases: ['tourism', 'visitors', 'municipal tourism office']
	},
	{
		officeId: 'treasurer',
		routeDir: 'Treasurer',
		charterSlug: 'treasurer',
		deptDefaultsKey: 'Treasurer',
		contentModule: 'treasurer',
		layoutTemplate: 'sister',
		displayName: "Municipal Treasurer's Office",
		aliases: ['treasurer', 'mto', "treasurer's office", 'municipal treasurers office']
	},
	{
		officeId: 'vice-mayor',
		routeDir: 'Vice-Mayors-Office',
		charterSlug: null,
		deptDefaultsKey: 'Vice-Mayors-Office',
		contentModule: 'council',
		layoutTemplate: 'sister',
		displayName: "Office of the Vice Mayor",
		aliases: ['vice-mayors-office', 'vice-mayor', 'vice mayor', "vice mayor's office", 'ovm']
	}
];

/**
 * All 39 route directories under src/routes/(app)/Departments/.
 * `MAO` is an alias route that shares `municipal-administrator`.
 */
export const ALL_DEPARTMENT_ROUTE_DIRS = [
	...CANONICAL_OFFICES.map((o) => o.routeDir),
	'MAO'
].sort((a, b) => a.localeCompare(b));

export function slugifyKey(input) {
	return String(input || '')
		.trim()
		.toLowerCase()
		.replace(/['’]/g, '')
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/(^-|-$)/g, '');
}

const BY_ID = new Map();
const BY_ALIAS = new Map();
const BY_CHARTER = new Map();

for (const office of CANONICAL_OFFICES) {
	BY_ID.set(office.officeId, office);
	BY_ALIAS.set(slugifyKey(office.officeId), office);
	BY_ALIAS.set(slugifyKey(office.routeDir), office);
	if (office.deptDefaultsKey) BY_ALIAS.set(slugifyKey(office.deptDefaultsKey), office);
	if (office.displayName) BY_ALIAS.set(slugifyKey(office.displayName), office);
	if (office.charterSlug) {
		BY_CHARTER.set(slugifyKey(office.charterSlug), office);
		BY_ALIAS.set(slugifyKey(office.charterSlug), office);
	}
	for (const alias of office.aliases) {
		BY_ALIAS.set(slugifyKey(alias), office);
	}
}

/**
 * Resolves any office slug, directory name, display name, typo route, or charter slug
 * to its canonical immutable `officeId`. Returns `null` if unknown.
 */
export function normalizeOfficeId(input) {
	const slug = slugifyKey(input);
	if (!slug) return null;
	const match = BY_ALIAS.get(slug);
	return match ? match.officeId : null;
}

export function getOfficeMeta(input) {
	const id = normalizeOfficeId(input);
	return id ? BY_ID.get(id) ?? null : null;
}

export function getOfficeMetaByCharterSlug(charterSlug) {
	const slug = slugifyKey(charterSlug);
	return BY_CHARTER.get(slug) ?? null;
}

export function isValidOfficeId(id) {
	return typeof id === 'string' && BY_ID.has(id);
}
