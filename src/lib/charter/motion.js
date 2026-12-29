import { cubicOut } from 'svelte/easing';
import { prefersReducedMotion } from 'svelte/motion';

const calm = () => prefersReducedMotion.current;
export const time = (ms) => (calm() ? 0 : ms);

/** A new slip feeds out of the printer in small jerks */
export function feed(node, { duration = 720 } = {}) {
	return {
		duration: time(duration),
		css: (t) => {
			const step = Math.min(1, Math.ceil(t * 14) / 14);
			return `clip-path: inset(0 0 ${(1 - step) * 100}% 0); transform: translateY(${(step - 1) * 18}px)`;
		}
	};
}
/** The old slip is torn off and falls */
export function tear(node, { duration = 380 } = {}) {
	return {
		duration: time(duration),
		easing: cubicOut,
		css: (t, u) =>
			`position: absolute; inset: 0 0 auto; z-index: 2; pointer-events: none; opacity: ${t}; transform-origin: 0 0; transform: translateY(${u * 90}px) rotate(${u * 5}deg)`
	};
}
