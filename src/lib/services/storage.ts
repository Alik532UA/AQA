/**
 * Safe Storage Facade (STORAGE-NAMESPACE-v10 § 2 & § 5).
 * Захищений доступ до сховища з ізольованим префіксом aqa_.
 */
import { STORAGE_PREFIX } from './storagePrefix.js';

export { STORAGE_PREFIX };

function report(operation: string, key: string, error: unknown): void {
	console.warn(`[storage] ${operation} failed for "${key}"`, error);
}

function createStore(area: 'localStorage' | 'sessionStorage') {
	let available = true;

	function open(): Storage | null {
		if (typeof window === 'undefined' || !available) return null;
		try {
			return window[area];
		} catch (error) {
			available = false;
			report(`${area} access`, '*', error);
			return null;
		}
	}

	return {
		get(key: string): string | null {
			const s = open();
			if (!s) return null;
			try {
				return s.getItem(STORAGE_PREFIX + key);
			} catch (error) {
				report(`${area} read`, key, error);
				return null;
			}
		},

		set(key: string, value: string): boolean {
			const s = open();
			if (!s) return false;
			try {
				s.setItem(STORAGE_PREFIX + key, value);
				return true;
			} catch (error) {
				report(`${area} write`, key, error);
				return false;
			}
		},

		remove(key: string): boolean {
			const s = open();
			if (!s) return false;
			try {
				s.removeItem(STORAGE_PREFIX + key);
				return true;
			} catch (error) {
				report(`${area} remove`, key, error);
				return false;
			}
		},

		getJSON<T>(key: string, fallback: T, isValid: (value: unknown) => value is T): T {
			const raw = this.get(key);
			if (raw === null) return fallback;
			try {
				const value: unknown = JSON.parse(raw);
				return isValid(value) ? value : fallback;
			} catch {
				return fallback;
			}
		},

		setJSON<T>(key: string, value: T): boolean {
			let raw: string | undefined;
			try {
				raw = JSON.stringify(value);
			} catch (error) {
				report(`${area} serialize`, key, error);
				return false;
			}
			return typeof raw === 'string' && this.set(key, raw);
		},

		clear(): number {
			const s = open();
			if (!s) return 0;
			try {
				const toRemove: string[] = [];
				for (let i = 0; i < s.length; i++) {
					const k = s.key(i);
					if (k && k.startsWith(STORAGE_PREFIX)) {
						toRemove.push(k);
					}
				}
				for (const k of toRemove) {
					s.removeItem(k);
				}
				return toRemove.length;
			} catch (error) {
				report(`${area} clear`, STORAGE_PREFIX, error);
				return 0;
			}
		}
	};
}

export const storage = createStore('localStorage');
export const sessionStore = createStore('sessionStorage');
