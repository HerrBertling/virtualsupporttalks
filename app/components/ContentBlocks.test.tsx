import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import ContentBlocks from "./ContentBlocks";

// Minimal stand-ins for resolved Contentful entries.
const block = (type: string, id: string, fields: Record<string, unknown>) =>
  ({ sys: { id, contentType: { sys: { id: type } } }, fields }) as never;

const render = (content: unknown[]) =>
  renderToStaticMarkup(<ContentBlocks content={content as never} locale="de" />);

afterEach(() => vi.restoreAllMocks());

describe("ContentBlocks robustness", () => {
  it("skips an unknown block whose `content` is a list of entries", () => {
    // This is what production received before the code knew `timedContent`:
    // an unknown type with an array in `content` crashed the rich text renderer.
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const unknown = block("someFutureBlock", "a", {
      content: [block("infoBox", "b", {})],
    });

    expect(() => render([unknown])).not.toThrow();
    expect(render([unknown])).toBe("<div></div>");
    expect(warn).toHaveBeenCalledWith(expect.stringContaining("someFutureBlock"));
  });

  it("skips a generic content block whose `content` is not rich text", () => {
    const broken = block("genericContent", "c", { content: [{ sys: { id: "x" } }] });
    expect(() => render([broken])).not.toThrow();
  });

  it("renders the other blocks around a skipped one", () => {
    vi.spyOn(console, "warn").mockImplementation(() => {});
    const doc = {
      nodeType: "document",
      data: {},
      content: [
        {
          nodeType: "paragraph",
          data: {},
          content: [{ nodeType: "text", value: "Hello", marks: [], data: {} }],
        },
      ],
    };
    const html = render([
      block("someFutureBlock", "a", { content: [] }),
      block("genericContent", "b", { content: doc }),
    ]);
    expect(html).toContain("Hello");
  });

  it("does not render a timed block whose window is closed", () => {
    const closed = block("timedContent", "t", {
      endAt: "2000-01-01T00:00:00Z",
      content: [
        block("infoBox", "i", {
          variant: "info",
          content: { nodeType: "document", data: {}, content: [] },
        }),
      ],
    });
    expect(render([closed])).toBe("<div></div>");
  });
});
