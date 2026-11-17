import { describe, it, expect } from 'vitest';
import {
	computePopoverCoords,
	type TargetRect,
	type ViewportDimensions
} from './popoverPosition.js';

describe('computePopoverCoords - Anti-Overlap & Viewport Constraint Canon', () => {
	const viewport: ViewportDimensions = {
		innerWidth: 1200,
		innerHeight: 800
	};

	it('НІКОЛИ НЕ перекриває слово коли слово зверху (розміщення знизу)', () => {
		// Target at top of card (like in User Image 2)
		const targetRect: TargetRect = {
			top: 220,
			bottom: 240,
			left: 100,
			right: 250,
			width: 150,
			height: 20
		};

		const result = computePopoverCoords(targetRect, viewport, { gap: 10, margin: 12 });

		expect(result.placement).toBe('below');
		expect(result.top).toBeDefined();
		// Top of popover must be strictly > bottom of target
		expect(result.top!).toBeGreaterThanOrEqual(targetRect.bottom + 10);
		// Bottom boundary of popover must never exceed viewport height - margin
		expect(result.top! + result.maxHeight).toBeLessThanOrEqual(viewport.innerHeight - 12);
	});

	it('НІКОЛИ НЕ перекриває слово коли слово знизу (розміщення зверху)', () => {
		// Target at bottom of card (like in User Image 1)
		const targetRect: TargetRect = {
			top: 560,
			bottom: 580,
			left: 450,
			right: 550,
			width: 100,
			height: 20
		};

		const result = computePopoverCoords(targetRect, viewport, { gap: 10, margin: 12 });

		expect(result.placement).toBe('above');
		expect(result.bottom).toBeDefined();

		// In screen coordinates: bottom edge of popover is at viewport.innerHeight - result.bottom
		const popoverBottomY = viewport.innerHeight - result.bottom!;
		// Bottom edge of popover must be strictly <= top of target - 10
		expect(popoverBottomY).toBeLessThanOrEqual(targetRect.top - 10);
		// Top edge of popover must never be less than margin (12px)
		const popoverTopY = popoverBottomY - result.maxHeight;
		expect(popoverTopY).toBeGreaterThanOrEqual(12);
	});

	it('НІКОЛИ НЕ виходить за горизонтальні межі екрану (навіть біля крайніх лівих/правих країв)', () => {
		// Target at the extreme left (x = 5)
		const leftTarget: TargetRect = {
			top: 300,
			bottom: 320,
			left: 5,
			right: 45,
			width: 40,
			height: 20
		};

		const leftResult = computePopoverCoords(leftTarget, viewport, { margin: 12 });
		expect(leftResult.left).toBeGreaterThanOrEqual(12);
		expect(leftResult.left + leftResult.width).toBeLessThanOrEqual(viewport.innerWidth - 12);

		// Target at the extreme right (x = 1180)
		const rightTarget: TargetRect = {
			top: 300,
			bottom: 320,
			left: 1150,
			right: 1195,
			width: 45,
			height: 20
		};

		const rightResult = computePopoverCoords(rightTarget, viewport, { margin: 12 });
		expect(rightResult.left).toBeGreaterThanOrEqual(12);
		expect(rightResult.left + rightResult.width).toBeLessThanOrEqual(viewport.innerWidth - 12);
	});

	it('на маленьких екранах адаптує ширину та max-height і не ламається', () => {
		const smallViewport: ViewportDimensions = {
			innerWidth: 360,
			innerHeight: 500
		};

		const targetRect: TargetRect = {
			top: 200,
			bottom: 220,
			left: 20,
			right: 120,
			width: 100,
			height: 20
		};

		const result = computePopoverCoords(targetRect, smallViewport, { margin: 10, gap: 8 });

		expect(result.left).toBeGreaterThanOrEqual(10);
		expect(result.left + result.width).toBeLessThanOrEqual(360 - 10);
		expect(result.maxHeight).toBeGreaterThanOrEqual(80);
	});

	it('генерує валідний styleString з відповідним top/bottom та max-height', () => {
		const targetRect: TargetRect = {
			top: 100,
			bottom: 120,
			left: 300,
			right: 400,
			width: 100,
			height: 20
		};

		const result = computePopoverCoords(targetRect, viewport);
		expect(result.styleString).toContain('top: 130px');
		expect(result.styleString).toContain('bottom: auto');
		expect(result.styleString).toContain(`width: ${result.width}px`);
		expect(result.styleString).toContain(`max-height: ${result.maxHeight}px`);
	});
});
