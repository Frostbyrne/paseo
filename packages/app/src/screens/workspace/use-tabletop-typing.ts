import { useKeyboardTargetShift } from "@/keyboard/shift";
import { useTabletopFold } from "@/window-layout";

/**
 * Folded like a laptop with the keyboard open, the keyboard covers the lower half and the content
 * gets only what the upper half leaves after the workspace header and tab rail. The workspace
 * hides that chrome while typing there; closing the keyboard brings it back.
 */
export function useTabletopTyping(): boolean {
  const fold = useTabletopFold();
  const keyboardShift = useKeyboardTargetShift();
  return fold !== null && keyboardShift > 0;
}
