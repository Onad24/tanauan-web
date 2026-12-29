import { browser } from '$app/environment';

const KEY = 'charter-slips';

/** Ticked papers and stamped stops for each service. Kept on this device only. */
function start() {
	let saved = {};
	if (browser) {
		try {
			saved = JSON.parse(localStorage.getItem(KEY) ?? '{}') || {};
		} catch {
			// The slips still work when the browser blocks storage
		}
	}
	return saved;
}
export const slips = $state({ all: {}, ready: false });

export function openSlips() {
	if (slips.ready) return;
	slips.all = start();
	slips.ready = true;
}
const empty = { papers: [], stamps: [] };
export const slipFor = (id) => slips.all[id] ?? empty;

function save(id, slip) {
	if (slip.papers.length || slip.stamps.length) slips.all[id] = slip;
	else delete slips.all[id];
	try {
		localStorage.setItem(KEY, JSON.stringify(slips.all));
	} catch {
		// Nothing to do: progress lasts until the page closes
	}
}
export function tick(id, paper) {
	const { papers, stamps } = slipFor(id);
	save(id, {
		stamps,
		papers: papers.includes(paper) ? papers.filter((p) => p !== paper) : [...papers, paper]
	});
}
/** Stamps every stop up to this one, or takes the stamps off from this stop on */
export function stamp(id, stop) {
	const { papers, stamps } = slipFor(id);
	const today = new Date().toLocaleDateString('en-PH', { month: 'short', day: 'numeric' });
	const next = stamps.slice(0, stop);
	if (stop >= stamps.length) while (next.length <= stop) next.push(today);
	save(id, { papers, stamps: next });
}
export const clear = (id) => save(id, empty);
