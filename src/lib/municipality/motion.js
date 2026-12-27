import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const prefersStill = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Run an animation unless the visitor asked for reduced motion, and clean it up after. */
function animate(create) {
	if (prefersStill()) return {};
	const tween = create();
	return {
		destroy() {
			tween.scrollTrigger?.kill();
			tween.kill();
		}
	};
}

/** Header photo: falls behind the text by `amount` of the header's height. */
export function parallax(node, amount = 0.3) {
	const frame = node.parentElement;
	return animate(() =>
		gsap.to(node, {
			y: () => frame.offsetHeight * amount,
			ease: 'none',
			scrollTrigger: {
				trigger: frame,
				start: 'top top',
				end: 'bottom top',
				scrub: true,
				invalidateOnRefresh: true
			}
		})
	);
}

/** Photo drifting inside its frame. Pair with the `photo-drift` class, which adds the spare height. */
export function drift(node) {
	return animate(() =>
		gsap.fromTo(
			node,
			{ yPercent: -11 },
			{
				yPercent: 11,
				ease: 'none',
				scrollTrigger: {
					trigger: node.parentElement,
					start: 'top bottom',
					end: 'bottom top',
					scrub: true
				}
			}
		)
	);
}

/** Bars grow from their baseline the first time they are seen. */
export function grow(node, axis = 'x') {
	return animate(() =>
		gsap.from(node, {
			[axis === 'x' ? 'scaleX' : 'scaleY']: 0,
			transformOrigin: axis === 'x' ? 'left' : 'bottom',
			duration: 1,
			ease: 'power3.out',
			scrollTrigger: { trigger: node, start: 'top 92%' }
		})
	);
}

/** Each `.word` inside lights up as the reader scrolls past. */
export function readAlong(node) {
	return animate(() =>
		gsap.from(node.querySelectorAll('.word'), {
			opacity: 0.2,
			stagger: 0.1,
			ease: 'none',
			scrollTrigger: { trigger: node, start: 'top 82%', end: 'bottom 55%', scrub: 0.4 }
		})
	);
}
