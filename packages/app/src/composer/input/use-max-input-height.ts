import { useTabletopFold } from "@/window-layout";
import { resolveMaxInputHeight } from "./max-height";

/** The tallest the inline input grows before it scrolls; see `resolveMaxInputHeight`. */
export function useMaxInputHeight(windowHeight: number, compact: boolean): number {
  const tabletopFold = useTabletopFold();
  return resolveMaxInputHeight(windowHeight, compact, tabletopFold ? tabletopFold.top : null);
}
