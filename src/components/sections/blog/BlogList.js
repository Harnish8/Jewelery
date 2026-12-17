/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import Link from "next/link";
import { RevealOnScroll } from "@/components/LuxuryEffects";
import { IconArrowRight } from "@/components/Icons";
import { posts, categories } from "@/data/blogPosts";
import BlogCard, { formatDate } from "@/components/sections/blog/BlogCard";

export default function BlogList() {
  const [active, setActive] = useState("All");

  const featured = posts.find((p) => p.featured);
  const filtered =
    active === "All" ? posts : posts.filter((p) => p.category === active);
  const gridPosts =
    active === "All" && featured
      ? filtered.filter((p) => p.id !== featured.id)
      : filtered;

  const usedCategories = categories.filter((c) =>
    posts.some((p) => p.category === c)
  );

  return (
    <section className="py-16 sm:py-20 px-6 lg:px-16 max-w-7xl mx-auto">
      {/* Category filter */}
      <RevealOnScroll mode="fade-in-up">
        <div
          className="flex flex-wrap justify-center gap-3 mb-14"
          role="tablist"
          aria-label="Filter articles by category"
        >
          {["All", ...usedCategories].map((cat) => (
            <button
              key={cat}
              role="tab"
              aria-selected={active === cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2.5 rounded-full text-[11px] font-bold uppercase tracking-widest border transition-all ${
                active === cat
                  ? "bg-[#1B4341] text-white border-[#1B4341] shadow-md"
                  : "bg-white text-[#1B4341] border-[#EADFC9] hover:border-[#1B4341]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </RevealOnScroll>

      {/* Featured article (only on the "All" view) */}
      {active === "All" && featured && (
        <RevealOnScroll mode="fade-in-up" className="mb-16">
          <Link
            href={`/blog/${featured.id}`}
            className="group text-left w-full grid grid-cols-1 lg:grid-cols-12 bg-white rounded-3xl border border-[#EADFC9] shadow-lg overflow-hidden hover:shadow-2xl transition-shadow"
            aria-label={`Read featured article: ${featured.title}`}
          >
            <div className="lg:col-span-6 relative aspect-[4/3] lg:aspect-auto lg:min-h-[420px] overflow-hidden bg-[#EADFC9]">
              <img
                src={featured.image}
                alt={featured.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <span className="absolute top-5 left-5 bg-white text-[#1B4341] text-[10px] uppercase tracking-widest px-4 py-2 rounded-full font-extrabold shadow">
                Featured
              </span>
            </div>
            <div className="lg:col-span-6 p-8 sm:p-12 flex flex-col justify-center">
              <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-[#777]">
                <span className="font-bold text-[#1B4341]">
                  {featured.category}
                </span>
                <span>&bull;</span>
                <span>{formatDate(featured.date)}</span>
                <span>&bull;</span>
                <span>{featured.readTime}</span>
              </div>
              <h2 className="mt-5 text-3xl sm:text-5xl font-serif font-light text-[#1B4341] leading-[1.1]">
                {featured.title}
              </h2>
              <p className="mt-5 text-sm sm:text-base text-[#666] font-light leading-relaxed">
                {featured.excerpt}
              </p>
              <span className="mt-8 inline-flex items-center gap-3 self-start bg-[#1B4341] text-white px-8 py-3.5 rounded-full text-xs font-bold tracking-widest uppercase group-hover:bg-[#122D2B] transition-colors">
                Read Article
                <IconArrowRight className="w-4 h-4" />
              </span>
            </div>
          </Link>
        </RevealOnScroll>
      )}

      {/* Article grid */}
      {gridPosts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {gridPosts.map((post, i) => (
            <BlogCard key={post.id} post={post} index={i} />
          ))}
        </div>
      ) : (
        <p className="text-center text-[#777] font-light py-16">
          No articles in this category yet. Please check back soon.
        </p>
      )}
    </section>
  );
}
