import advancedBlogs from "@/data/advancedBlogs.json";
import blogs2027 from "@/data/blogs2027.json";

const allMergedBlogs = [...blogs2027, ...advancedBlogs];

export function getAllBlogs() {
  return allMergedBlogs;
}

export function getPublishedBlogs() {
  return allMergedBlogs.filter((post) => post.status !== "draft");
}

export function getBlogBySlug(slug) {
  return getPublishedBlogs().find((post) => post.slug === slug);
}

export function getAdjacentBlogs(slug) {
  const posts = getPublishedBlogs();
  const idx = posts.findIndex((p) => p.slug === slug);
  if (idx === -1) return { prevPost: null, nextPost: null };
  const prev = idx > 0 ? posts[idx - 1] : null;
  const next = idx < posts.length - 1 ? posts[idx + 1] : null;
  return {
    prevPost: prev ? { slug: prev.slug, title: prev.title, category: prev.category } : null,
    nextPost: next ? { slug: next.slug, title: next.title, category: next.category } : null,
  };
}
