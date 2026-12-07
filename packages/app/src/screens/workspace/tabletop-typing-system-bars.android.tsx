import { useMemo } from "react";
import { SystemBars } from "react-native-edge-to-edge";

/**
 * Typing at a tabletop fold gives the upper half the status bar's height too. The entry stays
 * mounted and says `false` when inactive: popping it would leave the bar hidden, because the
 * theme's entry never sets `hidden`.
 */
export function TabletopTypingSystemBars({ active }: { active: boolean }) {
  const hidden = useMemo(() => ({ statusBar: active }), [active]);
  return <SystemBars hidden={hidden} />;
}
