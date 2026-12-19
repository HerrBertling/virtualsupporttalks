import { describe, expect, it } from "vitest";
import { parseConsent, serializeConsent } from "./consent";

const cookieValue = (setCookie: string) => setCookie.split(";")[0];

describe("consent cookie", () => {
  it("is unset without a cookie", () => {
    expect(parseConsent("")).toBe("unset");
    expect(parseConsent("other=1")).toBe("unset");
  });

  it("round-trips accept and decline", () => {
    expect(parseConsent(cookieValue(serializeConsent(true)))).toBe("accepted");
    expect(parseConsent(`a=1; ${cookieValue(serializeConsent(false))}; b=2`)).toBe("declined");
  });

  it("still reads the cookie the old server code wrote", () => {
    // react-router's createCookie: encodeURIComponent(btoa(JSON))
    const old = `vst-gdpr-consent=${encodeURIComponent(btoa('{"gdprConsent":true}'))}`;
    expect(parseConsent(old)).toBe("accepted");
  });

  it("treats a broken cookie as unset", () => {
    expect(parseConsent("vst-gdpr-consent=%%%")).toBe("unset");
  });
});
