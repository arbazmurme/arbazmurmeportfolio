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

function BlogCard({ post, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className="group bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl overflow-hidden border border-gray-700 hover:border-[#ffb400]/50 transition-all"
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
        <div className="flex items-center gap-4 text-xs text-gray-400 mb-3">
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
          <h2 className="text-xl font-bold text-white mb-3 group-hover:text-[#ffb400] transition line-clamp-2">
            {post.title}
          </h2>
        </Link>

        <p className="text-gray-400 text-sm mb-4 line-clamp-3">
          {post.shortDescription}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {post.tags?.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="text-xs bg-gray-700 text-gray-300 px-2 py-1 rounded-full flex items-center gap-1"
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black py-20">
      <div className="max-w-7xl mx-auto px-4 md:pr-24">

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4">
            Advanced <span className="text-[#ffb400]">Blogs</span>
          </h1>
          <p className="text-gray-400">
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
            className="w-full md:w-72 shrink-0 px-6 py-3 bg-gray-800 border border-gray-700 rounded-full text-white focus:outline-none focus:border-[#ffb400]"
          />

          <div className="flex gap-2 flex-wrap">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => {
                  setSelectedCategory(category);
                  setCurrentPage(1);
                }}
                className={`px-4 py-2 rounded-full transition ${
                  selectedCategory === category
                    ? "bg-[#ffb400] text-black"
                    : "bg-gray-800 text-gray-400 hover:bg-gray-700"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        {paginatedPosts.length > 0 ? (
          <>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {paginatedPosts.map((post, index) => (
                <BlogCard key={post.slug} post={post} index={index} />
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
          <div className="inline-flex gap-10 p-6 bg-gray-900 rounded-2xl border border-gray-800">
            <div>
              <span className="text-2xl font-bold text-[#ffb400]">
                {posts.length}
              </span>
              <span className="text-gray-400 ml-2">Articles</span>
            </div>

            <div>
              <span className="text-2xl font-bold text-[#ffb400]">
                {new Set(posts.map((p) => p.category)).size}
              </span>
              <span className="text-gray-400 ml-2">Categories</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}