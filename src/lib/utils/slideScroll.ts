const LINE = 60;
const PAGE_SHARE = 0.9;

export interface ScrollBox {
	scrollTop: number;
	scrollHeight: number;
	clientHeight: number;
}

export function isVerticalKey(key: string): boolean {
	return key === 'ArrowDown' || key === 'ArrowUp' || key === 'PageDown' || key === 'PageUp';
}

/** На скільки прокрутити блок цією клавішею; 0 — у той бік вмісту вже немає. */
export function scrollStep(key: string, box: ScrollBox): number {
	if (!isVerticalKey(key)) return 0;
	const page = key === 'PageDown' || key === 'PageUp';
	const step = page ? Math.max(LINE, box.clientHeight * PAGE_SHARE) : LINE;
	const down = key === 'ArrowDown' || key === 'PageDown';
	const left = down ? box.scrollHeight - box.clientHeight - box.scrollTop : box.scrollTop;
	// Браузер округлює розміри, тож останній піксель — це вже край.
	if (left <= 1) return 0;
	return down ? Math.min(step, left) : -Math.min(step, left);
}

/** Прокручує слайд або картку в ньому. `false` — слайд уже на краю, час гортати. */
export function scrollSlide(viewport: Element, key: string): boolean {
	for (const el of [viewport, ...viewport.querySelectorAll('.overflow-y-auto')]) {
		const top = scrollStep(key, el);
		if (top && /auto|scroll/.test(getComputedStyle(el).overflowY)) {
			el.scrollBy({ top });
			return true;
		}
	}
	return false;
}
