// @vitest-environment node
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';

// Розмітку читаємо текстом: рендер цих компонентів тягне тисячі іконок і триває хвилини.
const read = (file: string) => readFileSync(`src/lib/components/${file}`, 'utf8');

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
