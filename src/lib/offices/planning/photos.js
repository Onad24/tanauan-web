// Aerial photos from the municipality, and line drawings traced from those same photos.
const files = import.meta.glob('./photos/*', { eager: true, query: '?url', import: 'default' });
const at = (name) => files[`./photos/${name}`];

export function photo(name) {
	const set = (type) => `${at(`${name}-small.${type}`)} 720w, ${at(`${name}.${type}`)} 1400w`;
	return {
		avif: set('avif'),
		webp: set('webp'),
		src: at(`${name}.webp`),
		drawing: at(`${name}-drawing.avif`)
	};
}
export const landUseMaps = [at('map-2024.webp'), at('map-2034.webp')];
export const portrait = (name) => ({
	avif: at(`staff-${name}.avif`),
	webp: at(`staff-${name}.webp`)
});
