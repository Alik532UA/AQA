// @vitest-environment node
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';

const read = (file: string) => readFileSync(`src/routes/${file}`, 'utf8').replace(/\r\n/g, '\n');

describe('Сторінка помилки', () => {
	it('повертає до дашборду під /AQA, а не в корінь спільного домену', () => {
		expect(read('+error.svelte')).toContain("href={resolve('/')}");
		expect(read('+error.svelte')).not.toMatch(/href="\//);
	});
});

describe('Посилання «Перейти до вмісту» (A11Y-SKIP-LINK)', () => {
	const markup = read('+layout.svelte')
		.split('</svelte:head>')[1]
		.replace(/<!--[\s\S]*?-->/g, '')
		.trim();
	const link = markup.slice(0, markup.indexOf('</a>'));

	it('стоїть першим елементом сторінки, перед вмістом', () => {
		expect(link).toMatch(/^<a\s+href="#main-content"/);
	});

	it('не потрапляє на папір, навіть коли було у фокусі', () => {
		expect(link).toMatch(/class="no-print /);
		expect(read('layout.css')).toMatch(
			/@media print[\s\S]*\.no-print\s*\{\s*display: none !important;/
		);
	});

	it.each(['+page.svelte', '+error.svelte'])('ціль у %s приймає фокус', (file) => {
		expect(read(file)).toMatch(/<main\s+id="main-content"\s+tabindex="-1"/);
	});
});
