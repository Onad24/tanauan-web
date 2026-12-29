// The PhilHealth desk belongs to the Health Office, so its service and staff come from there
import { health } from '../health/content.js';

const programs = [health.needs]
	.flat()
	.flatMap((n) => n.programs)
	.filter((p) => p.id === 'philhealth');
export const philhealth = {
	...health,
	key: 'philhealth',
	needs: [{ id: 'ask', programs: programs.slice(0, 1) }]
};
export const people = programs[0].staff;
