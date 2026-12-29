const DAY = 86400000;
export const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

/** Today in Tanauan as a plain day at midnight UTC, so no time zone can shift it */
export const today = () =>
	Date.parse(new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Manila' }));
export const weekday = (time) => new Date(time).getUTCDay();

/** The next day, from today on, that falls on one of `days` (1 is Monday) */
export function nextDay({ days, third = false }, from = today()) {
	for (let time = from; ; time += DAY) {
		const date = new Date(time).getUTCDate();
		if (days.includes(weekday(time)) && (!third || (date > 14 && date < 22))) return time;
	}
}
export const sayDate = (time) =>
	new Date(time).toLocaleDateString('en-PH', {
		timeZone: 'UTC',
		weekday: 'long',
		month: 'long',
		day: 'numeric'
	});
