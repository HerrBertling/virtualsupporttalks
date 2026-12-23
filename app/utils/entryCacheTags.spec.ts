import { describe, expect, it } from "vitest";
import { collectEntryIds, entryCacheTags } from "./entryCacheTags";

describe("collectEntryIds", () => {
  it("finds the root and nested embedded entries once", () => {
    const box = { sys: { type: "Entry", id: "box" }, fields: {} };
    const page = {
      sys: { type: "Entry", id: "page" },
      fields: {
        content: [box, { sys: { type: "Entry", id: "wrap" }, fields: { blocks: [box] } }],
        image: { sys: { type: "Asset", id: "img" } },
      },
    };
    expect(collectEntryIds(page).sort()).toEqual(["box", "page", "wrap"]);
    expect(entryCacheTags(page).split(",").sort()).toEqual([
      "entry:box",
      "entry:page",
      "entry:wrap",
    ]);
  });
});
