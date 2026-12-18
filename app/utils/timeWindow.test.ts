import { describe, expect, it } from "vitest";
import { isWithinWindow } from "./timeWindow";

const now = new Date("2026-12-17T12:00:00+01:00");

describe("isWithinWindow", () => {
  it("is open when neither end is set", () => {
    expect(isWithinWindow(undefined, undefined, now)).toBe(true);
    expect(isWithinWindow(null, null, now)).toBe(true);
  });

  it("hides before the start", () => {
    expect(isWithinWindow("2026-12-18T00:00:00+01:00", undefined, now)).toBe(false);
  });

  it("shows from the start on", () => {
    expect(isWithinWindow("2026-12-17T12:00:00+01:00", undefined, now)).toBe(true);
  });

  it("shows until the end, and hides at the end", () => {
    expect(isWithinWindow(undefined, "2026-12-17T12:00:01+01:00", now)).toBe(true);
    expect(isWithinWindow(undefined, "2026-12-17T12:00:00+01:00", now)).toBe(false);
  });

  it("needs both ends to match", () => {
    expect(isWithinWindow("2026-12-01T00:00:00+01:00", "2026-12-31T00:00:00+01:00", now)).toBe(
      true
    );
    expect(isWithinWindow("2026-12-01T00:00:00+01:00", "2026-12-10T00:00:00+01:00", now)).toBe(
      false
    );
  });

  it("compares instants, not clock strings, across offsets", () => {
    // `now` is 11:00 UTC. An end of 11:00 UTC has passed, 11:30 UTC has not.
    expect(isWithinWindow(undefined, "2026-12-17T11:00:00Z", now)).toBe(false);
    expect(isWithinWindow(undefined, "2026-12-17T11:30:00Z", now)).toBe(true);
  });

  it("treats an unparseable date as open", () => {
    expect(isWithinWindow("not a date", "also not", now)).toBe(true);
  });
});
