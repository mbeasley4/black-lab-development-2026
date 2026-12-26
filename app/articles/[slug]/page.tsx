import Image from "next/image";
import RelatedServices from "@/components/RelatedServices";
import { getArticleLinks } from "@/lib/internalLinks";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PortableText } from "next-sanity";
import type { Metadata } from "next";
import { readClient as client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import HeroImage from "@/components/HeroImage";
import ReadingProgressBar from "@/components/ReadingProgressBar";
import AnimatedCard from "@/components/AnimatedCard";
import { DEFAULT_OG_IMAGE } from "@/app/lib/og";
import JsonLd from "@/components/JsonLd";
import { portableTextComponents } from "@/components/PortableTextComponents";

export const revalidate = 3600;

const POST_QUERY = `*[_type == "post" && slug.current == $slug][0] {
  _id,
  _updatedAt,
  title,
  slug,
  mainImage,
  publishedAt,
  body,
  "excerpt": pt::text(excerpt),
  "author": author->{ name, "url": url },
  "seoTitle": seo.title,
  "metaDescription": seo.metaDescription
}`;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await client.fetch(POST_QUERY, { slug });

  if (!article) {
    return { title: "Article Not Found" };
  }

  const title = article.seoTitle ? article.seoTitle : article.title;

  let description: string = article.metaDescription ?? article.excerpt ?? "";

  if (!description && article.body) {
    description = article.body
      .filter((block: PtBlock) => block._type === "block")
      .map((block: PtBlock) =>
        block.children?.map((child: PtChild) => child.text ?? "").join("") ?? ""
      )
      .join(" ");
  }

  if (!article.metaDescription && description.length > 157) {
    description = description.slice(0, 157) + "...";
  }

  if (!description) {
    description =
      "Technical article from Black Lab Development on web engineering, performance, and platform architecture.";
  }

  const canonical = `https://blacklabdev.com/articles/${slug}`;
  const ogImage = article.mainImage
    ? { url: urlFor(article.mainImage).width(1200).height(630).fit("crop").url(), width: 1200, height: 630, alt: article.title }
    : DEFAULT_OG_IMAGE;

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      type: "article",
      title,
      description,
      url: canonical,
      publishedTime: article.publishedAt ?? undefined,
      authors: [article.author?.url ?? "https://blacklabdev.com/about"],
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage.url],
    },
  };
}


const RELATED_POSTS_QUERY = `*[_type == "post" && slug.current != $slug] | order(publishedAt desc) [0...9] {
  _id,
  title,
  slug,
  mainImage,
  "excerpt": pt::text(excerpt),
  publishedAt
}`;

type PtChild = { text?: string };
type PtBlock = { _type: string; children?: PtChild[] };

// Stable pseudo-random order: varies by article, but is the same on every
// render, so the page can be cached and re-rendered without reshuffling.
function hashString(value: string): number {
    let hash = 0;
    for (let i = 0; i < value.length; i++) {
        hash = (hash * 31 + value.charCodeAt(i)) | 0;
    }
    return hash;
}

function extractText(body: PtBlock[]): string {
    if (!body) return "";
    return body
        .filter((block: PtBlock) => block._type === "block")
        .map((block: PtBlock) =>
            block.children?.map((child: PtChild) => child.text ?? "").join("") ?? ""
        )
        .join(" ");
}

function estimateReadTime(body: PtBlock[]): number {
    const text = extractText(body);
    const words = text.trim().split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.ceil(words / 200));
}

function countWords(body: PtBlock[]): number {
    const text = extractText(body);
    return text.trim().split(/\s+/).filter(Boolean).length;
}


