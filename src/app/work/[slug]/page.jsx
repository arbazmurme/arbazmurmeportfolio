import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import { projects, getProjectSlug, getProjectBySlug } from "@/data/projectsData";

const siteUrl = "https://arbazmurme.in";

function trimAtWord(text, maxLen) {
  if (!text || text.length <= maxLen) return text || "";
  const sliced = text.slice(0, maxLen - 1);
  const lastSpace = sliced.lastIndexOf(" ");
  return (lastSpace > 40 ? sliced.slice(0, lastSpace) : sliced).trim() + "…";
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: getProjectSlug(project),
  }));
}

export async function generateMetadata({ params }) {
  const project = getProjectBySlug(params.slug);
  if (!project) return {};

  const slug = getProjectSlug(project);
  const title = trimAtWord(project.title, 62);
  const description = trimAtWord(project.description, 155);
  const url = `${siteUrl}/work/${slug}`;
  const imageUrl = project.imageSrc?.startsWith("/")
    ? `${siteUrl}${project.imageSrc}`
    : `${siteUrl}/og-banner.png`;

  return {
    title,
    description,
    keywords: project.techs?.map((t) => t.replace("#", "")).join(", "),
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${project.title} | Arbaz Murme`,
      description,
      url,
      siteName: "Arbaz Murme Portfolio",
      type: "article",
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: project.imageAlt || project.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | Arbaz Murme`,
      description,
      images: [imageUrl],
      creator: "@arbazmurme",
    },
  };
}

export default function ProjectDetailPage({ params }) {
  const project = getProjectBySlug(params.slug);
  if (!project) return notFound();

  const slug = getProjectSlug(project);
  const url = `${siteUrl}/work/${slug}`;
  const imageUrl = project.imageSrc?.startsWith("/")
    ? `${siteUrl}${project.imageSrc}`
    : `${siteUrl}/og-banner.png`;

  const relatedProjects = projects
    .filter((p) => getProjectSlug(p) !== slug)
    .slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Work", item: `${siteUrl}/work` },
          { "@type": "ListItem", position: 3, name: project.title, item: url },
        ],
      },
      {
        "@type": project.github ? "SoftwareSourceCode" : "CreativeWork",
        "@id": `${url}/#project`,
        name: project.title,
        description: project.description,
        url,
        image: imageUrl,
        ...(project.github ? { codeRepository: project.github } : {}),
        ...(project.liveDemo ? { sameAs: [project.liveDemo] } : {}),
        keywords: project.techs?.map((t) => t.replace("#", "")).join(", "),
        author: { "@id": `${siteUrl}/#person` },
        creator: { "@id": `${siteUrl}/#person` },
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <main className="min-h-screen bg-[#060814] text-gray-100 py-16 px-4 sm:px-6 md:pr-24">
        <div className="max-w-5xl mx-auto">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-gray-400">
              <li>
                <Link href="/" className="hover:text-[#ffb400] transition">
                  Home
                </Link>
              </li>
              <li>/</li>
              <li>
                <Link href="/work" className="hover:text-[#ffb400] transition">
                  Work & Projects
                </Link>
              </li>
              <li>/</li>
              <li className="text-[#ffb400] font-medium truncate max-w-xs sm:max-w-md">
                {project.title}
              </li>
            </ol>
          </nav>

          {/* Header */}
          <div className="mb-8">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#ffb400]/15 text-[#ffb400] border border-[#ffb400]/30 mb-4">
              {project.date || "Production Project"}
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight">
              {project.title}
            </h1>
          </div>

          {/* Preview Image */}
          <div className="relative h-[260px] sm:h-[420px] rounded-3xl overflow-hidden border border-white/10 shadow-2xl mb-10 bg-gray-900">
            <Image
              src={project.imageSrc}
              alt={project.imageAlt || project.title}
              fill
              priority
              sizes="(min-width: 1024px) 1024px, 100vw"
              className="object-cover"
            />
          </div>

          {/* Overview */}
          <section className="rounded-3xl border border-white/10 bg-[#0c101d]/90 p-6 sm:p-8 mb-8">
            <h2 className="text-xl sm:text-2xl font-bold text-[#ffb400] mb-4">
              Architecture & Project Overview
            </h2>
            <p className="text-gray-200 leading-relaxed text-base sm:text-lg">
              {project.description}
            </p>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap gap-3">
              {project.liveDemo && (
                <a
                  href={project.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-full font-black text-xs sm:text-sm uppercase tracking-wider bg-[#ff9900] text-black hover:bg-[#ffb400] transition"
                >
                  Visit Live Project →
                </a>
              )}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-full font-bold text-xs sm:text-sm uppercase tracking-wider border border-white/20 text-white hover:border-[#ff9900] hover:text-[#ff9900] transition"
                >
                  View GitHub Source
                </a>
              )}
              {project.playStoreLinks?.map((link, idx) => (
                <a
                  key={idx}
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-full font-bold text-xs sm:text-sm uppercase tracking-wider bg-emerald-600 text-white hover:bg-emerald-500 transition"
                >
                  Play Store {project.playStoreLinks.length > 1 ? `#${idx + 1}` : ""}
                </a>
              ))}
              <Link
                href="/contact"
                className="px-6 py-3 rounded-full font-bold text-xs sm:text-sm uppercase tracking-wider border border-[#ff9900]/50 text-[#ff9900] hover:bg-[#ff9900]/10 transition"
              >
                Hire / Build Similar System
              </Link>
            </div>
          </section>

          {/* Tech Stack */}
          {project.techs?.length > 0 && (
            <section className="rounded-3xl border border-white/10 bg-[#0c101d]/90 p-6 sm:p-8 mb-12">
              <h2 className="text-xl font-bold text-white mb-4">
                Technologies & Architecture Stack
              </h2>
              <div className="flex flex-wrap gap-2.5">
                {project.techs.map((tag) => (
                  <span
                    key={tag}
                    className="px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold bg-gray-900 border border-gray-700 text-gray-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* Related Projects */}
          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">More Projects</h2>
              <Link href="/work" className="text-sm font-semibold text-[#ffb400] hover:underline">
                View All {projects.length} Projects →
              </Link>
            </div>
            <div className="grid sm:grid-cols-3 gap-5">
              {relatedProjects.map((rel) => {
                const relSlug = getProjectSlug(rel);
                return (
                  <Link
                    key={relSlug}
                    href={`/work/${relSlug}`}
                    className="group rounded-2xl border border-white/10 bg-[#0c101d]/80 p-5 hover:border-[#ff9900]/60 transition flex flex-col justify-between"
                  >
                    <div>
                      <h3 className="text-base font-bold text-white group-hover:text-[#ff9900] transition line-clamp-2 mb-2">
                        {rel.title}
                      </h3>
                      <p className="text-xs text-gray-400 line-clamp-3">
                        {rel.description}
                      </p>
                    </div>
                    <span className="mt-4 text-xs font-bold text-[#ffb400]">
                      View case study →
                    </span>
                  </Link>
                );
              })}
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
