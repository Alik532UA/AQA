import type { Slide } from './slidesData.ts';

export interface BookletEntry {
	/** Той самий номер, що у шапці сторінки буклету: «Слайд N з M». */
	number: number;
	title: string;
}

export interface BookletGroup {
	category: Slide['category'];
	entries: BookletEntry[];
}

/** Зміст друкованого буклету: будується зі слайдів, тож не може від них відстати. */
export function buildBookletContents(slides: Slide[]): BookletGroup[] {
	const groups: BookletGroup[] = [];
	slides.forEach((slide, idx) => {
		let group = groups.find((g) => g.category === slide.category);
		if (!group) {
			group = { category: slide.category, entries: [] };
			groups.push(group);
		}
		group.entries.push({ number: idx + 1, title: slide.menuTitle });
	});
	return groups;
}
