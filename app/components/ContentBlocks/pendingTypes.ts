/**
 * Hand-written field types for the `timedContent` and `infoBox` blocks.
 *
 * TEMPORARY. Delete this file once both types exist in Contentful and
 * `npm run contentful-typescript-codegen` has generated TypeTimedContent and
 * TypeInfoBox. Then swap the imports in ContentBlocks.tsx, TimedContent.tsx and
 * InfoBox.tsx for the generated `...Skeleton` types, as the other blocks do.
 *
 * The field names below are the ones we agreed on. If you pick other IDs in
 * Contentful, change them here and in the three files above.
 */
import type { Document } from "@contentful/rich-text-types";

export type InfoBoxVariant = "info" | "warning";

export type InfoBoxFields = {
  /** Editor-only label. Not shown on the site. */
  internalTitle?: string;
  variant?: InfoBoxVariant;
  title?: string;
  content?: Document;
  buttonText?: string;
  buttonUrl?: string;
};

export type TimedContentFields = {
  /** Editor-only label. Not shown on the site. */
  internalTitle?: string;
  /** ISO 8601 date-time, inclusive. Open start if missing. */
  startAt?: string;
  /** ISO 8601 date-time, exclusive. Open end if missing. */
  endAt?: string;
};
