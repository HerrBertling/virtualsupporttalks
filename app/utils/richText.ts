import type { Document } from "@contentful/rich-text-types";

/**
 * True when `value` has the shape of a Contentful rich text document.
 *
 * Editors can put any block type on a page, and a field called `content` is not
 * always rich text (timedContent holds a list of entries). Feeding such a value to
 * the renderer throws, and a throw during server rendering turns the whole page
 * into a 500. Check before rendering.
 */
export function isRichTextDocument(value: unknown): value is Document {
  return (
    typeof value === "object" &&
    value !== null &&
    "nodeType" in value &&
    value.nodeType === "document" &&
    "content" in value &&
    Array.isArray(value.content)
  );
}
