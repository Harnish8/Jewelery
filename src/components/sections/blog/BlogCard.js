/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { RevealOnScroll, Card3DTilt } from "@/components/LuxuryEffects";
import { IconArrowRight } from "@/components/Icons";

export const formatDate = (iso) =>
  new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

export default function BlogCard({ post, index = 0 }) {
  return (
    <RevealOnScroll
      mode="fade-in-up"
      delay={(index % 3) * 120}
      className="flex"
    >
      <Card3DTilt
        spotlightColor="rgba(234, 223, 201, 0.35)"
        className="flex flex-col w-full bg-white rounded-3xl border border-[#EADFC9] shadow-md hover:shadow-xl transition-shadow"
      >
        <Link
          href={`/blog/${post.id}`}
          className="text-left flex flex-col h-full"
          aria-label={`Read article: ${post.title}`}
        >
          <div className="relative aspect-[4/3] overflow-hidden bg-[#EADFC9]">
            <img
              src={post.image}
              alt={post.title}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <span className="absolute top-4 left-4 bg-[#1B4341]/90 backdrop-blur-md text-white text-[10px] uppercase tracking-widest px-3 py-1.5 rounded-full font-bold">
              {post.category}
            </span>
          </div>

          <div className="p-6 flex flex-col flex-1">
            <div className="text-[10px] uppercase tracking-[0.2em] text-[#777]">
              {formatDate(post.date)} &bull; {post.readTime}
            </div>
            <h3 className="mt-3 text-2xl font-serif font-normal text-[#1B4341] leading-snug">
              {post.title}
            </h3>
            <p className="mt-3 text-sm text-[#666] font-light leading-relaxed line-clamp-3">
              {post.excerpt}
            </p>
            <span className="mt-auto pt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1B4341]">
              Read Article
              <IconArrowRight className="w-4 h-4" />
            </span>
          </div>
        </Link>
      </Card3DTilt>
    </RevealOnScroll>
  );
}
