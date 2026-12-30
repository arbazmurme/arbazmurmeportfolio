"use client";

import Image from "next/image";
import Link from "next/link";
import ShareButton from "./ShareButton";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import { useTheme } from "@/context/ThemeContext";
import {
  CalendarIcon,
  ClockIcon,
  TagIcon,
  ChevronRightIcon,
  ArrowRightIcon,
} from "@heroicons/react/24/outline";

export default function BlogLayout({ post, relatedPosts = [], relatedProjects = [] }) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div
      className={`min-h-screen py-16 px-4 sm:px-6 md:pr-24 transition-colors duration-300 ${
        isDark
          ? "bg-gradient-to-br from-gray-950 via-gray-900 to-black text-gray-100"
          : "bg-[#fbf7f4] text-gray-900"
      }`}
    >
      <div className="max-w-4xl mx-auto">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className={`flex flex-wrap items-center gap-2 text-xs sm:text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}>
            <li>
              <Link href="/" className="hover:text-[#ffb400] transition">
                Home
              </Link>
            </li>
            <li>
              <ChevronRightIcon className={`w-3 h-3 ${isDark ? "text-gray-600" : "text-gray-400"}`} />
            </li>
            <li>
              <Link href="/blog" className="hover:text-[#ffb400] transition">
                Blog
              </Link>
            </li>
            {post.category && (
              <>
                <li>
                  <ChevronRightIcon className={`w-3 h-3 ${isDark ? "text-gray-600" : "text-gray-400"}`} />
                </li>
                <li>{post.category}</li>
              </>
            )}
            <li>
              <ChevronRightIcon className={`w-3 h-3 ${isDark ? "text-gray-600" : "text-gray-400"}`} />
            </li>
            <li className="text-[#d97706] dark:text-[#ffb400] font-medium truncate max-w-[200px] sm:max-w-xs">
              {post.title}
            </li>
          </ol>
        </nav>

        {/* Featured Image */}
        <div className={`relative h-[260px] sm:h-[380px] rounded-2xl overflow-hidden mb-8 shadow-2xl border ${isDark ? "border-gray-800" : "border-gray-200"}`}>
          <Image
            src={post.featuredImage.url}
            alt={post.featuredImage.alt || post.title}
            fill
            sizes="(min-width: 1024px) 896px, 100vw"
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
        </div>

        {/* Meta Info */}
        <div className={`flex flex-wrap items-center gap-4 sm:gap-6 text-sm mb-6 ${isDark ? "text-gray-400" : "text-gray-600"}`}>
          <span className="flex items-center gap-1.5">
            <CalendarIcon className="w-4 h-4 text-[#ffb400]" />
            {new Date(post.createdAt).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
              timeZone: "UTC",
            })}
          </span>

          <span className="flex items-center gap-1.5">
            <ClockIcon className="w-4 h-4 text-[#ffb400]" />
            {post.readingTime}
          </span>

          {post.difficulty && (
            <span className="px-3 py-1 bg-[#ffb400]/15 text-[#b45309] dark:text-[#ffb400] border border-[#ffb400]/30 rounded-full text-xs font-semibold">
              {post.difficulty}
            </span>
          )}

          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${isDark ? "bg-gray-800 text-gray-300" : "bg-gray-200 text-gray-800"}`}>
            {post.category}
          </span>
        </div>

        {/* Title */}
        <h1 className={`text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight mb-6 ${isDark ? "text-white" : "text-gray-900"}`}>
          {post.title}
        </h1>

        {/* Short Description */}
        <p className={`text-base sm:text-lg mb-8 border-l-4 border-[#ffb400] pl-4 italic py-3 rounded-r-xl ${isDark ? "text-gray-200 bg-gray-900/60" : "text-gray-700 bg-amber-50/70"}`}>
          {post.shortDescription}
        </p>

        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <div className="mb-12 flex flex-wrap gap-2 sm:gap-3">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className={`px-3 py-1 rounded-full text-xs sm:text-sm flex items-center gap-1 border transition ${
                  isDark
                    ? "bg-gray-800/80 hover:bg-gray-700 text-gray-200 border-gray-700"
                    : "bg-white hover:bg-amber-50 text-gray-800 border-gray-300"
                }`}
              >
                <TagIcon className="w-3.5 h-3.5 text-[#ffb400]" />#{tag}
              </span>
            ))}
          </div>
        )}

        {/* Table of Contents (Jump Links) */}
        {post.sections?.length > 1 && (
          <nav
            aria-label="Table of contents"
            className={`mb-10 p-5 rounded-2xl border ${
              isDark
                ? "bg-gray-900/60 border-gray-800"
                : "bg-white border-gray-200"
            }`}
          >
            <p className="text-xs font-bold uppercase tracking-widest text-[#d97706] dark:text-[#ffb400] mb-3">
              In This Guide
            </p>
            <ol className="grid sm:grid-cols-2 gap-2 text-sm">
              {post.sections.map((section, idx) => (
                <li key={idx}>
                  <a
                    href={`#section-${idx}`}
                    className={`hover:text-[#ffb400] transition-colors inline-flex items-center gap-2 ${
                      isDark ? "text-gray-300" : "text-gray-700"
                    }`}
                  >
                    <span className="text-[#ffb400] font-bold">{idx + 1}.</span>
                    <span>{section.title}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        {/* Blog Sections */}
        <article className="space-y-12">
          {post.sections.map((section, index) => (
            <section key={index} id={`section-${index}`} className="space-y-4 scroll-mt-20">
              {/* Section Title */}
              <h2 className={`text-2xl sm:text-3xl font-bold border-l-4 border-[#ffb400] pl-4 ${isDark ? "text-white" : "text-gray-900"}`}>
                {section.title}
              </h2>

              {/* Markdown Content */}
              <div className="blog-markdown break-words overflow-hidden">
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  rehypePlugins={[rehypeHighlight]}
                >
                  {section.content}
                </ReactMarkdown>
              </div>
            </section>
          ))}
        </article>

        {/* Author Bio Box (E-E-A-T, excluded from search snippets so article summary is used) */}
        <div
          data-nosnippet
          className={`mt-16 p-6 sm:p-8 rounded-2xl border shadow-xl flex flex-col sm:flex-row items-center sm:items-start gap-6 ${
            isDark
              ? "bg-gradient-to-br from-gray-900 to-gray-800 border-gray-700/80"
              : "bg-white border-gray-200"
          }`}
        >
          <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-[#ffb400] shrink-0">
            <Image
              src="/arbaz_murme.png"
              alt="Arbaz Murme"
              fill
              className="object-cover object-top"
            />
          </div>
          <div className="flex-1 text-center sm:text-left">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-2">
              <h3 className={`text-xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>Written by Arbaz Murme</h3>
              <span className="text-xs bg-[#ffb400]/20 text-[#b45309] dark:text-[#ffb400] px-2.5 py-0.5 rounded-full font-semibold">
                MERN Stack Developer
              </span>
            </div>
            <p className={`text-sm mb-4 leading-relaxed ${isDark ? "text-gray-300" : "text-gray-600"}`}>
              Arbaz Murme is a Full-Stack Engineer specializing in high-performance React & Next.js web applications, scalable backend microservices, and modern UI engineering.
            </p>
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs font-semibold">
              <Link
                href="/about"
                className="text-[#d97706] dark:text-[#ffb400] hover:underline inline-flex items-center gap-1"
              >
                About the Author <ArrowRightIcon className="w-3 h-3" />
              </Link>
              <Link
                href="/work"
                className={`${isDark ? "text-gray-300" : "text-gray-700"} hover:text-[#ffb400] transition`}
              >
                Projects
              </Link>
              <Link
                href="/contact"
                className={`${isDark ? "text-gray-300" : "text-gray-700"} hover:text-[#ffb400] transition`}
              >
                Hire / Contact
              </Link>
              <a
                href="https://www.linkedin.com/in/arbajmurme/"
                target="_blank"
                rel="noopener noreferrer"
                className={`${isDark ? "text-gray-300" : "text-gray-700"} hover:text-[#ffb400] transition`}
              >
                LinkedIn
              </a>
              <a
                href="https://github.com/arbazmurme"
                target="_blank"
                rel="noopener noreferrer"
                className={`${isDark ? "text-gray-300" : "text-gray-700"} hover:text-[#ffb400] transition`}
              >
                GitHub
              </a>
            </div>
          </div>
        </div>

        {/* Share Section */}
        <div className={`mt-8 pt-6 border-t ${isDark ? "border-gray-800" : "border-gray-200"}`}>
          <ShareButton title={post.title} description={post.shortDescription} />
        </div>

        {/* Related Production Projects (Cross-link Blog -> /work/[slug]) */}
        {relatedProjects.length > 0 && (
          <div className={`mt-12 pt-10 border-t ${isDark ? "border-gray-800" : "border-gray-200"}`}>
            <h2 className={`text-xl font-bold mb-5 flex items-center gap-2 ${isDark ? "text-white" : "text-gray-900"}`}>
              <span className="w-2 h-5 bg-[#ffb400] rounded-full" />
              Related Production Case Studies
            </h2>
            <div className="grid sm:grid-cols-2 gap-5">
              {relatedProjects.map((proj) => (
                <Link
                  key={proj.slug}
                  href={`/work/${proj.slug}`}
                  className={`group rounded-xl border p-5 transition hover:border-[#ffb400]/60 ${
                    isDark
                      ? "bg-gray-900/70 hover:bg-gray-800 border-gray-800"
                      : "bg-white hover:bg-amber-50/40 border-gray-200"
                  }`}
                >
                  <h3 className={`text-base font-bold group-hover:text-[#ffb400] transition mb-2 ${isDark ? "text-white" : "text-gray-900"}`}>
                    {proj.title}
                  </h3>
                  <p className={`text-xs line-clamp-2 ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                    {proj.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Related Articles (Internal Links for Crawlers & Users) */}
        {relatedPosts.length > 0 && (
          <div className={`mt-16 pt-12 border-t ${isDark ? "border-gray-800" : "border-gray-200"}`}>
            <h2 className={`text-2xl font-bold mb-6 flex items-center gap-2 ${isDark ? "text-white" : "text-gray-900"}`}>
              <span className="w-2 h-6 bg-[#ffb400] rounded-full" />
              Related Articles & Guides
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedPosts.map((related) => (
                <Link
                  key={related.slug}
                  href={`/blog/${related.slug}`}
                  className={`group block rounded-xl overflow-hidden border hover:border-[#ffb400]/60 transition p-5 flex flex-col justify-between ${
                    isDark
                      ? "bg-gray-900/80 hover:bg-gray-800 border-gray-800"
                      : "bg-white hover:bg-amber-50/40 border-gray-200"
                  }`}
                >
                  <div>
                    <span className="text-xs text-[#d97706] dark:text-[#ffb400] font-semibold uppercase tracking-wider block mb-2">
                      {related.category}
                    </span>
                    <h3 className={`text-base font-bold group-hover:text-[#ffb400] transition line-clamp-2 mb-2 ${isDark ? "text-white" : "text-gray-900"}`}>
                      {related.title}
                    </h3>
                    <p className={`text-xs line-clamp-3 ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                      {related.shortDescription}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs text-[#d97706] dark:text-[#ffb400] font-semibold group-hover:translate-x-1 transition-transform">
                    Read guide <ArrowRightIcon className="w-3 h-3" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

