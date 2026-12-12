import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import PageClose from "@/components/PageClose";
import { DEFAULT_OG_IMAGE } from "@/app/lib/og";
import JsonLd from "@/components/JsonLd";
import FounderByline from "@/components/FounderByline";
import SelectedWork from "@/components/SelectedWork";

export const metadata: Metadata = {
  title: "Web Design & Development by Industry",
  description:
    "Website design and development for manufacturing, healthcare, ecommerce, professional services and education, built directly by a senior web developer.",
  alternates: { canonical: "/industries" },
  openGraph: {
    title: "Web Design & Development by Industry | Black Lab Dev",
    description:
      "Website design and development for manufacturing, healthcare, ecommerce, professional services and education, built directly by a senior web developer.",
    url: "/industries",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    title: "Web Design & Development by Industry | Black Lab Dev",
    description:
      "Website design and development for manufacturing, healthcare, ecommerce, professional services and education, built directly by a senior web developer.",
    images: [DEFAULT_OG_IMAGE.url],
  },
};

const industries = [
  {
    title: "Healthcare & Medical",
    href: "/industries/healthcare",
    image: "/images/industries/healthcare.png",
    description: (
      <>
        <p className="mb-4">
          Patients size up a practice by its website before they ever call. It has
          to load fast, work for everyone who visits, and make booking easy.
          I&apos;ve built and improved sites for a medical spa, a dermatology
          practice and a metabolic testing clinic.
        </p>
        <p className="text-neutral-500 text-sm">
          Online booking, accessible design, local search and ongoing support.
        </p>
      </>
    ),
  },
  {
    title: "Manufacturing & Industrial",
    href: "/industries/manufacturing",
    image: "/images/industries/manufacturing.png",
    description: (
      <>
        <p className="mb-4">
          Plenty of manufacturers run first-rate operations behind a website that
          hasn&apos;t changed in fifteen years. Buyers notice. I replace dated sites
          with searchable product catalogs and a clear path to a quote request,
          without losing the search rankings you already have.
        </p>
        <p className="text-neutral-500 text-sm">
          Product catalogs, quote requests, redirects that protect rankings, and
          lead tracking.
        </p>
      </>
    ),
  },
  {
    title: "Ecommerce",
    href: "/industries/ecommerce",
    image: "/images/industries/ecommerce.png",
    description: (
      <>
        <p className="mb-4">
          In ecommerce, a slow page isn&apos;t a minor inconvenience — it&apos;s a sale you
          didn&apos;t make. Every second of load time is a customer you lost to a competitor
          with a faster checkout. I fix the things that actually cost you money, with
          data to prove it.
        </p>
        <p className="text-neutral-500 text-sm">
          Shopify and WooCommerce stores, redesigns, and speed work measured
          against real sales numbers.
        </p>
      </>
    ),
  },
  {
    title: "Professional Services",
    href: "/industries/professional-services",
    image: "/images/industries/enterprise.png",
    description: (
      <>
        <p className="mb-4">
          For a financial advisor, a consultancy or an association, the website is
          the first test of credibility. It has to look established, explain what
          you do in plain language, and make it easy to start a conversation.
        </p>
        <p className="text-neutral-500 text-sm">
          Custom WordPress sites your team can update, built to earn trust and
          bring in inquiries.
        </p>
      </>
    ),
  },
  {
    title: "Education",
    href: "/industries/education",
    image: "/images/industries-education-hero-bg.jpg",
    description: (
      <>
        <p className="mb-4">
          A school produces a story a day, and most families read it on a phone.
          The site has to be easy for staff to publish to and easy for everyone
          to read. I designed and built Buzzworthy, the news site for Seven Hills
          School, on exactly that brief.
        </p>
        <p className="text-neutral-500 text-sm">
          News and editorial sites, accessible design, and templates a
          communications team can run without a developer.
        </p>
      </>
    ),
  },
];

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://blacklabdev.com/industries#webpage",
  name: "Web Design & Development by Industry",
  url: "https://blacklabdev.com/industries",
  description:
    "Website design and development for manufacturing, healthcare, ecommerce, professional services and education, built directly by a senior web developer.",
  publisher: { "@type": "Organization", "@id": "https://blacklabdev.com/#business" },
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://blacklabdev.com" },
      { "@type": "ListItem", position: 2, name: "Industries", item: "https://blacklabdev.com/industries" },
    ],
  },
};

const itemListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Industries Served by Black Lab Development",
  url: "https://blacklabdev.com/industries",
  numberOfItems: 5,
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Manufacturing & Industrial", url: "https://blacklabdev.com/industries/manufacturing" },
    { "@type": "ListItem", position: 2, name: "B2B & Professional Services", url: "https://blacklabdev.com/industries/professional-services" },
    { "@type": "ListItem", position: 3, name: "Healthcare & Life Sciences", url: "https://blacklabdev.com/industries/healthcare" },
    { "@type": "ListItem", position: 4, name: "Ecommerce & DTC", url: "https://blacklabdev.com/industries/ecommerce" },
    { "@type": "ListItem", position: 5, name: "Education", url: "https://blacklabdev.com/industries/education" },
  ],
};

