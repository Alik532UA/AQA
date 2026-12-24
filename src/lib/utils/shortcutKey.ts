const BRACKETS: Record<string, string> = { BracketLeft: '[', BracketRight: ']' };

/**
 * Клавіша гарячої комбінації незалежно від розкладки. В українській на місці
 * B, F, [ та ] стоять «и», «а», «х», «ї»: тоді беремо фізичну клавішу.
 */
export function shortcutKey(e: Pick<KeyboardEvent, 'key' | 'code'>): string {
	if (e.key.length !== 1) return e.key;
	if (e.key.charCodeAt(0) < 128) return e.key.toLowerCase();
	const letter = /^Key([A-Z])$/.exec(e.code)?.[1];
	return letter?.toLowerCase() ?? BRACKETS[e.code] ?? e.key;
}
