import About from "@/components/pages/About";
import JsonLd from "@/components/JsonLd";

export const metadata = {
  title: "About Me",
  description:
    "Learn more about Arbaz Murme, a passionate MERN Stack and React JS Developer with expertise in building scalable, modern, and high-performance web applications.",
  keywords:
    "Arbaz Murme, Arbaj Murme, React JS Developer, MERN Stack Developer, Next.js Developer, Frontend Web Developer, Full Stack Developer, JavaScript Developer, Hire Web Developer India, Freelance Web Developer Solapur, Web Developer in Solapur, Best Developer in Solapur, React Developer Maharashtra, Custom Website Development, UI/UX Developer, Arbaz Murme Portfolio",
  alternates: {
    canonical: "https://arbazmurme.vercel.app/about",
  },
  openGraph: {
    title: "About Arbaz Murme | MERN Stack Developer",
    description:
      "Explore the background, skills, and experience of Arbaz Murme, a talented React JS & MERN Stack Developer.",
    url: "https://arbazmurme.vercel.app/about",
    type: "profile",
    images: [
      {
        url: "/arbaz_murme.png",
        width: 800,
        height: 600,
        alt: "About Arbaz Murme",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Arbaz Murme | MERN Stack Developer",
    description:
      "Discover more about Arbaz Murme's journey and expertise in web development.",
    images: ["/arbaz_murme.png"],
  },
};

export default function AboutPage() {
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
            name: "About",
            item: "https://arbazmurme.vercel.app/about",
          },
        ],
      },
      {
        "@type": "ProfilePage",
        url: "https://arbazmurme.vercel.app/about",
        mainEntity: {
          "@id": "https://arbazmurme.vercel.app/#person",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Who is Arbaz Murme?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Arbaz Murme (@arbazmurme) is a MERN Stack and Full Stack Developer from Solapur, Maharashtra, India, with 2+ years of production experience building scalable web applications, multi-vendor marketplaces, and interactive 3D web experiences.",
            },
          },
          {
            "@type": "Question",
            name: "What technologies does Arbaz Murme specialize in?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "He specializes in React.js, Next.js 14 (App Router & SSR), TypeScript, Node.js, Express.js, MongoDB, MySQL, Redis caching, Firebase Auth, Tailwind CSS, Three.js, and Generative AI integrations including LLMs, OpenAI API, LangChain, RAG, Pinecone, and AI Agents.",
            },
          },
          {
            "@type": "Question",
            name: "What production systems has he built?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "At Dexterous Technology, he has contributed to EWShopping, an enterprise multi-vendor marketplace serving 3,000+ active sellers and 80,000+ monthly traffic, alongside platforms such as FoodSide, SalonTreat, KiranaWorld, Driveome, and open-source MERN projects on GitHub.",
            },
          },
          {
            "@type": "Question",
            name: "How can companies hire or contact Arbaz Murme?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "You can reach Arbaz Murme directly via email at arbazmurme@gmail.com, phone at +91 90281 21976, LinkedIn, GitHub, or through the Contact page on this portfolio for full-time roles, freelance projects, or technical consulting.",
            },
          },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <About />
    </>
  );
}

