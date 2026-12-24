// @vitest-environment node
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { slidesData } from '#lib/data/slidesData';

// Розмітку читаємо текстом: рендер цих компонентів тягне тисячі іконок і триває хвилини.
const read = (file: string) => readFileSync(`src/lib/components/${file}`, 'utf8');

describe('Бічне меню', () => {
	// Підписи меню свої, у даних слайдів їх немає, тож розмітка ручна. Тест стежить,
	// щоб новий, видалений чи переставлений слайд не розійшовся з меню.
	const nav = read('Sidebar.svelte').match(/<nav[\s\S]*<\/nav>/)?.[0] ?? '';
	const sections = nav.split(/activeCategory === '([A-Z])'/).slice(1);
	const menu: Record<string, string[]> = {};
	for (let i = 0; i < sections.length; i += 2) {
		menu[sections[i]] = [...sections[i + 1].matchAll(/handleSlideClick\('([^']+)'\)/g)].map(
			(m) => m[1]
		);
	}

	it('має кожен слайд рівно один раз, у своєму розділі й у порядку показу', () => {
		const expected: Record<string, string[]> = {};
		for (const slide of slidesData) (expected[slide.category] ??= []).push(slide.id);
		expect(menu).toEqual(expected);
	});

	it('підсвічує той самий слайд, який відкриває', () => {
		for (const button of nav.split('<button').slice(1)) {
			const opens = button.match(/handleSlideClick\('([^']+)'\)/)?.[1];
			expect(button.match(/activeSlideId ===\s*'([^']+)'/)?.[1]).toBe(opens);
		}
	});
});

describe('Доступність вмісту на екрані', () => {
	it('збільшений слайд можна прокрутити на будь-якій ширині', () => {
		const viewport = read('SlideView.svelte').match(/class="(slide-viewport[^"]*)"/)?.[1];
		expect(viewport).toContain('overflow-y-auto');
		expect(viewport).not.toContain('overflow-hidden');
	});

	it('сховане бічне меню не ловить фокус клавіатури', () => {
		const aside = read('Sidebar.svelte').match(/<aside[\s\S]*?\n>/)?.[0];
		expect(aside).toContain("'lg:-translate-x-full lg:invisible'");
		expect(aside).toContain("'lg:translate-x-0 lg:visible'");
		expect(aside).toContain("'translate-x-0 visible'");
		expect(aside).toContain("'-translate-x-full invisible'");
	});
});
