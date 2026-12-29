// The burial permit is an Engineering Office service, so its fees and papers stay in one place
import { engineering } from '../engineering/content.js';

const burial = engineering.needs.flatMap((n) => n.programs).find((p) => p.id === 'burial');
export const cemetery = {
	...engineering,
	key: 'cemetery',
	source: 'From the Municipal Engineering Office of Tanauan, Leyte',
	needs: [{ id: 'ask', programs: [burial] }]
};
export const plots = burial.who.options.map(([id, name]) => ({ id, name, ...burial.by[id] }));
