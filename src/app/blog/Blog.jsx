"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  CalendarIcon,
  ClockIcon,
  TagIcon,
} from "@heroicons/react/24/outline";
import { useState } from "react";
import { useTheme } from "@/context/ThemeContext";

function BlogCard({ post, index, isDark }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className={`group rounded-2xl overflow-hidden border hover:border-[#ffb400]/60 transition-all ${
        isDark
          ? "bg-gradient-to-br from-gray-900 to-gray-800 border-gray-700"
          : "bg-white border-gray-200 shadow-sm"
      }`}
    >
      {/* Banner */}
      <Link href={`/blog/${post.slug}`} className="block relative h-48">
        <Image
          src={post.featuredImage?.url}
          alt={post.featuredImage?.alt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover group-hover:scale-110 transition duration-700"
        />

        <span className="absolute top-4 left-4 bg-[#ffb400] text-black text-xs font-bold px-3 py-1 rounded-full">
          {post.category}
        </span>

        <span className="absolute top-4 right-4 bg-black/60 text-white text-xs px-3 py-1 rounded-full flex items-center gap-1">
          <ClockIcon className="w-3 h-3" />
          {post.readingTime}
        </span>
      </Link>

      {/* Content */}
      <div className="p-6">
        <div className={`flex items-center gap-4 text-xs mb-3 ${isDark ? "text-gray-400" : "text-gray-500"}`}>
          <span className="flex items-center gap-1">
            <CalendarIcon className="w-3 h-3" />
            {new Date(post.createdAt).toLocaleDateString("en-US", {
              year: "numeric",
              month: "short",
              day: "numeric",
              timeZone: "UTC",
            })}
          </span>
        </div>

        <Link href={`/blog/${post.slug}`}>
          <h2 className={`text-xl font-bold mb-3 group-hover:text-[#ffb400] transition line-clamp-2 ${isDark ? "text-white" : "text-gray-900"}`}>
            {post.title}
          </h2>
        </Link>

        <p className={`text-sm mb-4 line-clamp-3 ${isDark ? "text-gray-400" : "text-gray-600"}`}>
          {post.shortDescription}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {post.tags?.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className={`text-xs px-2 py-1 rounded-full flex items-center gap-1 ${
                isDark ? "bg-gray-700 text-gray-300" : "bg-gray-100 text-gray-700"
              }`}
            >
              <TagIcon className="w-3 h-3 text-[#ffb400]" />
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

const POSTS_PER_PAGE = 12;

export default function BlogPage({ posts = [] }) {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const categories = [
    "All",
    ...new Set(posts.map((post) => post.category)),
  ];

  const filteredPosts = posts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.shortDescription
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      post.tags?.some((tag) =>
        tag.toLowerCase().includes(searchTerm.toLowerCase())
      );

    const matchesCategory =
      selectedCategory === "All" ||
      post.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / POSTS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedPosts = filteredPosts.slice(
    (safePage - 1) * POSTS_PER_PAGE,
    safePage * POSTS_PER_PAGE
  );

  const featuredPosts =
    selectedCategory === "All" && !searchTerm.trim() && safePage === 1
      ? posts.filter((p) => p.featured).slice(0, 3)
      : [];

  return (
    <div
      className={`min-h-screen pt-16 pb-28 md:py-20 transition-colors duration-300 ${
        isDark
          ? "bg-gradient-to-br from-gray-950 via-gray-900 to-black text-white"
          : "text-gray-900"
      }`}
      style={{ backgroundColor: isDark ? "#060814" : "#fbf7f4" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:pr-24">

        {/* Header */}
        <div className="text-center mb-10 sm:mb-12">
          <h1 className={`text-3xl sm:text-5xl font-bold mb-4 ${isDark ? "text-white" : "text-gray-900"}`}>
            Advanced <span className="text-[#ffb400]">Blogs</span>
          </h1>
          <p className={isDark ? "text-gray-400" : "text-gray-600"}>
            Deep dive into MERN architecture, performance, and deployment.
          </p>
        </div>

        {/* Search */}
        <div className="mb-10 flex flex-col md:flex-row gap-4 justify-between items-start">
          <input
            type="text"
            placeholder="Search articles..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            className={`w-full md:w-72 shrink-0 px-6 py-3 border rounded-full focus:outline-none focus:border-[#ffb400] ${
              isDark
                ? "bg-gray-800 border-gray-700 text-white placeholder-gray-400"
                : "bg-white border-gray-300 text-gray-900 placeholder-gray-500"
            }`}
          />

          <div className="flex gap-2 flex-wrap">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => {
                  setSelectedCategory(category);
                  setCurrentPage(1);
                }}
                className={`px-3 py-1.5 text-xs sm:text-sm sm:px-4 sm:py-2 rounded-full transition ${
                  selectedCategory === category
                    ? "bg-[#ffb400] text-black font-semibold"
                    : isDark
                    ? "bg-gray-800 text-gray-300 hover:bg-gray-700"
                    : "bg-white border border-gray-300 text-gray-700 hover:bg-amber-50"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Featured 2027 Guides */}
        {featuredPosts.length > 0 && (
          <section className="mb-12" aria-labelledby="featured-guides-heading">
            <div className="flex items-center justify-between mb-5">
              <h2 id="featured-guides-heading" className={`text-xl font-bold flex items-center gap-2 ${isDark ? "text-white" : "text-gray-900"}`}>
                <span className="w-2 h-5 bg-[#ffb400] rounded-full" />
                Featured 2027 Guides
              </h2>
              <a
                href="/feed.xml"
                className="text-xs font-semibold text-[#ffb400] hover:underline"
              >
                RSS Feed
              </a>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {featuredPosts.map((post, index) => (
                <BlogCard key={`feat-${post.slug}`} post={post} index={index} isDark={isDark} />
              ))}
            </div>
          </section>
        )}

        {/* Grid */}
        {paginatedPosts.length > 0 ? (
          <>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {paginatedPosts.map((post, index) => (
                <BlogCard key={post.slug} post={post} index={index} isDark={isDark} />
              ))}
            </div>

            {totalPages > 1 && (
              <nav aria-label="Blog pagination" className="mt-12 flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setCurrentPage((p) => Math.max(1, p - 1));
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  disabled={safePage === 1}
                  className="px-4 py-2 rounded-full border border-gray-700 bg-gray-900 text-sm font-semibold text-gray-200 disabled:opacity-40 hover:border-[#ffb400] transition"
                >
                  Previous
                </button>
                <span className="text-sm text-gray-400 px-3">
                  Page <strong className="text-[#ffb400]">{safePage}</strong> of {totalPages}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setCurrentPage((p) => Math.min(totalPages, p + 1));
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  disabled={safePage === totalPages}
                  className="px-4 py-2 rounded-full border border-gray-700 bg-gray-900 text-sm font-semibold text-gray-200 disabled:opacity-40 hover:border-[#ffb400] transition"
                >
                  Next
                </button>
              </nav>
            )}
          </>
        ) : (
          <div className="text-center py-20 text-gray-400">
            No articles found.
          </div>
        )}

        {/* Stats */}
        <div className="mt-16 text-center">
          <div className={`inline-flex gap-6 sm:gap-10 p-4 sm:p-6 rounded-2xl border ${isDark ? "bg-gray-900 border-gray-800" : "bg-white border-gray-200"}`}>
            <div>
              <span className="text-2xl font-bold text-[#ffb400]">
                {posts.length}
              </span>
              <span className={`ml-2 ${isDark ? "text-gray-400" : "text-gray-600"}`}>Articles</span>
            </div>

            <div>
              <span className="text-2xl font-bold text-[#ffb400]">
                {new Set(posts.map((p) => p.category)).size}
              </span>
              <span className={`ml-2 ${isDark ? "text-gray-400" : "text-gray-600"}`}>Categories</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}