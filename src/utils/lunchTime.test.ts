import { describe, expect, it } from "vitest";
import {
  canFeed,
  FEED_DEBOUNCE_MS,
  formatElapsedLunchTime,
  getPetMood,
  HUNGRY_AFTER_MS
} from "./lunchTime";

describe("lunch time utilities", () => {
  it("treats a pet with no lunch record as hungry", () => {
    expect(getPetMood({ lastLunchAt: null, now: 1_000 })).toBe("hungry");
  });

  it("keeps the pet happy before four hours have passed", () => {
    expect(
      getPetMood({
        lastLunchAt: 1_000,
        now: 1_000 + HUNGRY_AFTER_MS - 1
      })
    ).toBe("happy");
  });

  it("marks the pet hungry once four hours have passed", () => {
    expect(
      getPetMood({
        lastLunchAt: 1_000,
        now: 1_000 + HUNGRY_AFTER_MS
      })
    ).toBe("hungry");
  });

  it("prevents feeding again inside the one minute debounce window", () => {
    expect(canFeed(1_000, 1_000 + FEED_DEBOUNCE_MS - 1)).toBe(false);
  });

  it("allows feeding after the debounce window", () => {
    expect(canFeed(1_000, 1_000 + FEED_DEBOUNCE_MS)).toBe(true);
  });

  it("formats elapsed lunch time for the pet card", () => {
    expect(formatElapsedLunchTime(1_000, 1_000)).toBe("just now");
    expect(formatElapsedLunchTime(1_000, 1_000 + 15 * 60_000)).toBe("15 min ago");
    expect(formatElapsedLunchTime(1_000, 1_000 + 2 * 60 * 60_000 + 5 * 60_000)).toBe(
      "2 hr 5 min ago"
    );
  });
});
