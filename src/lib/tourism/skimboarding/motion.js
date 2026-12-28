import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const prefersStill = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Slanted heading that widens as it is scrolled into view, like a board picking up speed. */
export function stretch(node, to = '110%') {
	if (prefersStill()) return {};
	const tween = gsap.fromTo(
		node,
		{ '--w': '50%' },
		{
			'--w': to,
			ease: 'none',
			scrollTrigger: { trigger: node, start: 'top bottom', end: 'top 40%', scrub: 0.3 }
		}
	);
	return {
		destroy() {
			tween.scrollTrigger?.kill();
			tween.kill();
		}
	};
}
