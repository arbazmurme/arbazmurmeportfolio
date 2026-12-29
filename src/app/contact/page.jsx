import Contact from "@/components/pages/Contact";
import JsonLd from "@/components/JsonLd";

export const metadata = {
  title: "Contact",
  description:
    "Get in touch with Arbaz Murme for software engineering, full-stack web development projects, freelance opportunities, or technical consultations.",
  keywords:
    "Contact Arbaz Murme, MERN Stack Developer, Full Stack Developer, Hire React Developer, Technical Consulting",
  alternates: {
    canonical: "https://arbazmurme.vercel.app/contact",
  },
  openGraph: {
    title: "Contact Arbaz Murme | MERN Stack Developer",
    description:
      "Contact Arbaz Murme for software engineering inquiries, full-stack web development, or collaboration.",
    url: "https://arbazmurme.vercel.app/contact",
    siteName: "Arbaz Murme Portfolio",
    type: "website",
    images: [
      {
        url: "/arbaz_murme.png",
        width: 800,
        height: 600,
        alt: "Contact Arbaz Murme",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Arbaz Murme | MERN Stack Developer",
    description:
      "Reach out to Arbaz Murme for modern web development and engineering inquiries.",
    images: ["/arbaz_murme.png"],
    creator: "@arbazmurme",
  },
};

export default function ContactPage() {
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
            name: "Contact",
            item: "https://arbazmurme.vercel.app/contact",
          },
        ],
      },
      {
        "@type": "ContactPage",
        "@id": "https://arbazmurme.vercel.app/contact/#webpage",
        name: "Contact Arbaz Murme",
        url: "https://arbazmurme.vercel.app/contact",
        isPartOf: { "@id": "https://arbazmurme.vercel.app/#website" },
        mainEntity: { "@id": "https://arbazmurme.vercel.app/#person" },
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <Contact />
    </>
  );
}

