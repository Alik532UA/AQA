import { describe, it, expect } from 'vitest';
import { shortcutKey } from './shortcutKey.js';

describe('shortcutKey', () => {
	it.each([
		['и', 'KeyB', 'b'],
		['а', 'KeyF', 'f'],
		['х', 'BracketLeft', '['],
		['ї', 'BracketRight', ']'],
		['B', 'KeyB', 'b'],
		['[', 'BracketLeft', '['],
		// Dvorak: літера важливіша за місце клавіші
		['x', 'KeyB', 'x'],
		['ArrowRight', 'ArrowRight', 'ArrowRight'],
		[' ', 'Space', ' '],
		['Escape', 'Escape', 'Escape']
	])('«%s» (%s) → «%s»', (key, code, expected) => {
		expect(shortcutKey({ key, code })).toBe(expected);
	});
});
