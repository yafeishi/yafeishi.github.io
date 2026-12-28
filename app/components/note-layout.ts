import type { PublishedBlock, PublishedNoteData } from "./PublishedNote";

export type GalleryImage = Extract<PublishedBlock, { type: "img" }>;

/** Preserve article order by default. Only legacy photo-post shapes are inferred. */
export function getGalleryImages(note: Pick<PublishedNoteData, "blocks" | "layout">): GalleryImage[] {
  const seen = new Set<string>();
  const images = note.blocks.filter((block): block is GalleryImage => {
    if (block.type !== "img" || !block.src || seen.has(block.src)) return false;
    seen.add(block.src);
    return true;
  });
  if (note.layout === "article" || !images.length) return [];
  if (note.layout === "gallery") return images;
  // Publisher historically outputs [optional cover] + short plain-text caption
  // + a contiguous photo strip, or just a photo strip. Never rearrange an
  // article with headings, tables, code, lists or interleaved illustrations.
  if (images.length < 3 || note.blocks.some(block => block.type !== "img" && block.type !== "p")) return [];
  const types = note.blocks.map(block => block.type === "img" ? "I" : "P").join("");
  if (!/^(?:I?P+I+|I+)$/.test(types)) return [];
  const captionLength = note.blocks.reduce((count, block) => count + (block.type === "p"
    ? block.inlines.reduce((sum, item) => sum + item.text.length, 0) : 0), 0);
  return captionLength <= 1200 ? images : [];
}
