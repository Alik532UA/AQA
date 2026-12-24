// @vitest-environment node
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { render } from 'svelte/server';
import PrintBooklet from './PrintBooklet.svelte';
import { buildBookletContents } from '#lib/data/bookletContents';
import { slidesData, type Slide } from '#lib/data/slidesData';

const slide = (id: string, category: Slide['category'], menuTitle: string): Slide => ({
	id,
	category,
	menuTitle,
	layout: 'grid-1',
	cards: [{ title: 'Картка' }]
});

/** Пункти змісту з готової розмітки: [номер, назва]. */
function renderedContents(slides: Slide[]): [number, string][] {
	const { body } = render(PrintBooklet, { props: { slides } });
	const contents = body.slice(0, body.indexOf('<header'));
	return [...contents.matchAll(/<li value="(\d+)">([^<]*)<\/li>/g)].map((m) => [
		Number(m[1]),
		m[2].replace(/&lt;/g, '<').replace(/&amp;/g, '&')
	]);
}

describe('Кольори буклету на папері', () => {
	it('перебивають світлі екранні кольори карток', () => {
		const source = readFileSync('src/lib/components/PrintBooklet.svelte', 'utf8');
		const print = source.slice(source.indexOf('@media print'));
		expect(print).toMatch(/\.print-card-content :global\(\*\) \{\s*color: #1e293b !important;/);
	});
});

describe('Зміст друкованого буклету', () => {
	it('перелічує кожен слайд один раз, у порядку сторінок і з його назвою', () => {
		expect(renderedContents(slidesData)).toEqual(slidesData.map((s, i) => [i + 1, s.menuTitle]));
	});

	it('підхоплює новий слайд і нумерує його так само, як шапка сторінки', () => {
		const slides = [
			slide('m1', 'M', 'Перший'),
			slide('a1', 'A', 'Другий'),
			slide('m2', 'M', 'Третій')
		];
		expect(buildBookletContents(slides)).toEqual([
			{
				category: 'M',
				entries: [
					{ number: 1, title: 'Перший' },
					{ number: 3, title: 'Третій' }
				]
			},
			{ category: 'A', entries: [{ number: 2, title: 'Другий' }] }
		]);
		const { body } = render(PrintBooklet, { props: { slides } });
		expect(body).toContain('Слайд 3 з 3');
	});
});
