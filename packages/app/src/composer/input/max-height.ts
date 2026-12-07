import { composerMinInputHeight } from "@/constants/presentation";

const DEFAULT_MAX_INPUT_HEIGHT = 160;
const MAX_INPUT_VIEWPORT_RATIO = 0.5;
/**
 * Folded like a laptop, the keyboard takes the lower half and the composer shares the upper half
 * with the conversation, so the input keeps to this share of the space above the fold and scrolls
 * a longer draft. Half the window, the wide-layout limit, is all of that space.
 */
const TABLETOP_MAX_INPUT_SHARE = 0.25;

export function resolveMaxInputHeight(
  windowHeight: number,
  compact: boolean,
  tabletopUpperHeight: number | null = null,
): number {
  if (tabletopUpperHeight !== null) {
    return Math.max(
      composerMinInputHeight,
      Math.floor(tabletopUpperHeight * TABLETOP_MAX_INPUT_SHARE),
    );
  }
  if (compact) return DEFAULT_MAX_INPUT_HEIGHT;
  if (!Number.isFinite(windowHeight) || windowHeight <= 0) return DEFAULT_MAX_INPUT_HEIGHT;
  return Math.max(DEFAULT_MAX_INPUT_HEIGHT, Math.floor(windowHeight * MAX_INPUT_VIEWPORT_RATIO));
}
