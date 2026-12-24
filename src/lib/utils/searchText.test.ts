import { describe, it, expect } from 'vitest';
import { highlightHtml, htmlToText } from './searchText.js';
import { slidesData } from '../data/slidesData.js';

const marks = (html: string) => [...html.matchAll(/<mark[^>]*>(.*?)<\/mark>/gs)].map((m) => m[1]);
const unmark = (html: string) => html.replace(/<\/?mark[^>]*>/g, '');

describe('htmlToText', () => {
	it('лишає видимий текст без тегів, класів і сутностей', () => {
		expect(
			htmlToText('<p class="text-cyan-300">List&lt;<strong>str</strong>ing&gt; &amp;&amp;</p>')
		).toBe('List<string> &&');
	});

	it('не склеює слова з сусідніх блоків', () => {
		expect(htmlToText('<li>Smoke</li><li>Sanity</li>')).toBe('Smoke Sanity');
	});

	it('розкодовує подвійно екрановане лише один раз', () => {
		expect(htmlToText('&amp;lt;')).toBe('&lt;');
	});
});

describe('highlightHtml', () => {
	it('не ламає сутності та теги', () => {
		const html = '<code class="amp">&amp;&amp; amp</code>';
		expect(marks(highlightHtml(html, 'amp'))).toEqual(['amp']);
		expect(unmark(highlightHtml(html, 'amp'))).toBe(html);
		expect(highlightHtml('<p class="x">a</p>', 'class')).toBe('<p class="x">a</p>');
	});

	it('знаходить символи, які в HTML записані сутностями', () => {
		expect(marks(highlightHtml('List&lt;T&gt; і a && b', 'list<t>'))).toEqual(['List&lt;T&gt;']);
		expect(marks(highlightHtml('a &amp;&amp; b, c && d &lt; e', '&&'))).toEqual([
			'&amp;&amp;',
			'&&'
		]);
	});

	it('підсвічує слово перед стрілкою =>', () => {
		expect(marks(highlightHtml('<code>user => user.Id</code>', 'user'))).toEqual(['user', 'user']);
	});

	it.each(['a', 'amp', 'lt', '&', '<', ';', 'strong', '.*', 'List<'])(
		'запит «%s» не змінює розмітку жодного слайда',
		(query) => {
			for (const card of slidesData.flatMap((s) => s.cards)) {
				const html = card.contentHtml ?? '';
				expect(unmark(highlightHtml(html, query))).toBe(html);
			}
		}
	);
});
