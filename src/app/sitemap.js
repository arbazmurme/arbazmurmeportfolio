import { getPublishedBlogs } from "@/lib/blogs";
import { projects, getProjectSlug } from "@/data/projectsData";

const siteUrl = "https://arbazmurme.in";
const SITE_LAST_MODIFIED = "2026-12-30T00:00:00.000Z";

export default function sitemap() {
  const blogs = getPublishedBlogs();
  const latestBlogTimestamp = blogs.reduce((latest, post) => {
    const ts = new Date(post.updatedAt || post.createdAt || SITE_LAST_MODIFIED).getTime();
    return Number.isFinite(ts) && ts > latest ? ts : latest;
  }, new Date(SITE_LAST_MODIFIED).getTime());

  const staticRoutes = [
    { path: "", lastModified: SITE_LAST_MODIFIED },
    { path: "/about", lastModified: SITE_LAST_MODIFIED },
    { path: "/portfolio", lastModified: SITE_LAST_MODIFIED },
    { path: "/work", lastModified: SITE_LAST_MODIFIED },
    { path: "/blog", lastModified: new Date(latestBlogTimestamp).toISOString() },
    { path: "/contact", lastModified: SITE_LAST_MODIFIED },
  ];

  const routes = staticRoutes.map((route) => ({
    url: `${siteUrl}${route.path}`,
    lastModified: route.lastModified,
  }));

  const projectRoutes = projects.map((project) => ({
    url: `${siteUrl}/work/${getProjectSlug(project)}`,
    lastModified: SITE_LAST_MODIFIED,
  }));

  const blogRoutes = blogs.map((post) => ({
    url: `${siteUrl}/blog/${post.slug}`,
    lastModified: post.updatedAt
      ? new Date(post.updatedAt).toISOString()
      : new Date(post.createdAt || SITE_LAST_MODIFIED).toISOString(),
  }));

  return [...routes, ...projectRoutes, ...blogRoutes];
}


