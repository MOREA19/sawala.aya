export const workCategories = [
  "All",
  "Product Design",
  "Product Development",
  "Material Exploration",
  "Creative & Visual Design",
] as const;

export type WorkCategory = Exclude<(typeof workCategories)[number], "All">;
export type WorkFilter = (typeof workCategories)[number];

export type Work = {
  readonly id: string;
  readonly title: string;
  readonly category: WorkCategory;
  readonly year: string;
  /** Path under /public, for example "/works/object-study-01.jpg". */
  readonly cover: string;
  readonly description: string;
  readonly slug: string;
  /**
   * Optional destination for the project card. Add a case-study URL or route
   * when the full project page is available. Cards without an href stay static.
   */
  readonly href?: string;
};

/**
 * The studio's real portfolio is not published yet, so this array intentionally
 * ships empty. To add a project:
 *
 * 1. Drop its cover image into /public/works/.
 * 2. Add an entry below with a unique id, slug, and the image path.
 * 3. Optionally add an href to link the card to a case study.
 */
export const works: readonly Work[] = [];
