import { describe, expect, it } from "vitest";
import { getGalleryData } from "./gallery-data";

describe("getGalleryData", () => {
  it("formats known gallery albums in Vietnamese and sorts categories and files", async () => {
    const categories = await getGalleryData();

    expect(categories.map((c) => c.slug)).toEqual(["nhat-ban", "sapa"]);
    expect(categories.map((c) => c.name)).toEqual(["Nhật Bản", "Sa Pa"]);

    for (const category of categories) {
      const fileNames = category.images.map((image) => image.src.split("/").pop()!);
      const sorted = [...fileNames].sort((a, b) =>
        a.localeCompare(b, undefined, { numeric: true }),
      );
      expect(fileNames).toEqual(sorted);
      expect(category.images[0]?.alt).toBe(`Ảnh ${category.name}`);
    }
  });
});
