import { getPublishedBlogs, getBlogBySlug, getAdjacentBlogs } from "@/lib/blogs";
import { projects, getProjectSlug } from "@/data/projectsData";
import BlogLayout from "./BlogLayout";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";

function stripMarkdown(s) {
  return s
    .replace(/<[^>]+>/g, " ")
    .replace(/[*_`>#]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function extractFaqPairs(sections = []) {
  const faqSec = sections.find((s) => /faq/i.test(s.title));
  if (!faqSec?.content) return [];
  const text = faqSec.content;
  const pairs = [];

  for (const m of text.matchAll(
    /\*\*Q\d+[:.]?\s*([^\n*]+)\*\*\s*\n+(?:>\s*)?(?:\*\*A:\*\*|A:)?\s*([^\n]+(?:\n(?!\*\*Q\d+)[^\n]+)*)/g
  )) {
    pairs.push({ q: stripMarkdown(m[1]), a: stripMarkdown(m[2]) });
  }
  if (pairs.length) return pairs.slice(0, 5);

  for (const m of text.matchAll(
    /###\s*(?:\d+\.|Q\d+[:.]?)?\s*([^\n]+)\n+(?:\*\*Answer:\*\*\s*)?([^\n]+(?:\n(?!###)[^\n]+)*)/g
  )) {
    pairs.push({ q: stripMarkdown(m[1]), a: stripMarkdown(m[2]) });
  }
  if (pairs.length) return pairs.slice(0, 5);

  for (const m of text.matchAll(/<dt>([\s\S]*?)<\/dt>\s*<dd>([\s\S]*?)<\/dd>/g)) {
    pairs.push({ q: stripMarkdown(m[1]), a: stripMarkdown(m[2]) });
  }
  return pairs.slice(0, 5);
}

/* ===============================
   STATIC PARAMS
================================ */
export async function generateStaticParams() {
  return getPublishedBlogs().map((blog) => ({
    slug: blog.slug,
  }));
}

function trimAtWord(text, maxLen) {
  if (!text || text.length <= maxLen) return text || "";
  const sliced = text.slice(0, maxLen - 1);
  const lastSpace = sliced.lastIndexOf(" ");
  return (lastSpace > 40 ? sliced.slice(0, lastSpace) : sliced).trim() + "…";
}

/* ===============================
   METADATA (SEO)
================================ */
export async function generateMetadata({ params }) {
  const post = getBlogBySlug(params.slug);
  if (!post) return {};

  const rawTitle =
    post.metaTitle && post.metaTitle.length <= 65 ? post.metaTitle : post.title;
  const title = trimAtWord(rawTitle, 65);
  const description = trimAtWord(post.metaDescription || post.shortDescription, 155);
  const url = `https://arbazmurme.in/blog/${post.slug}`;
  const imageUrl = post.featuredImage?.url?.startsWith("http")
    ? post.featuredImage.url
    : `https://arbazmurme.in${post.featuredImage?.url || "/arbaz_murme.png"}`;

  return {
    title,
    description,
    keywords: post.tags?.join(", "),
    authors: [{ name: "Arbaz Murme", url: "https://arbazmurme.in" }],
    creator: "Arbaz Murme",
    publisher: "Arbaz Murme",
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      type: "article",
      publishedTime: post.createdAt ? new Date(post.createdAt).toISOString() : undefined,
      modifiedTime: post.updatedAt ? new Date(post.updatedAt).toISOString() : post.createdAt ? new Date(post.createdAt).toISOString() : undefined,
      authors: ["https://arbazmurme.in/about"],
      tags: post.tags,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: post.featuredImage?.alt || post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
      creator: "@arbazmurme",
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

/* ===============================
   PAGE
================================ */
export default function Page({ params }) {
  const allBlogs = getPublishedBlogs();
  const post = allBlogs.find((blog) => blog.slug === params.slug);
  if (!post) return notFound();

  const { prevPost, nextPost } = getAdjacentBlogs(post.slug);

  // Find related posts (same category or shared tags, excluding current post)
  const relatedPosts = allBlogs
    .filter((b) => b.slug !== post.slug)
    .map((b) => {
      let score = 0;
      if (b.category === post.category) score += 3;
      if (b.tags && post.tags) {
        const sharedTags = b.tags.filter((t) => post.tags.includes(t));
        score += sharedTags.length;
      }
      return { ...b, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  // Match up to 2 related production projects by tag/keyword overlap
  const postText = `${post.title} ${(post.tags || []).join(" ")} ${post.category || ""}`.toLowerCase();
  const relatedProjects = projects
    .map((p) => {
      const pTags = (p.techs || []).map((t) => t.replace("#", "").toLowerCase());
      let score = 0;
      for (const t of pTags) {
        if (t.length > 2 && postText.includes(t.replace(".js", ""))) score += 1;
      }
      return { title: p.title, slug: getProjectSlug(p), description: p.description, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 2);

  const faqPairs = extractFaqPairs(post.sections);

  const publishedDate = post.createdAt ? new Date(post.createdAt).toISOString() : new Date().toISOString();
  const modifiedDate = post.updatedAt ? new Date(post.updatedAt).toISOString() : publishedDate;
  const postUrl = `https://arbazmurme.in/blog/${post.slug}`;
  const imageUrl = post.featuredImage?.url?.startsWith("http")
    ? post.featuredImage.url
    : `https://arbazmurme.in${post.featuredImage?.url || "/arbaz_murme.png"}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://arbazmurme.in",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Blog",
            item: "https://arbazmurme.in/blog",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: post.title,
            item: postUrl,
          },
        ],
      },
      {
        "@type": ["BlogPosting", "TechArticle"],
        "@id": `${postUrl}/#article`,
        headline: post.metaTitle || post.title,
        description: post.metaDescription || post.shortDescription,
        datePublished: publishedDate,
        dateModified: modifiedDate,
        author: { "@id": "https://arbazmurme.in/#person" },
        publisher: { "@id": "https://arbazmurme.in/#person" },
        isPartOf: { "@id": "https://arbazmurme.in/blog/#blog" },
        image: [imageUrl],
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": postUrl,
        },
        keywords: post.tags?.join(", "),
        articleSection: post.category,
      },
      ...(faqPairs.length >= 2
        ? [
            {
              "@type": "FAQPage",
              "@id": `${postUrl}/#faq`,
              mainEntity: faqPairs.map((item) => ({
                "@type": "Question",
                name: item.q,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: item.a,
                },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <BlogLayout
        post={post}
        relatedPosts={relatedPosts}
        relatedProjects={relatedProjects}
        prevPost={prevPost}
        nextPost={nextPost}
      />
    </>
  );
}