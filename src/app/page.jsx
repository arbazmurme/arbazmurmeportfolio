import HomePage from "@/components/pages/HomePage";
import JsonLd from "@/components/JsonLd";

const siteUrl = "https://arbazmurme.vercel.app";

export const metadata = {
  title: "Arbaz Murme | MERN Stack & Full Stack Developer",
  description:
    "Official portfolio of Arbaz Murme, a MERN Stack & Full Stack Developer in India specializing in React.js, Next.js, Node.js, MongoDB, TypeScript, Redis, and Generative AI (LLMs, OpenAI API, LangChain, RAG, Pinecone, AI Agents).",
  alternates: {
    canonical: `${siteUrl}/`,
  },
  openGraph: {
    title: "Arbaz Murme | MERN Stack & Full Stack Developer",
    description:
      "Official portfolio of Arbaz Murme — React.js, Next.js, Node.js, MongoDB, and Generative AI engineering.",
    url: `${siteUrl}/`,
    type: "website",
    images: [
      {
        url: "/arbazmurme.webp",
        width: 800,
        height: 600,
        alt: "Arbaz Murme — MERN Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Arbaz Murme | MERN Stack & Full Stack Developer",
    description:
      "Official portfolio of Arbaz Murme — React.js, Next.js, Node.js, MongoDB, and Generative AI engineering.",
    images: ["/arbazmurme.webp"],
    creator: "@arbazmurme",
  },
};

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${siteUrl}/#webpage`,
        url: `${siteUrl}/`,
        name: "Arbaz Murme | MERN Stack & Full Stack Developer",
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${siteUrl}/#person` },
        mainEntity: { "@id": `${siteUrl}/#person` },
        inLanguage: "en",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: siteUrl,
          },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <HomePage />
    </>
  );
}
