const STYLE =
	'body{font:13px/1.5 Arial,sans-serif;color:#181d39;margin:12mm}h1{font-size:23px;line-height:1.2;margin:0 0 4px}h2{font-size:15px;margin:18px 0 6px;padding-top:12px;border-top:1px solid #aaa}p{margin:0 0 6px}li{display:flex;gap:10px;padding:5px 0;break-inside:avoid}ul{margin:0;padding:0}i{flex:none;box-sizing:border-box;width:16px;height:16px;border:1.5px solid;border-radius:3px;font:bold 12px/13px Arial;text-align:center}.stop i{width:26px;height:26px;border-radius:50%;line-height:23px}small{display:block;font-size:12px;color:#444}';

/** Prints one slip on its own clean page. Phones and computers can save that page as a PDF. */
export function printSlip(service, office, slip) {
	const sheet = document.createElement('iframe');
	sheet.style.cssText = 'position:fixed;width:0;height:0;border:0;visibility:hidden';
	sheet.title = 'Slip to print';
	document.body.append(sheet);
	const page = sheet.contentDocument;
	page.title = service.name;
	const add = (parent, tag, text = '', name = '') => {
		const node = page.createElement(tag);
		node.textContent = text;
		if (name) node.className = name;
		return parent.appendChild(node);
	};
	const row = (list, mark, text, small, name) => {
		const item = add(list, 'li', '', name);
		add(item, 'i', mark);
		const words = add(item, 'span', text);
		if (small) add(words, 'small', small);
	};
	add(page.head, 'style', STYLE);
	add(page.body, 'h1', service.name);
	add(page.body, 'p', office.place);
	const time = service.fullTime ?? service.time;
	const fee = service.fullFee ?? service.fee;
	if (time) add(page.body, 'p', `Time: ${time}`);
	if (fee) add(page.body, 'p', `Fee: ${fee}`);
	if (service.papers.length) {
		add(page.body, 'h2', 'What to bring');
		const list = add(page.body, 'ul');
		service.papers.forEach((paper, i) =>
			row(list, slip.papers.includes(i) ? '✓' : '', paper.text, paper.from)
		);
	}
	add(page.body, 'h2', 'Your route');
	const route = add(page.body, 'ul');
	service.steps.forEach((step, i) =>
		row(
			route,
			slip.stamps[i] ? '✓' : String(i + 1),
			step.you,
			[step.at, step.time, step.fee].filter(Boolean).join(', '),
			'stop'
		)
	);
	add(page.body, 'h2', service.source ?? "From the Citizen's Charter of Tanauan, Leyte");
	sheet.contentWindow.addEventListener('afterprint', () => sheet.remove());
	sheet.contentWindow.focus();
	sheet.contentWindow.print();
}
