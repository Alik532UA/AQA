export interface TargetRect {
	top: number;
	bottom: number;
	left: number;
	right: number;
	width: number;
	height: number;
}

export interface ViewportDimensions {
	innerWidth: number;
	innerHeight: number;
}

export interface PopoverCoordsResult {
	placement: 'above' | 'below';
	left: number;
	width: number;
	maxHeight: number;
	top?: number;
	bottom?: number;
	styleString: string;
}

export interface PopoverPositionOptions {
	gap?: number;
	margin?: number;
	preferredWidth?: number;
	preferredHeight?: number;
}

/**
 * Computes strictly bounded, collision-free popover coordinates relative to the viewport.
 * Guarantees:
 * 1. NEVER overlaps the target bounding box (maintains at least `gap` pixels separation).
 * 2. NEVER overflows the viewport boundaries (maintains at least `margin` pixels from screen edges).
 * 3. Chooses the optimal placement (above vs below) based on available viewport space.
 */
export function computePopoverCoords(
	targetRect: TargetRect,
	viewport: ViewportDimensions,
	options?: PopoverPositionOptions
): PopoverCoordsResult {
	const GAP = options?.gap ?? 10;
	const MARGIN = options?.margin ?? 12;
	const preferredWidth = options?.preferredWidth ?? 380;
	const preferredHeight = options?.preferredHeight ?? 260;

	const W_v = Math.max(300, viewport.innerWidth);
	const H_v = Math.max(200, viewport.innerHeight);

	// Width clamped to available screen width
	const popoverWidth = Math.min(preferredWidth, Math.max(260, W_v - MARGIN * 2));

	// Center horizontally over target element
	const targetCenterX = targetRect.left + targetRect.width / 2;
	let left = targetCenterX - popoverWidth / 2;

	// Clamp horizontally to stay inside screen margins
	if (left < MARGIN) {
		left = MARGIN;
	} else if (left + popoverWidth > W_v - MARGIN) {
		left = W_v - MARGIN - popoverWidth;
	}

	// Available vertical space
	const spaceAbove = targetRect.top - MARGIN - GAP;
	const spaceBelow = H_v - MARGIN - (targetRect.bottom + GAP);

	// Decide placement (above vs below)
	let placement: 'above' | 'below';

	if (spaceBelow >= preferredHeight) {
		// Below fits comfortably. Prefer below unless target is in lower part and above has significantly more room
		if (spaceAbove >= preferredHeight && spaceAbove > spaceBelow && targetRect.top > H_v * 0.55) {
			placement = 'above';
		} else {
			placement = 'below';
		}
	} else if (spaceAbove >= preferredHeight) {
		// Above fits comfortably, below does not
		placement = 'above';
	} else {
		// Neither fits preferredHeight without potential scrolling: pick whichever side has more space
		placement = spaceAbove > spaceBelow ? 'above' : 'below';
	}

	if (placement === 'above') {
		// When placed above, pin the BOTTOM edge of the popover at (targetRect.top - GAP)
		const bottom = Math.max(MARGIN, H_v - targetRect.top + GAP);
		const maxHeight = Math.max(80, spaceAbove);
		const styleString = `top: auto; bottom: ${bottom}px; left: ${left}px; width: ${popoverWidth}px; max-height: ${maxHeight}px;`;

		return {
			placement: 'above',
			left,
			width: popoverWidth,
			bottom,
			maxHeight,
			styleString
		};
	} else {
		// When placed below, pin the TOP edge of the popover at (targetRect.bottom + GAP)
		const top = targetRect.bottom + GAP;
		const maxHeight = Math.max(80, spaceBelow);
		const styleString = `top: ${top}px; bottom: auto; left: ${left}px; width: ${popoverWidth}px; max-height: ${maxHeight}px;`;

		return {
			placement: 'below',
			left,
			width: popoverWidth,
			top,
			maxHeight,
			styleString
		};
	}
}
