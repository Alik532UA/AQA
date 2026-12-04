// @vitest-environment node
import { describe, it, expect, beforeEach } from 'vitest';
import { sessionStore, storage, STORAGE_PREFIX } from './storage.js';

describe('Safe Storage Facade (STORAGE-NAMESPACE-v10)', () => {
	const mockStore: Record<string, string> = {};
	const mockSessionStore: Record<string, string> = {};

	beforeEach(() => {
		for (const key of Object.keys(mockStore)) {
			delete mockStore[key];
		}
		for (const key of Object.keys(mockSessionStore)) {
			delete mockSessionStore[key];
		}
		// Mock window and localStorage
		(globalThis as unknown as { window: unknown }).window = {
			localStorage: {
				getItem: (key: string) => mockStore[key] ?? null,
				setItem: (key: string, val: string) => {
					mockStore[key] = val;
				},
				removeItem: (key: string) => {
					delete mockStore[key];
				},
				get length() {
					return Object.keys(mockStore).length;
				},
				key: (i: number) => Object.keys(mockStore)[i] ?? null
			},
			sessionStorage: {
				getItem: (key: string) => mockSessionStore[key] ?? null,
				setItem: (key: string, val: string) => {
					mockSessionStore[key] = val;
				},
				removeItem: (key: string) => {
					delete mockSessionStore[key];
				},
				get length() {
					return Object.keys(mockSessionStore).length;
				},
				key: (i: number) => Object.keys(mockSessionStore)[i] ?? null
			}
		};
	});

	it('префікс сховища є унікальним і закінчується на підкреслення', () => {
		expect(STORAGE_PREFIX).toBe(import.meta.env.DEV ? 'aqa-dev_' : 'aqa_');
		expect(STORAGE_PREFIX.endsWith('_')).toBe(true);
	});

	it('записує та зчитує ключі виключно з префіксом aqa_', () => {
		storage.set('active_category', 'automation');
		expect(mockStore[`${STORAGE_PREFIX}active_category`]).toBe('automation');
		expect(storage.get('active_category')).toBe('automation');
	});

	it('серіалізує та десеріалізує JSON обʼєкти з безпечним fallback', () => {
		storage.setJSON('settings', { zoom: 1.2 });
		const isSettings = (value: unknown): value is { zoom: number } =>
			typeof value === 'object' &&
			value !== null &&
			'zoom' in value &&
			typeof value.zoom === 'number';
		expect(storage.getJSON('settings', { zoom: 1.0 }, isSettings)).toEqual({ zoom: 1.2 });
		expect(storage.getJSON('unknown_key', { zoom: 1.0 }, isSettings)).toEqual({ zoom: 1.0 });
	});

	it('clear() очищує лише ключі з власним префіксом, не чіпаючи чужі', () => {
		mockStore['foreign_app_key'] = 'secret';
		storage.set('my_pref', 'dark');

		expect(storage.clear()).toBe(1);

		expect(mockStore[`${STORAGE_PREFIX}my_pref`]).toBeUndefined();
		expect(mockStore['foreign_app_key']).toBe('secret');
	});

	it('sessionStore prefixes session keys with the same environment namespace', () => {
		expect(sessionStore.set('chunk_reload', '1')).toBe(true);
		expect(mockSessionStore[`${STORAGE_PREFIX}chunk_reload`]).toBe('1');
		expect(sessionStore.get('chunk_reload')).toBe('1');
	});

	it('does not access storage during SSR', () => {
		(globalThis as unknown as { window: undefined }).window = undefined;

		expect(storage.get('active_category')).toBeNull();
		expect(storage.set('active_category', 'automation')).toBe(false);
	});
});
