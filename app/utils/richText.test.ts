import { describe, expect, it } from "vitest";
import { isRichTextDocument } from "./richText";

describe("isRichTextDocument", () => {
  it("accepts a rich text document", () => {
    expect(isRichTextDocument({ nodeType: "document", data: {}, content: [] })).toBe(true);
  });

  it("rejects a list of linked entries (the field that broke production)", () => {
    expect(isRichTextDocument([{ sys: { id: "x" }, fields: {} }])).toBe(false);
  });

  it("rejects values that are not documents", () => {
    expect(isRichTextDocument(undefined)).toBe(false);
    expect(isRichTextDocument(null)).toBe(false);
    expect(isRichTextDocument("text")).toBe(false);
    expect(isRichTextDocument({})).toBe(false);
    expect(isRichTextDocument({ nodeType: "paragraph", content: [] })).toBe(false);
    expect(isRichTextDocument({ nodeType: "document" })).toBe(false);
  });
});
