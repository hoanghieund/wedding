import { describe, expect, it } from "vitest";
import { getGiftCopyResult, updateGiftCopyState } from "./GiftSection";

const accounts = [
  { type: "groom", accountNumber: "1012880445" },
  { type: "bride", accountNumber: "1012880445" },
] as const;

describe("GiftSection copy status", () => {
  it("keeps each account result when another account is copied later", () => {
    const groomState = updateGiftCopyState({}, accounts[0], "copied");
    const brideState = updateGiftCopyState(groomState, accounts[1], "failed");

    expect(getGiftCopyResult(brideState, accounts[0])).toBe("copied");
    expect(getGiftCopyResult(brideState, accounts[1])).toBe("failed");
  });
});
