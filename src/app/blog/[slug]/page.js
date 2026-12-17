/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { notFound } from "next/navigation";
import { posts } from "@/data/blogPosts";
import ArticleBody from "@/components/sections/blog/ArticleBody";
import BlogCard, { formatDate } from "@/components/sections/blog/BlogCard";
import { IconArrowRight, IconArrowLeft } from "@/components/Icons";
import {
  RevealOnScroll,
  SectionBgTransition,
  TextSplitReveal,
} from "@/components/LuxuryEffects";
import { ogMeta, DEFAULT_OG_IMAGE } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = posts.find((p) => p.id === slug);
  if (!post) return {};

  return {
    title: `${post.title} | GR Jewellers Anand`,
    description: post.excerpt,
    alternates: { canonical: `/${post.id}` },
    ...ogMeta({
      title: post.title,
      description: post.excerpt,
      path: `/${post.id}`,
      image: post.ogImage || DEFAULT_OG_IMAGE,
      type: "article",
      publishedTime: post.date,
    }),
  };
}

export default async function BlogArticlePage({ params }) {
  const { slug } = await params;
  const post = posts.find((p) => p.id === slug);
  if (!post) notFound();

  // Related: same category first, then the rest. Max 3.
  const others = posts.filter((p) => p.id !== post.id);
  const related = [
    ...others.filter((p) => p.category === post.category),
    ...others.filter((p) => p.category !== post.category),
  ].slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    articleSection: post.category,
    image: `https://grjewellers.co.in${post.image}`,
    mainEntityOfPage: `https://grjewellers.co.in/blog/${post.id}/`,
    author: { "@type": "Organization", name: "GR Jewellers" },
    publisher: {
      "@type": "Organization",
      name: "GR Jewellers",
      url: "https://grjewellers.co.in/",
    },
  };

  return (
    <div className="bg-[#FBF8F3] text-[#1D1D1D] font-sans selection:bg-[#1B4341] selection:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Article hero */}
      <section className="relative bg-[#F5EDE1] border-b border-[#EADFC9] overflow-hidden">
        <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#EADFC9]/60 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#1B4341]/10 blur-3xl pointer-events-none" />

        <div className="relative max-w-4xl mx-auto px-6 lg:px-16 pt-14 pb-28 text-center">
          <RevealOnScroll mode="fade-in-up">
            <nav className="flex flex-wrap items-center justify-center gap-2 text-[11px] uppercase tracking-[0.25em] text-[#1B4341]/70 mb-8">
              <Link href="/" className="hover:text-[#1B4341] transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link
                href="/blog"
                className="hover:text-[#1B4341] transition-colors"
              >
                Blog
              </Link>
              <span>/</span>
              <span className="text-[#1B4341] font-semibold">
                {post.category}
              </span>
            </nav>
          </RevealOnScroll>

          <RevealOnScroll mode="fade-in-up" delay={80}>
            <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#1B4341] bg-[#EADFC9]/60 px-4 py-2 rounded-full inline-block mb-6 shadow-sm">
              {post.category}
            </span>
          </RevealOnScroll>

          <RevealOnScroll mode="fade-in-up" delay={160}>
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-serif font-light text-[#1B4341] leading-[1.12]">
              {post.title}
            </h1>
          </RevealOnScroll>

          <RevealOnScroll mode="fade-in-up" delay={300}>
            <p className="mt-6 text-[11px] uppercase tracking-[0.2em] text-[#777]">
              By GR Jewellers &bull; {formatDate(post.date)} &bull;{" "}
              {post.readTime}
            </p>
          </RevealOnScroll>
        </div>
      </section>

      {/* Cover image overlapping the hero */}
      <div className="relative max-w-5xl mx-auto px-6 lg:px-16 -mt-16">
        <RevealOnScroll mode="scale-up">
          <div className="aspect-[16/8] rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-[#EADFC9]">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>
        </RevealOnScroll>
      </div>

      {/* Article body */}
      <article className="max-w-3xl mx-auto px-6 lg:px-0 pt-14 pb-16">
        <RevealOnScroll mode="fade-in-up">
          <p className="text-xl sm:text-2xl font-serif text-[#1D1D1D] leading-relaxed border-b border-[#EADFC9] pb-8">
            {post.excerpt}
          </p>
        </RevealOnScroll>

        <ArticleBody content={post.content} />

        <div className="mt-14 pt-8 border-t border-[#EADFC9]">
          <Link
            href="/blog"
            className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-[#1B4341] hover:gap-4 transition-all"
          >
            <IconArrowLeft className="w-4 h-4" />
            Back to all articles
          </Link>
        </div>
      </article>

      {/* CTA */}
      <SectionBgTransition
        bgInView="bg-[#1B4341] text-white"
        bgOutView="bg-[#FBF8F3] text-[#1D1D1D]"
        className="py-24 px-6 lg:px-16"
      >
        <RevealOnScroll mode="fade-in-up" className="max-w-3xl mx-auto text-center">
          <span className="text-xs uppercase tracking-[0.25em] text-amber-200 font-semibold block mb-3">
            Let&rsquo;s Make It Personal
          </span>
          <h2 className="text-4xl sm:text-6xl font-serif font-light leading-tight">
            <TextSplitReveal
              text="Talk To Our Jewellery Experts"
              type="words"
              className="justify-center"
            />
          </h2>
          <p className="mt-6 text-sm sm:text-base text-zinc-300 font-light max-w-lg mx-auto leading-relaxed">
            Found this guide useful? Visit our Anand showroom for personal
            advice on diamonds, gold, gemstones and custom jewellery designed
            around you.
          </p>
          <div className="mt-10">
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 bg-white text-[#1B4341] px-10 py-4.5 rounded-full text-xs font-bold tracking-widest uppercase hover:bg-amber-200 transition-all shadow-lg transform hover:-translate-y-0.5"
            >
              <span>Enquire Now</span>
              <IconArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </RevealOnScroll>
      </SectionBgTransition>

      {/* Related articles (sits just above the footer) */}
      {related.length > 0 && (
        <section className="py-20 px-6 lg:px-16 max-w-7xl mx-auto">
          <RevealOnScroll mode="fade-in-up" className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#1B4341] block mb-3">
              Keep Reading
            </span>
            <h2 className="text-3xl sm:text-5xl font-serif font-light text-[#1B4341] leading-tight">
              Related Articles
            </h2>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {related.map((p, i) => (
              <BlogCard key={p.id} post={p} index={i} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/blog"
              className="inline-flex items-center gap-3 border border-[#1B4341] text-[#1B4341] px-8 py-3.5 rounded-full text-xs font-bold tracking-widest uppercase hover:bg-[#1B4341] hover:text-white transition-all"
            >
              View All Articles
              <IconArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}
