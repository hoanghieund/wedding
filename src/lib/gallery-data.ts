import { cache } from "react";
import fs from "fs/promises";
import path from "path";

export type GalleryCategory = {
  slug: string;
  name: string;
  images: Array<{ src: string; alt: string }>;
};

const IMAGE_FILE_PATTERN = /\.(jpg|jpeg|png|webp|avif)$/i;

const ALBUM_LABELS: Record<string, string> = {
  "nhat-ban": "Nhật Bản",
  sapa: "Sa Pa",
};

const formatDisplayName = (slug: string) =>
  ALBUM_LABELS[slug] ??
  slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

export const getGalleryData = cache(async (): Promise<GalleryCategory[]> => {
  const galleryPath = path.join(process.cwd(), "public/images/gallery");

  try {
    const folders = await fs.readdir(galleryPath, { withFileTypes: true });
    const directories = folders
      .filter((dirent) => dirent.isDirectory())
      .sort((a, b) => a.name.localeCompare(b.name));

    return await Promise.all(
      directories.map(async (dirent) => {
        const slug = dirent.name;
        const folderPath = path.join(galleryPath, slug);
        const files = (await fs.readdir(folderPath))
          .filter((fileName) => IMAGE_FILE_PATTERN.test(fileName))
          .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
        const displayName = formatDisplayName(slug);

        return {
          slug,
          name: displayName,
          images: files.map((fileName) => ({
            src: `/images/gallery/${slug}/${fileName}`,
            alt: `Ảnh ${displayName}`,
          })),
        };
      }),
    );
  } catch (error: unknown) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "ENOENT"
    ) {
      return [];
    }

    console.error("Failed to read gallery:", error);
    return [];
  }
});
