/**
 * Entrances for the Planning Office page. Everything is visible without scripts and
 * for people who asked for less motion; only what is still below the screen waits to enter.
 */
const EASE = 'cubic-bezier(0.2, 0.8, 0.25, 1)';
export const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Calls `run` once, when the element comes on screen or was already passed */
function once(node, run, margin = '-12%') {
	const watch = new IntersectionObserver(
		([entry]) => {
			if (!entry.isIntersecting && entry.boundingClientRect.top > 0) return;
			watch.disconnect();
			run();
		},
		{ rootMargin: `0px 0px ${margin} 0px` }
	);
	watch.observe(node);
	return { destroy: () => watch.disconnect() };
}

export function seen(node, run) {
	if (calm()) {
		run();
		return;
	}
	return once(node, run, '-22%');
}

const LOOKS = {
	rise: [
		{ opacity: 0, transform: 'translateY(2.2rem)' },
		{ opacity: 1, transform: 'none' }
	],
	// Drawn open from the left, like a plan being unrolled
	unroll: [{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0)' }],
	// Lifted up from behind an edge
	lift: [
		{ clipPath: 'inset(100% 0 0 0)', transform: 'translateY(12%)' },
		{ clipPath: 'inset(0)', transform: 'none' }
	]
};

/** The element, or everything inside it that matches `each`, enters one after the other */
export function enter(node, { look = 'rise', each = '', gap = 70, delay = 0, time = 700 } = {}) {
	if (calm()) return;
	const parts = each ? [...node.querySelectorAll(each)] : [node];
	const [from] = LOOKS[look];
	for (const part of parts) Object.assign(part.style, from);
	const clear = (part) => {
		for (const name of Object.keys(from)) part.style[name] = '';
	};
	return once(node, () => {
		parts.forEach((part, i) => {
			part
				.animate(LOOKS[look], {
					duration: time,
					delay: delay + Math.min(i * gap, 900),
					easing: EASE,
					fill: 'backwards'
				})
				.finished.catch(() => {});
			clear(part);
		});
	});
}

/** A heading whose words come up one by one. Only for text that never changes. */
export function words(node) {
	if (calm()) return;
	const list = node.textContent.trim().split(/\s+/);
	node.replaceChildren(
		...list.flatMap((word, i) => {
			const slot = document.createElement('span');
			slot.style.cssText =
				'display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:0.16em;margin-bottom:-0.16em';
			const text = slot.appendChild(document.createElement('span'));
			text.style.cssText = 'display:inline-block;transform:translateY(118%)';
			text.textContent = word;
			return i ? [' ', slot] : [slot];
		})
	);
	return once(node, () => {
		[...node.children].forEach((slot, i) => {
			const text = slot.firstElementChild;
			text.style.transform = '';
			text.animate([{ transform: 'translateY(118%) rotate(4deg)' }, { transform: 'none' }], {
				duration: 760,
				delay: Math.min(i * 55, 600),
				easing: EASE,
				fill: 'backwards'
			});
		});
	});
}
