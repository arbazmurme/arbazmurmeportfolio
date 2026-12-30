import "./globals.css";
import { ThemeProvider } from "../context/ThemeContext";
import Sidebar from "../components/Sidebar";
import Script from "next/script";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Roboto } from "next/font/google";
import JsonLd from "@/components/JsonLd";
import PageTransitionOverlay from "@/components/PageTransitionOverlay";

const siteUrl = "https://arbazmurme.in";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
  variable: "--font-roboto",
  preload: true,
});

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Arbaz Murme | MERN Stack & Full Stack Developer",
    template: "%s | Arbaz Murme",
  },
  description:
    "Official portfolio of Arbaz Murme, a MERN Stack and Full Stack Developer specializing in React.js, Next.js, Node.js, Express.js, MongoDB, TypeScript, Redis, and Generative AI integrations.",
  keywords:
    "Arbaz Murme, MERN Stack Developer, Full Stack Developer, React.js Developer, Next.js Developer, Node.js, MongoDB, TypeScript, Generative AI, RAG, AI Agents",
  alternates: {
    canonical: "/",
    types: {
      "application/rss+xml": "/feed.xml",
    },
  },
  openGraph: {
    title: "Arbaz Murme | MERN Stack & Full Stack Developer",
    description:
      "Official portfolio of Arbaz Murme, a MERN Stack and Full Stack Developer specializing in React.js, Next.js, Node.js, MongoDB, TypeScript, and Generative AI.",
    url: siteUrl,
    siteName: "Arbaz Murme Portfolio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-banner.png",
        width: 1200,
        height: 630,
        alt: "Arbaz Murme — MERN Stack & Full Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Arbaz Murme | MERN Stack & Full Stack Developer",
    description:
      "Official portfolio of Arbaz Murme — React.js, Next.js, Node.js, MongoDB, and Generative AI engineering.",
    images: ["/og-banner.png"],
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
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png" }],
  },
  manifest: "/site.webmanifest",
  verification: {
    google: "cEwTHdp8IYoodDwoa8Ks5lVDRMssdeZMYN7KZJzaG8Y",
    other: {
      "msvalidate.01": "BE2BB8D536D663DE2AAF13FCDA6781E8",
    },
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffb400",
};

export default function RootLayout({ children }) {
  const jsonLdWebsite = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: "Arbaz Murme",
    alternateName: "Arbaz Murme Portfolio",
    url: siteUrl,
    inLanguage: "en",
    publisher: {
      "@id": `${siteUrl}/#person`,
    },
  };

  const jsonLdPerson = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: "Arbaz Murme",
    alternateName: "Arbaj Murme",
    url: siteUrl,
    image: `${siteUrl}/arbazmurme.webp`,
    email: "mailto:arbazmurme@gmail.com",
    jobTitle: "MERN Stack Developer",
    description:
      "Full Stack & MERN Stack Developer specializing in React.js, Next.js, Node.js, Express.js, MongoDB, TypeScript, Redis, and Generative AI integrations (LLMs, OpenAI API, LangChain, RAG, Pinecone, AI Agents).",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Solapur",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
    worksFor: {
      "@type": "Organization",
      name: "Dexterous Technology",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "DAV Velankar College, Solapur University",
    },
    knowsAbout: [
      "React.js",
      "Next.js",
      "JavaScript",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "MySQL",
      "Redis",
      "Firebase",
      "React Native",
      "Tailwind CSS",
      "Three.js",
      "REST APIs",
      "Nginx",
      "CI/CD",
      "Generative AI",
      "Large Language Models (LLM)",
      "OpenAI API",
      "LangChain",
      "Retrieval-Augmented Generation (RAG)",
      "Pinecone",
      "AI Agents",
    ],
    sameAs: [
      "https://www.linkedin.com/in/arbajmurme/",
      "https://github.com/arbazmurme",
      "https://www.instagram.com/arbazmurme/",
    ],
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={roboto.variable}>
        <Script
          id="theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function () {
                try {
                  var stored = localStorage.getItem('theme');
                  var theme = stored === 'light' || stored === 'dark' ? stored : 'dark';
                  document.documentElement.classList.add(theme);
                } catch (e) {}
              })();
            `,
          }}
        />
        <GoogleAnalytics gaId="G-GJ855RZWML" />
        <JsonLd data={jsonLdWebsite} />
        <JsonLd data={jsonLdPerson} />
        <ThemeProvider>
          <PageTransitionOverlay />
          <Sidebar />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
