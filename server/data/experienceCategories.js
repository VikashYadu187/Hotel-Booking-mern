export const EXPERIENCE_CATEGORIES = [
  "Luxury Stays",
  "Mountain Escapes",
  "Beach Getaways",
  "Romantic Retreats",
  "Adventure & Nature",
  "City Experiences",
];

export const slugify = (text) =>
  String(text)
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

export const categoryList = EXPERIENCE_CATEGORIES.map((name) => ({ name, slug: slugify(name) }));

// Accepts a category name or its slug
export const findCategory = (value) =>
  categoryList.find(({ name, slug }) => name === value || slug === value);
