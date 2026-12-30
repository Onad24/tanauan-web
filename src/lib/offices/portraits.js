/** Turns an office's bundled photo files into a lookup by staff id. Null when there is no portrait. */
export const portraits = (files) => (id) =>
	files[`./photos/${id}.webp`]
		? { avif: files[`./photos/${id}.avif`], webp: files[`./photos/${id}.webp`] }
		: null;
