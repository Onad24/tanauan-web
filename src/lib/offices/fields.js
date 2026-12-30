/** Which field of the seal an office page stands on. The rest use the white of the ring. */
const FIELDS = {
	sky: [
		'Mayors-Office',
		'Vice-Mayors-Office',
		'Municipal-Administrator',
		'MAO',
		'Sangguniang-Bayan',
		'Legislative Staff',
		'Civil Registrar',
		'Planning',
		'Engineering',
		'IT',
		'Tourism'
	],
	gold: [
		'Treasurer',
		'Accounting',
		'Budget',
		'Assessors',
		'Licensing',
		'Economic Enterprise',
		'Market',
		'Procurement',
		'GSO',
		'MPCO'
	],
	leaf: [
		'Agriculture',
		'MENRO',
		'Health Office',
		'Dental',
		'Sanitation',
		'PhilHealth',
		'Slaugtherhouse'
	],
	red: ['MDRRMO']
};

export const fieldOf = (dept) =>
	Object.keys(FIELDS).find((field) => FIELDS[field].includes(dept)) ?? 'ring';
