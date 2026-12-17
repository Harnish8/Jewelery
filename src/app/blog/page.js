import Link from "next/link";
import BlogList from "@/components/sections/blog/BlogList";
import { posts } from "@/data/blogPosts";
import { IconArrowRight } from "@/components/Icons";
import {
    RevealOnScroll,
    SectionBgTransition,
    TextSplitReveal,
} from "@/components/LuxuryEffects";
import { ogMeta } from "@/lib/seo";

export const metadata = {
    title: "Jewellery Blog | Diamond, Gold & Gemstone Guides | GR Jewellers Anand",
    description:
        "Read expert jewellery guides from GR Jewellers in Anand: diamond 4Cs, lab-grown vs natural diamonds, gold purity and hallmarking, gemstones, custom rings and jewellery care.",
    alternates: {
        canonical: "/blog",
    },
    ...ogMeta({
        title: "Jewellery Blog | GR Jewellers Anand",
        description:
            "Expert guides on diamonds, gold purity, gemstones, custom rings and jewellery care.",
        path: "/blog",
    }),

};

const blogJsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "GR Jewellers Blog",
    url: "https://grjewellers.co.in/blog/",
    publisher: {
        "@type": "Organization",
        name: "GR Jewellers",
        url: "https://grjewellers.co.in/",
    },
    blogPost: posts.map((p) => ({
        "@type": "BlogPosting",
        headline: p.title,
        description: p.excerpt,
        datePublished: p.date,
        articleSection: p.category,
        image: `https://grjewellers.co.in${p.image}`,
        author: { "@type": "Organization", name: "GR Jewellers" },
    })),
};

export default function BlogPage() {
    return (
        <div className="bg-[#FBF8F3] text-[#1D1D1D] font-sans selection:bg-[#1B4341] selection:text-white">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }}
            />

            {/* Hero */}
            <section className="relative bg-[#F5EDE1] border-b border-[#EADFC9] overflow-hidden">
                <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#EADFC9]/60 blur-3xl pointer-events-none" />
                <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#1B4341]/10 blur-3xl pointer-events-none" />

                <div className="relative max-w-4xl mx-auto px-6 lg:px-16 pt-16 pb-20 text-center">
                    <RevealOnScroll mode="fade-in-up">
                        <nav className="flex items-center justify-center gap-2 text-[11px] uppercase tracking-[0.25em] text-[#1B4341]/70 mb-8">
                            <Link href="/" className="hover:text-[#1B4341] transition-colors">
                                Home
                            </Link>
                            <span>/</span>
                            <span className="text-[#1B4341] font-semibold">Blog</span>
                        </nav>
                    </RevealOnScroll>

                    <RevealOnScroll mode="fade-in-up" delay={80}>
                        <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#1B4341] bg-[#EADFC9]/60 px-4 py-2 rounded-full inline-block mb-6 shadow-sm">
                            The GR Journal
                        </span>
                    </RevealOnScroll>

                    <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif font-light text-[#1B4341] leading-[1.1]">
                        <TextSplitReveal
                            text="Jewellery Wisdom,"
                            type="words"
                            delay={150}
                            className="justify-center"
                        />
                        <br />
                        <TextSplitReveal
                            text="Shared With Care"
                            type="words"
                            delay={320}
                            className="justify-center"
                        />
                    </h1>

                    <RevealOnScroll mode="fade-in-up" delay={550}>
                        <p className="mt-6 text-sm sm:text-base text-[#555] font-light max-w-xl mx-auto leading-relaxed">
                            Practical guides on diamonds, gold, gemstones, custom design and
                            jewellery care, written by the GR Jewellers team to help you buy
                            with confidence.
                        </p>
                    </RevealOnScroll>
                </div>
            </section>

            <BlogList />

            {/* CTA */}
            <SectionBgTransition
                bgInView="bg-[#1B4341] text-white"
                bgOutView="bg-[#FBF8F3] text-[#1D1D1D]"
                className="py-24 px-6 lg:px-16 mt-8"
            >
                <RevealOnScroll mode="fade-in-up" className="max-w-3xl mx-auto text-center">
                    <span className="text-xs uppercase tracking-[0.25em] text-amber-200 font-semibold block mb-3">
                        Still Have Questions?
                    </span>
                    <h2 className="text-4xl sm:text-6xl font-serif font-light leading-tight">
                        <TextSplitReveal
                            text="Let Our Experts Guide You"
                            type="words"
                            className="justify-center"
                        />
                    </h2>
                    <p className="mt-6 text-sm sm:text-base text-zinc-300 font-light max-w-lg mx-auto leading-relaxed">
                        Whether you are choosing a diamond, planning wedding jewellery or
                        designing something bespoke, visit our showroom in Anand and we
                        will help you decide.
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
        </div>
    );
}