/**
 * Holiday themes for the homepage. They turn on and off by the date in Tanauan.
 * Add ?theme= and a name below (or "everyday") to the address to preview one.
 *
 * `opensAt` is the scene the hero starts with, `effect` what moves in it, and `trim` what hangs
 * on the edges of the sections, in `colors`. The photos are in day.js and the page colors in
 * the homepage's styles.
 */
export const themes = {
	christmas: {
		label: 'Christmas',
		greeting: 'Maupay nga Pasko,',
		opensAt: 'dusk',
		effect: 'lanterns',
		trim: 'lights'
	},
	newyear: {
		label: 'New Year',
		greeting: 'Mainuswagon nga Bag-o nga Tuig,',
		opensAt: 'night',
		effect: 'fireworks',
		trim: 'lights'
	},
	holyweek: {
		label: 'Holy Week',
		greeting: 'Semana Santa ha',
		opensAt: 'dusk',
		effect: 'procession',
		trim: 'palm',
		colors: ['#5c8a3a', '#7fa650', '#a9bd62']
	},
	independence: {
		label: 'Independence Day',
		greeting: 'Maupay nga Adlaw han Kagawasan,',
		opensAt: 'day',
		effect: 'rays',
		trim: 'pennants',
		// Plain colors: the law does not allow the flag itself as a decoration
		colors: ['#1b4fc4', '#f7c531', '#d3202f', '#ffffff']
	},
	pasaka: {
		label: 'Pasaka Festival',
		greeting: 'Maupay nga Fiesta,',
		opensAt: 'day',
		effect: 'confetti',
		trim: 'pennants',
		colors: ['#f0167c', '#ffc61a', '#16c7f2', '#9bd42e', '#1b2bd0']
	},
	undas: {
		label: 'Undas',
		greeting: 'Undas ha',
		opensAt: 'night',
		effect: 'candles',
		trim: 'candles'
	},
	yolanda: {
		label: 'Yolanda remembrance',
		greeting: 'Remembering Yolanda,',
		opensAt: 'night',
		effect: 'candles',
		trim: 'candles'
	}
};

const DAY = 86400000;

/** Year, month (1 to 12), day and minutes past midnight in Tanauan. */
function manilaDate(date) {
	const local = new Date(date.getTime() + 8 * 3600 * 1000);
	return {
		year: local.getUTCFullYear(),
		month: local.getUTCMonth() + 1,
		day: local.getUTCDate(),
		minutes: local.getUTCHours() * 60 + local.getUTCMinutes()
	};
}

/** Easter Sunday of a year, as a UTC day (the standard Gregorian calculation). */
function easter(year) {
	const a = year % 19;
	const b = Math.floor(year / 100);
	const c = year % 100;
	const d =
		(19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
	const e = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - d - (c % 4)) % 7;
	const f = d + e - 7 * Math.floor((a + 11 * d + 22 * e) / 451) + 114;
	return Date.UTC(year, Math.floor(f / 31) - 1, (f % 31) + 1);
}

/** The theme for this address and date, or null on ordinary days. */
export function holidayAt(url, date = new Date()) {
	const asked = url?.searchParams.get('theme')?.toLowerCase();
	if (asked === 'everyday') return null;
	if (Object.hasOwn(themes, asked ?? '')) return asked;
	const { year, month, day } = manilaDate(date);
	const today = Date.UTC(year, month - 1, day);
	const within = (m1, d1, m2, d2) =>
		today >= Date.UTC(year, m1 - 1, d1) && today <= Date.UTC(year, m2 - 1, d2);
	if (within(1, 1, 1, 6) || within(12, 31, 12, 31)) return 'newyear';
	if (within(12, 1, 12, 30)) return 'christmas';
	if (today >= easter(year) - 7 * DAY && today <= easter(year)) return 'holyweek';
	if (within(6, 6, 6, 12)) return 'independence';
	if (within(8, 8, 8, 15)) return 'pasaka';
	if (within(10, 31, 11, 2)) return 'undas';
	if (within(11, 6, 11, 8)) return 'yolanda';
	return null;
}

const daysUntil = (target, today, label) => {
	const days = Math.round((target - today) / DAY);
	return { digits: String(days), unit: days === 1 ? 'day' : 'days', label };
};

/** What the hero shows in place of the clock before the visitor starts scrolling. */
export function countdown(theme, date = new Date()) {
	const { year, month, day, minutes } = manilaDate(date);
	const today = Date.UTC(year, month - 1, day);
	// The next time a date comes around, today included
	const next = (m, d) => {
		const target = Date.UTC(year, m - 1, d);
		return target >= today ? target : Date.UTC(year + 1, m - 1, d);
	};

	if (theme === 'newyear') {
		if (month === 12 && day === 31) {
			const left = 1440 - minutes;
			return {
				digits: `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`,
				unit: 'left',
				label: `Hours and minutes until ${year + 1}`
			};
		}
		return {
			digits: String(month === 12 ? year + 1 : year),
			unit: '',
			label: 'A new year in Tanauan'
		};
	}
	if (theme === 'holyweek') {
		const sunday = easter(year) >= today ? easter(year) : easter(year + 1);
		return sunday === today
			? {
					digits: String(new Date(today).getUTCDate()),
					unit: monthName(today),
					label: 'Easter Sunday'
				}
			: daysUntil(sunday, today, 'until Easter Sunday');
	}
	if (theme === 'independence') {
		return month === 6 && day === 12
			? { digits: '12', unit: 'June', label: 'Independence Day' }
			: daysUntil(next(6, 12), today, 'until Independence Day');
	}
	if (theme === 'pasaka') {
		return month === 8 && day === 15
			? { digits: '15', unit: 'Aug', label: 'Pasaka Festival, today' }
			: daysUntil(next(8, 15), today, 'until the Pasaka Festival');
	}
	if (theme === 'undas') {
		return { digits: '1–2', unit: 'Nov', label: "All Saints' Day and All Souls' Day" };
	}
	if (theme === 'yolanda') {
		// Counts the anniversary of this year from November, and the last one before that
		const years = year - 2013 - (month < 11 ? 1 : 0);
		return { digits: String(years), unit: 'years', label: 'since November 8, 2013' };
	}
	if (month === 12 && day === 25) return { digits: '25', unit: 'Dec', label: 'Christmas Day' };
	return month === 12 && day > 25
		? daysUntil(Date.UTC(year + 1, 0, 1), today, 'until the New Year')
		: daysUntil(next(12, 25), today, 'until Christmas');
}

function monthName(day) {
	return new Date(day).toLocaleString('en', { month: 'short', timeZone: 'UTC' });
}
