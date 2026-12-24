import { describe, it, expect } from 'vitest';
import { isVerticalKey, scrollStep } from './slideScroll.js';

const box = (scrollTop: number) => ({ scrollTop, scrollHeight: 1000, clientHeight: 400 });

describe('scrollStep', () => {
	it('прокручує вниз і вгору, поки є вміст', () => {
		expect(scrollStep('ArrowDown', box(0))).toBe(60);
		expect(scrollStep('PageDown', box(0))).toBe(360);
		expect(scrollStep('ArrowUp', box(600))).toBe(-60);
		expect(scrollStep('PageUp', box(600))).toBe(-360);
	});

	it('останній крок доходить рівно до краю', () => {
		expect(scrollStep('PageDown', box(500))).toBe(100);
		expect(scrollStep('PageUp', box(100))).toBe(-100);
	});

	it('на краю віддає клавішу гортанню', () => {
		expect(scrollStep('ArrowDown', box(600))).toBe(0);
		expect(scrollStep('PageDown', box(599.4))).toBe(0);
		expect(scrollStep('ArrowUp', box(0))).toBe(0);
	});

	it('слайд, що вміщується, гортається одразу', () => {
		const fits = { scrollTop: 0, scrollHeight: 400, clientHeight: 400 };
		expect(scrollStep('ArrowDown', fits)).toBe(0);
		expect(scrollStep('PageUp', fits)).toBe(0);
	});

	it('ліворуч, праворуч і пробіл не прокручують', () => {
		for (const key of ['ArrowLeft', 'ArrowRight', ' ']) {
			expect(isVerticalKey(key)).toBe(false);
			expect(scrollStep(key, box(0))).toBe(0);
		}
	});
});