function formatDate(date?: string | Date) {
  if (!date) return null;
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function ArticlePage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;

    const [article, relatedArticles] = await Promise.all([
        client.fetch(POST_QUERY, { slug }),
        client.fetch(RELATED_POSTS_QUERY, { slug }),
    ]);

    if (!article) {
        return notFound();
    }

    const readTime = estimateReadTime(article.body);
    const wordCount = countWords(article.body);
    const shuffledRelated = [...relatedArticles]
        .sort(
            (a: { slug: { current: string } }, b: { slug: { current: string } }) =>
                hashString(slug + a.slug.current) - hashString(slug + b.slug.current)
        )
        .slice(0, 3);

    const description = article.metaDescription ?? article.excerpt ?? "";
    const canonicalUrl = `https://blacklabdev.com/articles/${article.slug.current}`;

    // For the visible byline we want an internal, client-side navigation. The
    // stored author URL is an absolute blacklabdev.com URL (used as-is in the
    // structured data / OG tags), so collapse it to a same-origin pathname here
    // and fall back to /about.
    const authorHref = (() => {
        const url = article.author?.url;
        if (!url) return "/about";
        try {
            const parsed = new URL(url);
            if (parsed.hostname.replace(/^www\./, "") === "blacklabdev.com") {
                return `${parsed.pathname}${parsed.search}${parsed.hash}` || "/about";
            }
            return url;
        } catch {
            return url.startsWith("/") ? url : "/about";
        }
    })();

    const jsonLd = [
        {
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            "headline": article.title,
            "description": description,
            "datePublished": article.publishedAt,
            "dateModified": article._updatedAt ?? article.publishedAt,
            "wordCount": wordCount,
            "inLanguage": "en-US",
            "url": canonicalUrl,
            "mainEntityOfPage": { "@type": "WebPage", "@id": canonicalUrl },
            ...(article.mainImage && {
                "image": urlFor(article.mainImage).width(1200).url(),
            }),
            "author": {
                "@type": "Person",
                "name": article.author?.name ?? "Michael Beasley",
                "url": article.author?.url ?? "https://blacklabdev.com/about",
            },
            "publisher": {
                "@type": "Organization",
                "@id": "https://blacklabdev.com/#business",
                "name": "Black Lab Development",
                "url": "https://blacklabdev.com",
                "logo": {
                    "@type": "ImageObject",
                    "url": "https://blacklabdev.com/images/blacklabdevelopment.png",
                },
            },
        },
        {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
                { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://blacklabdev.com" },
                { "@type": "ListItem", "position": 2, "name": "Articles", "item": "https://blacklabdev.com/articles" },
                { "@type": "ListItem", "position": 3, "name": article.title, "item": canonicalUrl },
            ],
        },
    ];

    // Sanity asset refs end in "-<width>x<height>-<format>"
    const [, heroWidth, heroHeight] =
        article.mainImage?.asset?._ref?.match(/-(\d+)x(\d+)-/) ?? ["", "16", "9"];
    // Photos taller than 3:2 (portraits, squares) are cropped to 3:2 around the
    // image's hotspot, so every article hero is about the same height.
    const heroIsTall = Number(heroHeight) / Number(heroWidth) > 2 / 3;
    const heroSrc = !article.mainImage
        ? ""
        : heroIsTall
            ? urlFor(article.mainImage).width(1920).height(1280).fit("crop").url()
            : urlFor(article.mainImage).width(1920).url();
    const heroAspect = heroIsTall ? "3 / 2" : `${heroWidth} / ${heroHeight}`;

    return (
        <main className="bg-black text-white">
            <JsonLd data={jsonLd} />
            <ReadingProgressBar />

            {/* ================= HERO =================
                A landscape image shows whole, at its own aspect ratio, beside
                the title. Taller images are cropped to 3:2 around their hotspot. */}
            {article.mainImage && (
                <section className="hero-split watermark watermark-left watermark-light">
                    <div className="hero-split-body hero-split-body--framed">
                        <div className="mx-auto grid w-full max-w-375 grid-cols-1 items-center gap-8 px-6 sm:px-10 md:px-14 lg:grid-cols-2 lg:gap-12 lg:px-20">
                            <div
                                className="relative order-first w-full overflow-hidden rounded-2xl shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)] ring-4 ring-volt-500 lg:order-last"
                                style={{ aspectRatio: heroAspect }}
                            >
                                <HeroImage
                                    src={heroSrc}
                                    alt={article.mainImage.alt ?? article.title}
                                    sizes="(min-width: 1024px) 50vw, 100vw"
                                />
                            </div>

                            <div className="relative overflow-hidden rounded-2xl bg-[#ffffff] p-7 shadow-[0_30px_80px_-30px_rgba(15,33,56,0.45)] sm:p-10">
                                <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1.5 bg-volt-500" />
                                <span className="eyebrow inline-block mb-4 text-xs tracking-[0.2em] uppercase text-neutral-400 font-semibold">
                                    Article
                                </span>

                                <h1 className="text-[1.75rem] sm:text-4xl lg:text-[2.1rem] xl:text-[2.75rem] font-bold tracking-tight leading-[1.1] mb-6 text-balance">
                                    {article.title}
                                </h1>

                                {/* Metadata strip */}
                                <div className="flex flex-wrap items-center gap-2 text-sm text-neutral-400">
                                    {article.publishedAt && (
                                        <span>
                                            {new Date(article.publishedAt).toLocaleDateString("en-US", {
                                                year: "numeric",
                                                month: "long",
                                                day: "numeric",
                                            })}
                                        </span>
                                    )}
                                    {article.author?.name && (
                                        <>
                                            <span className="text-neutral-500">·</span>
                                            <span>
                                                by{" "}
                                                <Link
                                                    href={authorHref}
                                                    className="rounded-sm underline decoration-transparent underline-offset-2 transition-colors duration-200 hover:text-neutral-200 hover:decoration-current focus-visible:text-neutral-200 focus-visible:decoration-current focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
                                                >
                                                    {article.author.name}
                                                </Link>
                                            </span>
                                        </>
                                    )}
                                    {readTime > 0 && (
                                        <>
                                            <span className="text-neutral-500">·</span>
                                            <span>{readTime} min read</span>
                                        </>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* ================= CONTENT ================= */}
            <section className="mx-auto max-w-225 px-6 py-20">
                <div className="breadcrumb">
                    <Link
                        href="/articles"
                        className="inline-flex items-center gap-1 text-sm text-white hover:text-white mb-6 transition-colors"
                    >
                        Articles
                    </Link> &gt; <span className="text-sm text-neutral-400">{article.title}</span>
                </div>
                <article className="prose max-w-none">
                    {article.body && <PortableText value={article.body} components={portableTextComponents} />}
                </article>

                {/* Lighter next step for readers who aren't ready for a call */}
                <aside className="mt-14 rounded-2xl border border-neutral-800 bg-white/[0.03] p-6 sm:p-8">
                    <p className="text-lg font-semibold text-white">
                        Wondering how your own site holds up?
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-400 max-w-2xl">
                        Send me the address and I&apos;ll reply by email with the first few things I&apos;d fix and why. Free, short, and no call required.
                    </p>
                    <Link
                        href="/contact?type=review#contact-form"
                        className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-white underline decoration-volt-500 decoration-2 underline-offset-4 hover:decoration-current"
                    >
                        Get a quick site review <span aria-hidden="true">→</span>
                    </Link>
                </aside>

                {/* Related services — contextual links to the pages this topic leads to */}
                <RelatedServices
                    className="mt-16 pt-10 border-t border-neutral-800"
                    heading="Put This Into Practice"
                    links={getArticleLinks(article.title, article.excerpt)}
                />

                {/* Author bio — expertise signal for AI systems */}
                <div className="mt-16 pt-10 border-t border-neutral-800">
                    <div className="flex items-start gap-6">
                        <div className="shrink-0 w-14 h-14 rounded-full overflow-hidden border border-neutral-700">
                            <img
                                src="/images/michael-beasley-sm-v2.webp"
                                alt="Michael Beasley"
                                className="w-full h-full object-cover object-top"
                                width={56}
                                height={56}
                            />
                        </div>
                        <div>
                            <p className="text-xs uppercase tracking-widest text-neutral-400 mb-1">Written by</p>
                            <Link
                                href={authorHref}
                                className="text-base font-semibold text-white hover:text-neutral-300 transition-colors duration-200"
                            >
                                Michael Beasley
                            </Link>
                            <p className="text-sm text-neutral-400 mt-0.5 mb-3">
                                Senior Web Developer &amp; Founder, Black Lab Development
                            </p>
                            <p className="text-sm text-neutral-400 leading-relaxed max-w-xl">
                                Michael Beasley is a Cincinnati-based web developer with 15+ years of experience building websites for small businesses, agencies, and national brands. He specializes in custom web design and development, conversion optimization, technical SEO, and Next.js / WordPress builds.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
            {/* ================= RELATED ARTICLES ================= */}
            {shuffledRelated.length > 0 && (
              <section className="relative py-24 overflow-hidden">
                {/* Neon ambient glow */}

                {/* Top accent line */}
                <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-white/10 to-transparent" />

                <div className="relative mx-auto max-w-375 px-6 sm:px-10 md:px-14 lg:px-20">
                  {/* Section heading */}
                  <div className="mb-12 flex flex-col items-center text-center">
                    <span className="eyebrow inline-block mb-3 text-xs tracking-[0.2em] uppercase text-neutral-400 font-semibold">
                      Continue Reading
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
                      Related{" "}
                      <span className="text-neutral-500 drop-shadow-[0_0_12px_rgba(34,211,238,0.6)]">
                        Articles
                      </span>
                    </h2>
                    <div className="mt-4 w-16 h-px bg-linear-to-r from-transparent via-white/10 to-transparent" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 items-stretch">
                    {shuffledRelated.map((a, index: number) => (
                      <AnimatedCard key={a._id} delay={index * 80}>
                        <Link
                          href={`/articles/${a.slug?.current}`}
                          className="h-full group flex flex-col rounded-xl overflow-hidden bg-neutral-950 border border-neutral-800 hover:border-neutral-500 transition-colors duration-300 shadow-[0_0_0_0_rgba(34,211,238,0)] hover:shadow-[0_0_24px_-4px_rgba(34,211,238,0.25)]"
                        >
                          <div className="relative h-52 overflow-hidden">
                            <Image
                              src={a.mainImage ? urlFor(a.mainImage).width(800).url() : "/images/articles/default.jpg"}
                              alt={a.title}
                              fill
                              className="object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                            />
                            {/* Image neon overlay on hover */}
                            <div className="absolute inset-0 bg-linear-to-t from-neutral-950 via-transparent to-transparent" />
                            <div className="absolute inset-0 bg-white/[0.04] group-hover:bg-white/5 transition-colors duration-300" />
                          </div>

                          <div className="p-6 flex flex-col grow">
                            {a.publishedAt && (
                              <time
                                dateTime={new Date(a.publishedAt).toISOString()}
                                className="block mb-2 text-xs uppercase tracking-widest text-neutral-500"
                              >
                                {formatDate(a.publishedAt)}
                              </time>
                            )}

                            <h3 className="text-lg font-semibold mb-3 text-neutral-200 group-hover:text-white transition-colors duration-300 leading-snug">
                              {a.title}
                            </h3>

                            <p className="text-neutral-500 text-sm leading-relaxed line-clamp-3 grow">
                              {a.excerpt}
                            </p>

                            <div className="mt-4 flex items-center gap-1 text-xs text-white font-medium opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300">
                              Read article
                              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                              </svg>
                            </div>
                          </div>
                        </Link>
                      </AnimatedCard>
                    ))}
                  </div>
                </div>

                {/* Bottom accent line */}
                <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-white/10 to-transparent" />
              </section>
            )}
        </main>
    );
}
