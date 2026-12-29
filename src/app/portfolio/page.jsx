import Profile from "@/components/pages/Profile";
import JsonLd from "@/components/JsonLd";

export const metadata = {
  title: "Portfolio & Projects",
  description:
    "Explore the portfolio, projects, and professional journey of Arbaz Murme, a skilled MERN Stack & React JS Developer.",
  keywords:
    "Arbaz Murme, MERN Stack Developer, Full Stack Developer, Software Engineering Experience, Next.js, React.js, Node.js",
  alternates: {
    canonical: "https://arbazmurme.vercel.app/portfolio",
  },
  openGraph: {
    title: "Arbaz Murme | Portfolio & Experience",
    description:
      "Explore the work, projects, and professional journey of Arbaz Murme, a MERN Stack & Full Stack Developer.",
    url: "https://arbazmurme.vercel.app/portfolio",
    siteName: "Arbaz Murme Portfolio",
    type: "website",
    images: [
      {
        url: "/arbaz_murme.png",
        width: 800,
        height: 600,
        alt: "Arbaz Murme Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Arbaz Murme | Portfolio & Experience",
    description:
      "Explore the work, projects, and professional achievements of Arbaz Murme.",
    images: ["/arbaz_murme.png"],
    creator: "@arbazmurme",
  },
};

export default function PortfolioPage() {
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
            name: "Portfolio",
            item: "https://arbazmurme.vercel.app/portfolio",
          },
        ],
      },
      {
        "@type": "CollectionPage",
        "@id": "https://arbazmurme.vercel.app/portfolio/#webpage",
        name: "Arbaz Murme Portfolio",
        description:
          "Portfolio and professional experience timeline of Arbaz Murme, MERN Stack Developer.",
        url: "https://arbazmurme.vercel.app/portfolio",
        isPartOf: { "@id": "https://arbazmurme.vercel.app/#website" },
        about: { "@id": "https://arbazmurme.vercel.app/#person" },
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <Profile />
    </>
  );
}

