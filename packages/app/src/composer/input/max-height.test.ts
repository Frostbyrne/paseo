import { describe, expect, it } from "vitest";
import { composerMinInputHeight } from "@/constants/presentation";
import { resolveMaxInputHeight } from "./max-height";

describe("resolveMaxInputHeight", () => {
  it("lets a wide layout grow the input to half the window", () => {
    expect(resolveMaxInputHeight(698, false)).toBe(349);
  });

  it("keeps the compact limit on a phone", () => {
    expect(resolveMaxInputHeight(800, true)).toBe(160);
  });

  // OnePlus Open inner screen in landscape: 698 points tall, the fold 337 points down.
  it("keeps the input to a quarter of the space above a tabletop fold", () => {
    expect(resolveMaxInputHeight(698, false, 337)).toBe(84);
  });

  it("never caps a tabletop input below one line", () => {
    expect(resolveMaxInputHeight(300, false, 120)).toBe(composerMinInputHeight);
  });
});