export default function IndustriesPage() {
  return (
    <main className="w-full bg-surface text-white">
      <JsonLd data={[webPageSchema, itemListSchema]} />
      {/* ================= HERO ================= */}
      <PageHero
        label="Industries"
        title="Web Design and Development by Industry"
        titleHighlight="by Industry"
        description="I've built websites for manufacturers, clinics, online stores, professional firms and schools. Here's what matters most in each."
        backgroundImage="/images/industries-hero-bg.jpg"
        imagePosition="85% 50%"
        badges={["Manufacturing", "Healthcare", "Ecommerce", "Professional services", "Education"]}
      />

      {/* ================= INDUSTRIES ================= */}
      <section className="py-6 md:py-9 relative overflow-hidden">
        {/* Dot grid texture */}
        <div
          className="absolute inset-0 pointer-events-none opacity-15"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px)",
            backgroundSize: "44px 44px",
          }}
        />

        {/* Ambient glows */}

        <div className="mx-auto max-w-375 px-6 sm:px-10 md:px-14 lg:px-20">
          {/* Section header */}
          <div className="flex items-center gap-6 mb-6 md:mb-9">
            <div>
              <span className="inline-block mb-3 text-xs tracking-[0.5em] uppercase text-white font-mono">
                {"// Industries"}
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-white">
                Industries Served
              </h2>
            </div>
            <div className="flex-1 h-px bg-linear-to-r from-white/10 via-white/10 to-transparent" />
          </div>

          <div className="space-y-0">
            {industries.map((industry, index) => (
              <div
                key={industry.title}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16 items-center py-6 md:py-9 relative ${
                  index < industries.length - 1
                    ? "after:absolute after:bottom-0 after:left-0 after:right-0 after:h-px after:bg-linear-to-r after:from-transparent after:via-white/7 after:to-transparent"
                    : ""
                }`}
              >
                {/* Giant ghost number */}
                <div
                  className={`absolute text-[18rem] md:text-[22rem] font-black font-mono text-white/[0.06] pointer-events-none leading-none select-none top-0 ${
                    index % 2 === 1 ? "-right-4 text-right" : "-left-4"
                  }`}
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, "0")}
                </div>

                {/* Text */}
                <div className={`max-w-xl relative ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                  <div className="flex items-center gap-4 mb-6">
                    <span aria-hidden="true" className="text-5xl font-black font-mono text-white/10 leading-none tracking-tighter">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="h-px w-14 bg-linear-to-r from-white/10 to-white/10" />
                  </div>

                  <h2 className="text-3xl md:text-4xl font-bold mb-6 leading-snug text-white">
                    {industry.title}
                  </h2>

                  <div className="text-neutral-400 leading-relaxed">
                    {industry.description}
                  </div>
                  {industry.href && (
                    <Link
                      href={industry.href}
                      className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-neutral-300 transition-colors duration-200"
                    >
                      Learn more
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  )}
                </div>

                {/* Image */}
                <div
                  className={`group relative h-95 w-full rounded-xl overflow-hidden border border-neutral-800 transition-all duration-500 hover:border-neutral-500 hover:shadow-[0_0_100px_rgba(255,255,255,0.1)] ${ index % 2 === 1 ?"lg:order-1" : ""
                  }`}
                >
                  <Image
                    src={industry.image}
                    alt={industry.title}
                    fill
                    className="object-cover opacity-65 group-hover:opacity-90 group-hover:scale-[1.05] transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-linear-to-br from-black/65 via-black/20 to-white/10 group-hover:to-white/5 transition-all duration-500" />
                  <div
                    className="absolute inset-0 opacity-[0.08] pointer-events-none"
                    style={{
                      backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.5) 2px, rgba(0,0,0,0.5) 4px)",
                    }}
                  />
                  <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-white/10 to-transparent group-hover:via-white/27 transition-all duration-500" />
                  <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-white/10 to-transparent group-hover:via-white/17 transition-all duration-500" />
                  <div className="absolute top-0 right-0 w-40 h-40 bg-white/[0.04] blur-3xl rounded-full group-hover:bg-white/25 transition-all duration-500" />
                  <div className="absolute bottom-0 left-0 w-28 h-28 bg-white/[0.04] blur-2xl rounded-full group-hover:bg-white/20 transition-all duration-500" />
                  <div className="absolute top-3 left-3 w-5 h-5 border-t-2 border-l-2 border-neutral-800 group-hover:border-neutral-500 group-hover:w-8 group-hover:h-8 transition-all duration-300" />
                  <div className="absolute top-3 right-3 w-5 h-5 border-t-2 border-r-2 border-neutral-800 group-hover:border-neutral-500 group-hover:w-8 group-hover:h-8 transition-all duration-300" />
                  <div className="absolute bottom-3 left-3 w-5 h-5 border-b-2 border-l-2 border-neutral-800 group-hover:border-neutral-500 group-hover:w-8 group-hover:h-8 transition-all duration-300" />
                  <div className="absolute bottom-3 right-3 w-5 h-5 border-b-2 border-r-2 border-neutral-800 group-hover:border-neutral-500 group-hover:w-8 group-hover:h-8 transition-all duration-300" />
                  <div className="absolute bottom-5 left-5 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-400">
                    <span className="text-xs font-mono tracking-[0.2em] uppercase text-neutral-400">
                      {industry.title}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SelectedWork />

      <FounderByline />

      {/* ================= CLOSE ================= */}
      <PageClose
        title="Don't See Your Industry?"
        body="The fundamentals carry over: fast, credible sites built around how your buyers decide."
        secondaryHref="/services"
        secondaryLabel="Explore Services"
      />
    </main>
  );
}
