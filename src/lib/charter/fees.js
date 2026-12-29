// The locational clearance fee table of the Planning Office's charter
export const fees = [
	{
		name: 'Single residential structure, attached or detached',
		tiers: [
			{ range: '₱100,000 and below', fee: '₱240' },
			{ range: 'Over ₱100,000 to ₱200,000', fee: '₱480' },
			{ range: 'Over ₱200,000', fee: '₱600 + (1/10 of 1% in excess of ₱200,000)' }
		]
	},
	{
		name: 'Apartments and townhouses',
		tiers: [
			{ range: '₱500,000 and below', fee: '₱1,200' },
			{ range: 'Over ₱500,000 to ₱2 Million', fee: '₱1,800' },
			{
				range: 'Over ₱2 Million',
				fee: '₱3,000 + (1/10 of 1% of cost in excess of ₱2M regardless of number of doors)'
			}
		]
	},
	{
		name: 'Dormitories',
		tiers: [
			{ range: '₱2 Million and below', fee: '₱3,000' },
			{
				range: 'Over ₱2 Million',
				fee: '₱3,000 + (1/10 of 1% of cost in excess of ₱2M regardless of number of doors)'
			}
		]
	},
	{
		name: 'Institutional projects',
		tiers: [
			{ range: 'Below ₱2 Million', fee: '₱2,400' },
			{ range: 'Over ₱2 Million', fee: '₱2,400 + (1/10 of 1% of cost in excess of ₱2M)' }
		]
	},
	{
		name: 'Commercial, industrial and agro-industrial projects',
		tiers: [
			{ range: 'Below ₱100,000', fee: '₱1,200' },
			{ range: 'Over ₱100,000 to ₱500,000', fee: '₱1,800' },
			{ range: 'Over ₱500,000 to ₱1 Million', fee: '₱2,400' },
			{ range: 'Over ₱1 Million to ₱2 Million', fee: '₱3,600' },
			{ range: 'Over ₱2 Million', fee: '₱6,000 + (1/10 of 1% of cost in excess of ₱2M)' }
		]
	},
	{
		name: 'Special uses and projects (gasoline station, cell site, slaughterhouse, treatment plant, cockpit, beach resort and others)',
		tiers: [
			{ range: 'Below ₱2 Million', fee: '₱6,000' },
			{ range: 'Over ₱2 Million', fee: '₱6,000 + (1/10 of 1% of cost in excess of ₱2M)' }
		]
	},
	{
		name: 'Alteration or expansion (affected areas and cost of expansion only)',
		tiers: [
			{ range: 'Same as original application', fee: 'Refer to respective category fees above' }
		]
	},
	{
		name: 'Zoning certification fee',
		tiers: [{ range: 'Per hectare or portion of it', fee: '₱500' }]
	}
];
