export const kinds = {
	'local news': 'Local news',
	'abroad news': 'Abroad news',
	announcement: 'Announcement'
};

/** Posts copied from Facebook use lookalike bold letters. Plain ones can be searched and read aloud. */
const plain = (text) => (text ?? '').toString().normalize('NFKC').trim();

const MOVIE = /\.(mp4|webm|mov|m4v|ogv)(\?|$)/i;

/** Saved media can be a list, a JSON text, a comma list or objects from the uploader. */
function mediaOf(media) {
	let list = media ?? [];
	if (typeof list === 'string') {
		try {
			list = list.startsWith('[') ? JSON.parse(list) : list.split(',');
		} catch {
			list = list.split(',');
		}
	}
	return (Array.isArray(list) ? list : [list])
		.map((item) =>
			typeof item === 'object' && item
				? (item.url ?? item.downloadURL ?? item.src ?? item.path)
				: item
		)
		.filter(Boolean)
		.map((url) => url.toString().trim())
		.filter(Boolean)
		.map((url) => (/^(https?:|\/)/.test(url) ? url : `/${url}`));
}

const day = (date, options) =>
	Number.isNaN(date.getTime())
		? ''
		: date.toLocaleDateString('en-US', { timeZone: 'Asia/Manila', ...options });

/** Turns a saved post into what the page shows. */
export function readPost(post) {
	const date = new Date(post.date_added);
	const media = mediaOf(post.media);
	const kind = !post.type || post.type === 'news' ? 'local news' : post.type;
	return {
		id: post.id,
		title: plain(post.header) || 'Untitled post',
		text: plain(post.content),
		office: plain(post.department),
		kind,
		label: kinds[kind] ?? plain(post.type),
		link: /^https?:\/\//i.test(post.link ?? '') ? post.link : '',
		time: date.getTime() || 0,
		date: day(date, { month: 'long', day: 'numeric', year: 'numeric' }),
		month: day(date, { month: 'long', year: 'numeric' }),
		media: media.map((url) => ({ url, movie: MOVIE.test(url) })),
		photo: media.find((url) => !MOVIE.test(url)) ?? ''
	};
}
