import Work from "@/components/pages/Work";
import JsonLd from "@/components/JsonLd";
import { projects } from "@/data/projectsData";

export const metadata = {
  title: "Work & Experience",
  description:
    "Explore the professional projects, work experience, and tech stacks built by Arbaz Murme, a MERN Stack Developer.",
  keywords:
    "Arbaz Murme, MERN Stack Projects, Next.js Projects, Full Stack Architecture, E-Commerce, React Native, Node.js",
  alternates: {
    canonical: "https://arbazmurme.vercel.app/work",
  },
  openGraph: {
    title: "Arbaz Murme | Work & Projects",
    description:
      "Discover the production web and mobile projects built by Arbaz Murme, including multi-vendor marketplaces, APIs, and Next.js applications.",
    url: "https://arbazmurme.vercel.app/work",
    siteName: "Arbaz Murme Portfolio",
    type: "website",
    images: [
      {
        url: "/arbaz_murme.png",
        width: 800,
        height: 600,
        alt: "Work Projects of Arbaz Murme",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Arbaz Murme | Work & Projects",
    description:
      "View the professional work and projects of Arbaz Murme, a MERN Stack & Full Stack Developer.",
    images: ["/arbaz_murme.png"],
    creator: "@arbazmurme",
  },
};

export default function WorkPage() {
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
            item: "https://arbazmurme.vercel.app",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Work",
            item: "https://arbazmurme.vercel.app/work",
          },
        ],
      },
      {
        "@type": "CollectionPage",
        name: "Arbaz Murme - Work & Projects",
        url: "https://arbazmurme.vercel.app/work",
        author: { "@id": "https://arbazmurme.vercel.app/#person" },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: projects.length,
          itemListElement: projects.map((project, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": project.github ? "SoftwareSourceCode" : "CreativeWork",
              name: project.title,
              description: project.description,
              url: project.liveDemo || project.projectLink || "https://arbazmurme.vercel.app/work",
              ...(project.github ? { codeRepository: project.github } : {}),
              author: { "@id": "https://arbazmurme.vercel.app/#person" },
            },
          })),
        },
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <Work />
    </>
  );
}

