import BlogPage from "./Blog";
import JsonLd from "@/components/JsonLd";
import { getPublishedBlogs } from "@/lib/blogs";

export const metadata = {
  title: "Blog - MERN Architecture, Performance & Web Development",
  description:
    "Explore in-depth technical blogs and guides on React, Next.js, Node.js, MongoDB, DevOps, and Full-Stack Web Development by Arbaz Murme.",
  keywords:
    "Arbaz Murme, React JS Developer, MERN Stack Developer, Next.js Developer, Web Development Tutorials, Full Stack Blog, Performance Optimization, Node.js Architecture",
  alternates: {
    canonical: "https://arbazmurme.in/blog",
  },
  openGraph: {
    title: "Technical Blog | Arbaz Murme",
    description:
      "Advanced guides and architectural tutorials on MERN stack, performance optimization, and web engineering by Arbaz Murme.",
    url: "https://arbazmurme.in/blog",
    siteName: "Arbaz Murme Portfolio",
    type: "website",
    images: [
      {
        url: "/og-banner.png",
        width: 1200,
        height: 630,
        alt: "Arbaz Murme Technical Blog",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Technical Blog | Arbaz Murme",
    description:
      "Advanced guides and architectural tutorials on MERN stack, performance optimization, and web engineering.",
    images: ["/og-banner.png"],
    creator: "@arbazmurme",
  },
};

export default function Page() {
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
        ],
      },
      {
        "@type": "Blog",
        "@id": "https://arbazmurme.in/blog/#blog",
        name: "Arbaz Murme Technical Blog",
        description:
          "Advanced blogs on MERN architecture, performance optimization, and modern web development.",
        url: "https://arbazmurme.in/blog",
        isPartOf: { "@id": "https://arbazmurme.in/#website" },
        author: { "@id": "https://arbazmurme.in/#person" },
        publisher: { "@id": "https://arbazmurme.in/#person" },
      },
    ],
  };

  const posts = getPublishedBlogs().map((post) => ({
    slug: post.slug,
    title: post.title,
    shortDescription: post.shortDescription,
    category: post.category,
    tags: post.tags,
    readingTime: post.readingTime,
    createdAt: post.createdAt,
    featured: Boolean(post.featured),
    featuredImage: post.featuredImage,
  }));

  return (
    <>
      <JsonLd data={jsonLd} />
      <BlogPage posts={posts} />
    </>
  );
}