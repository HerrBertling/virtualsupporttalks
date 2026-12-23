const MAX_TAGS = 200;

/**
 * Walks a resolved Contentful entry and collects the IDs of every entry
 * embedded in it (content blocks, nested blocks, rich text links).
 * Used for Cache-Tag headers, so that editing a single embedded block
 * (e.g. an info box) purges every cached page that contains it.
 */
export function collectEntryIds(root: unknown): string[] {
  const ids = new Set<string>();
  const seen = new WeakSet<object>();

  const walk = (node: unknown) => {
    if (!node || typeof node !== "object" || seen.has(node)) return;
    seen.add(node);

    if (Array.isArray(node)) {
      for (const item of node) walk(item);
      return;
    }

    const sys = (node as { sys?: { type?: string; id?: string } }).sys;
    if (sys?.type === "Entry" && typeof sys.id === "string") {
      ids.add(sys.id);
    }
    for (const value of Object.values(node)) walk(value);
  };

  walk(root);
  return [...ids];
}

export function entryCacheTags(root: unknown): string {
  return collectEntryIds(root)
    .slice(0, MAX_TAGS)
    .map((id) => `entry:${id}`)
    .join(",");
}
