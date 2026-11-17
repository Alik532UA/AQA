import { describe, it, expect } from 'vitest';
import { glossaryData } from './glossary.js';

describe('Glossary Data Integrity', () => {
	it('містить щонайменше 25 детально розписаних технічних термінів', () => {
		const termKeys = Object.keys(glossaryData);
		expect(termKeys.length).toBeGreaterThanOrEqual(25);
	});

	it('кожен термін має унікальний id, валідну категорію, що це та як працює', () => {
		for (const [key, term] of Object.entries(glossaryData)) {
			expect(term.id).toBe(key);
			expect(term.name).toBeTruthy();
			expect(term.category).toBeTruthy();
			expect(term.whatIsIt.trim().length).toBeGreaterThan(15);
			expect(term.howItWorks.trim().length).toBeGreaterThan(25);
		}
	});

	it('містить обовʼязкові ключові інструменти зі специфікації користувача', () => {
		const required = [
			'selenium',
			'playwright',
			'appium',
			'winappdriver',
			'flutter',
			'codemagic',
			'firebase',
			'postgresql',
			'hasura',
			'csharp',
			'java',
			'typescript',
			'claude_code',
			'antigravity',
			'race_conditions',
			'memory_leaks'
		];

		for (const req of required) {
			expect(
				glossaryData[req],
				`Термін ${req} повинен бути присутнім у glossaryData`
			).toBeDefined();
		}
	});
});
