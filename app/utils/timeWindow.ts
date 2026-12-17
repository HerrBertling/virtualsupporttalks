/**
 * Is `now` inside the window from `startAt` (inclusive) to `endAt` (exclusive)?
 *
 * Both ends are optional ISO 8601 strings, as Contentful stores them. A missing
 * or unparseable end counts as open, so a typo never hides content for good.
 */
export function isWithinWindow(
  startAt?: string | null,
  endAt?: string | null,
  now: Date = new Date()
): boolean {
  const start = parse(startAt);
  const end = parse(endAt);
  const time = now.getTime();

  if (start !== undefined && time < start) return false;
  if (end !== undefined && time >= end) return false;
  return true;
}

function parse(value?: string | null): number | undefined {
  if (!value) return undefined;
  const time = Date.parse(value);
  return Number.isNaN(time) ? undefined : time;
}
