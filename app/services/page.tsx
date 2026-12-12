import type { Metadata } from "next";
import Image from "next/image"
import Link from "next/link"
import PageHero from "@/components/PageHero"
import PageClose from "@/components/PageClose"
import JsonLd from "@/components/JsonLd";
import { DEFAULT_OG_IMAGE } from "@/app/lib/og";
import FounderByline from "@/components/FounderByline";
import SelectedWork from "@/components/SelectedWork";
import ArticleCallout from "@/components/ArticleCallout";
import { AppWindow, ChartColumn, Database, Gauge, Network, PencilLine, RefreshCw, ShieldCheck, Workflow, type LucideIcon } from "lucide-react";

export const metadata: Metadata = {
  title: "Web Design & Development Services",
  description:
    "Professional website design, development, and optimization — for small businesses directly, and as a white-label partner for agencies and strategy firms.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Web Design & Development Services | Black Lab Dev",
    description:
      "Professional website design, development, and optimization — for small businesses directly, and as a white-label partner for agencies and strategy firms.",
    url: "/services",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    title: "Web Design & Development Services | Black Lab Dev",
    description:
      "Website design, development, conversion optimization, and technical SEO — for small businesses and agency partners.",
    images: [DEFAULT_OG_IMAGE.url],
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://blacklabdev.com" },
    { "@type": "ListItem", position: 2, name: "Services", item: "https://blacklabdev.com/services" },
  ],
};

const serviceListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Web Design & Development Services",
  description: "Professional website design, development, and optimization services — for small businesses and as a white-label partner for agencies.",
  numberOfItems: 6,
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      item: {
        "@type": "Service",
        name: "Custom Web Development",
        url: "https://blacklabdev.com/services",
        description:
          "Custom website development built from the architecture out — WordPress, headless CMS, Shopify, or fully custom. No templates, no page builders.",
        provider: { "@type": "Organization", "@id": "https://blacklabdev.com/#business" },
      },
    },
    {
      "@type": "ListItem",
      position: 2,
      item: {
        "@type": "Service",
        name: "Software Engineering & Architecture",
        url: "https://blacklabdev.com/services",
        description:
          "Backend development, API design, data modeling, and architecture decisions with full accountability for the outcome.",
        provider: { "@type": "Organization", "@id": "https://blacklabdev.com/#business" },
      },
    },
    {
      "@type": "ListItem",
      position: 3,
      item: {
        "@type": "Service",
        name: "Performance, SEO & Optimization",
        url: "https://blacklabdev.com/services",
        description:
          "Core Web Vitals, technical SEO remediation, accessibility, and performance audits — real improvements with data attached.",
        provider: { "@type": "Organization", "@id": "https://blacklabdev.com/#business" },
      },
    },
    {
      "@type": "ListItem",
      position: 4,
      item: {
        "@type": "Service",
        name: "Business Systems Integration & Organizational Visibility",
        url: "https://blacklabdev.com/services#business-systems-integration",
        description:
          "System integrations, custom reporting and dashboards, data architecture, workflow automation, and custom business applications.",
        provider: { "@type": "Organization", "@id": "https://blacklabdev.com/#business" },
      },
    },
    {
      "@type": "ListItem",
      position: 5,
      item: {
        "@type": "Service",
        name: "Platform Audits & Technical Leadership",
        url: "https://blacklabdev.com/services",
        description:
          "Deep-dive audits of existing systems — surfaces the real problems and tells you plainly what to fix, what to leave alone, and what's quietly on fire.",
        provider: { "@type": "Organization", "@id": "https://blacklabdev.com/#business" },
      },
    },
    {
      "@type": "ListItem",
      position: 6,
      item: {
        "@type": "Service",
        name: "Website Maintenance",
        url: "https://blacklabdev.com/services/website-maintenance",
        description:
          "Monthly website maintenance: updates, backups, security monitoring, and small changes handled by the developer who built the site.",
        provider: { "@type": "Organization", "@id": "https://blacklabdev.com/#business" },
      },
    },
  ],
};

const services = [
  {
    title: "Custom Web Development",
    image: "/images/services/web-development.png",
    description: (
      <>
        <p className="mb-4">
          If your current site was born from a template and raised by a page builder,
          it's probably already showing its limits. I build from the architecture out —
          custom, deliberate, and designed to last longer than the next platform trend.
        </p>
        <p className="text-neutral-500 text-sm">
          WordPress, headless CMS, Shopify, or fully custom — the right tool for
          the problem, not the one I already had open.
        </p>
      </>
    ),
  },
  {
    title: "Software Engineering & Architecture",
    image: "/images/services/software-architecture.png",
    description: (
      <>
        <p className="mb-4">
          Someone has to actually read the codebase before touching it. That's the job.
          Backend development, API design, data modeling, and architecture decisions made
          by an engineer who's accountable for the outcome — not just the sprint velocity.
        </p>
        <p className="text-neutral-500 text-sm">
          Reliability, security, and systems your team won't dread opening — for when
          "we'll fix it later" has quietly become a load-bearing wall. Includes Cloudflare
          configuration, CDN and WAF setup, and uptime/performance monitoring.
        </p>
      </>
    ),
  },
  {
    title: "Performance, SEO & Optimization",
    image: "/images/services/performance-seo.png",
    description: (
      <>
        <p className="mb-4">
          A slow site isn't a cosmetic problem — it's revenue walking out the door.
          I dig into the actual numbers, fix what's broken at the source, and measure
          the difference. No vague recommendations. No findings buried in a PDF.
        </p>
        <p className="text-neutral-500 text-sm">
          Core Web Vitals, SEO remediation, accessibility, and performance audits —
          real improvements with data attached, not a report you file away and forget.
        </p>
      </>
    ),
  },
  {
    title: "Platform Audits & Technical Leadership",
    image: "/images/services/technical-leadership.png",
    description: (
      <>
        <p className="mb-4">
          Before you burn it down and rebuild, it's worth knowing what you actually have.
          I dig into existing systems, surface the real problems, and tell you plainly
          what to fix, what to leave alone, and what's quietly on fire.
        </p>
        <p className="text-neutral-500 text-sm">
          The go-to for teams replacing vendors, inheriting a mess, or tired of making
          expensive guesses about their own infrastructure.
        </p>
      </>
    ),
  },
];

const integrationServices: { title: string; body: string; icon: LucideIcon; href?: string; linkLabel?: string }[] = [
  {
    title: "System Integration",
    icon: Network,
    body: "Connect CRM, ERP, accounting, marketing, and operational platforms to improve how information moves throughout your business. That includes HubSpot, Salesforce, Marketo, Stripe, and custom APIs.",
  },
  {
    title: "Custom Reporting & Dashboards",
    icon: ChartColumn,
    body: "Bring relevant business information together in clear, accessible views designed around stakeholder responsibilities.",
  },
  {
    title: "Data Architecture",
    icon: Database,
    body: "Structure and organize information to support reliable reporting, consistency, and future growth.",
  },
  {
    title: "Workflow Automation",
    icon: Workflow,
    body: "Reduce manual processes and ensure important information reaches the right people at the right time.",
    href: "/laravel-development",
    linkLabel: "Laravel APIs and automation",
  },
  {
    title: "Custom Business Applications",
    icon: AppWindow,
    body: "Build internal tools and applications when existing software doesn't adequately support your processes or reporting needs.",
    href: "/services/custom-web-development",
    linkLabel: "Custom web development",
  },
];

const maintenanceItems: { title: string; body: string; icon: LucideIcon }[] = [
  {
    title: "Updates",
    icon: RefreshCw,
    body: "Software, plugin, and theme updates applied and checked, so nothing breaks quietly.",
  },
  {
    title: "Backups & Security",
    icon: ShieldCheck,
    body: "Regular backups and monitoring, and a fix if something goes wrong.",
  },
  {
    title: "Small Changes",
    icon: PencilLine,
    body: "New photos, hours, staff, or a landing page. Send it over and it gets done.",
  },
  {
    title: "Speed & Search Checks",
    icon: Gauge,
    body: "Load times and search health are watched so they don't slip after launch.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={[breadcrumbSchema, serviceListSchema]} />
      <main className="w-full bg-surface text-white">
      {/* ================= HERO ================= */}
      <PageHero
        label="Services"
        title="Web Design & Development Services That Hold Up"
        titleHighlight="That Hold Up"
        description="New websites, redesigns, and fixes for sites that are slow or not bringing in leads. I do the work myself, and I'll recommend the smallest project that solves the problem."
        backgroundImage="/images/services-hero-bg.jpg"
        imagePosition="48% 50%"
        badges={["No templates", "No handoffs", "Fixed quotes"]}
      />

      {/* ================= AUDIENCE SERVICE LINES ================= */}
      <section className="py-16 border-b border-neutral-800 bg-surface-raised/50">
        <div className="mx-auto max-w-375 px-6 sm:px-10 md:px-14 lg:px-20">
          <div className="mb-10">
            <span className="eyebrow inline-block mb-3 text-xs tracking-[0.2em] uppercase text-neutral-400 font-semibold">
              Who I Work With
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-white">Two Ways to Work With Me</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                label: "Small Business Website Design",
                href: "/services/small-business-website-design",
                description: "Custom, professional sites for growing businesses — built by a senior engineer, not a template.",
                color: "volt",
              },
              {
                label: "Conversion Optimization",
                href: "/services/conversion-optimization",
                description: "Audit, diagnose, and fix exactly why your site isn't generating qualified leads.",
                color: "blue",
              },
              {
                label: "Agency & Partner Services",
                href: "/partners",
                description: "White-label web development and technical SEO fulfillment for agencies and strategy firms.",
                color: "volt",
              },
            ].map((s) => {
              const border = s.color === "volt" ? "hover:border-neutral-500" : "hover:border-neutral-500";
              const text = s.color === "volt" ? "text-white" : "text-neutral-300";
              return (
                <Link
                  key={s.label}
                  href={s.href}
                  className={`group rounded-xl border border-neutral-800 bg-neutral-900/50 p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${border} flex flex-col`}
                >
                  <span className={`text-xs uppercase tracking-widest font-semibold mb-3 ${text}`}>{s.label}</span>
                  <p className="text-sm text-neutral-400 leading-relaxed grow group-hover:text-neutral-300 transition-colors duration-200">{s.description}</p>
                  <div className={`flex items-center gap-2 mt-5 text-sm font-semibold ${text}`}>
                    <span>Learn more</span>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= SERVICES ================= */}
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
                {"// Services"}
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-white">
                What I Do
              </h2>
            </div>
            <div className="flex-1 h-px bg-linear-to-r from-white/10 via-white/10 to-transparent" />
          </div>

          <div className="space-y-0">
            {services.map((service, index) => (
              <div
                key={service.title}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16 items-center py-6 md:py-9 relative ${
                  index < services.length - 1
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
                    {service.title}
                  </h2>

                  <div className="text-neutral-400 leading-relaxed">
                    {service.description}
                  </div>
                </div>

                {/* Image */}
                <div
                  className={`group relative h-95 w-full rounded-xl overflow-hidden border border-neutral-800 transition-all duration-500 hover:border-neutral-500 hover:shadow-[0_0_100px_rgba(255,255,255,0.1)] ${ index % 2 === 1 ?"lg:order-1" : ""
                  }`}
                >
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover opacity-65 group-hover:opacity-90 group-hover:scale-[1.05] transition-all duration-700"
                  />
                  {/* Dark overlay */}
                  <div className="absolute inset-0 bg-linear-to-br from-black/65 via-black/20 to-white/10 group-hover:to-white/5 transition-all duration-500" />
                  {/* Scanline texture */}
                  <div
                    className="absolute inset-0 opacity-[0.08] pointer-events-none"
                    style={{
                      backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.5) 2px, rgba(0,0,0,0.5) 4px)",
                    }}
                  />
                  {/* Top accent line */}
                  <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-white/10 to-transparent group-hover:via-white/27 transition-all duration-500" />
                  {/* Bottom accent line */}
                  <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-white/10 to-transparent group-hover:via-white/17 transition-all duration-500" />
                  {/* Corner glow */}
                  <div className="absolute top-0 right-0 w-40 h-40 bg-white/[0.04] blur-3xl rounded-full group-hover:bg-white/25 transition-all duration-500" />
                  <div className="absolute bottom-0 left-0 w-28 h-28 bg-white/[0.04] blur-2xl rounded-full group-hover:bg-white/20 transition-all duration-500" />
                  {/* Corner brackets */}
                  <div className="absolute top-3 left-3 w-5 h-5 border-t-2 border-l-2 border-neutral-800 group-hover:border-neutral-500 group-hover:w-8 group-hover:h-8 transition-all duration-300" />
                  <div className="absolute top-3 right-3 w-5 h-5 border-t-2 border-r-2 border-neutral-800 group-hover:border-neutral-500 group-hover:w-8 group-hover:h-8 transition-all duration-300" />
                  <div className="absolute bottom-3 left-3 w-5 h-5 border-b-2 border-l-2 border-neutral-800 group-hover:border-neutral-500 group-hover:w-8 group-hover:h-8 transition-all duration-300" />
                  <div className="absolute bottom-3 right-3 w-5 h-5 border-b-2 border-r-2 border-neutral-800 group-hover:border-neutral-500 group-hover:w-8 group-hover:h-8 transition-all duration-300" />
                  {/* Service label on hover */}
                  <div className="absolute bottom-5 left-5 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-400">
                    <span className="text-xs font-mono tracking-[0.2em] uppercase text-neutral-400">
                      {service.title}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* ================= WEBSITE MAINTENANCE ================= */}
      <section
        id="website-maintenance"
        aria-labelledby="maintenance-heading"
        className="scroll-mt-24 border-t border-neutral-800 bg-surface-raised/50 py-16 md:py-20"
      >
        <div className="mx-auto max-w-375 px-6 sm:px-10 md:px-14 lg:px-20">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:items-end">
            <div>
              <span className="eyebrow inline-block mb-3 text-xs tracking-[0.2em] uppercase text-neutral-400 font-semibold">
                After Launch
              </span>
              <h2 id="maintenance-heading" className="text-3xl md:text-5xl font-bold tracking-tight text-white">
                Website Maintenance
              </h2>
            </div>
            <p className="leading-relaxed text-neutral-400">
              A website needs looking after once it&apos;s live. With monthly maintenance, the person who built
              your site keeps it updated, backed up, and working, and makes the small changes as they come up.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {maintenanceItems.map(({ title, body, icon: Icon }) => (
              <div key={title} className="flex flex-col rounded-xl border border-neutral-800 bg-neutral-900/50 p-7">
                <span className="mb-5 flex h-11 w-11 items-center justify-center rounded-lg bg-[#a8b522] text-[#0f2138]" aria-hidden="true">
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <h3 className="mb-2 text-lg font-bold text-white">{title}</h3>
                <p className="text-sm leading-relaxed text-neutral-400">{body}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-neutral-400">
              Maintenance is scoped to your site and quoted after a short conversation.
            </p>
            <Link
              href="/services/website-maintenance"
              className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-neutral-300 transition-colors duration-200"
            >
              How maintenance works <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ================= INTEGRATION & VISIBILITY ================= */}
      <section
        id="business-systems-integration"
        aria-labelledby="integration-heading"
        className="band-navy watermark watermark-light scroll-mt-24 overflow-hidden py-20 md:py-24"
      >
        <div className="mx-auto max-w-375 px-6 sm:px-10 md:px-14 lg:px-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:items-end">
            <div>
              <span className="eyebrow mb-4 text-xs tracking-[0.2em] uppercase font-semibold">Connected Systems</span>
              <h2 id="integration-heading" className="text-3xl md:text-5xl font-bold tracking-tight text-white">
                Business Systems Integration <span className="text-neutral-400">&amp; Organizational Visibility</span>
              </h2>
            </div>
            <div className="space-y-4 leading-relaxed text-neutral-300">
              <p>
                Your business relies on multiple systems to operate. But when those systems don&apos;t communicate
                effectively, important information becomes fragmented, reporting becomes difficult, and decision-makers
                lose visibility into what&apos;s happening across the organization.
              </p>
              <p>
                Black Lab Development helps businesses connect their technology, streamline information flow, and make
                critical business data more accessible. From integrating existing platforms to developing custom
                applications and reporting solutions, Black Lab builds technology that helps organizations see the
                bigger picture.
              </p>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
            {integrationServices.map(({ title, body, icon: Icon, href, linkLabel }, i) => (
              <div
                key={title}
                className={`flex flex-col rounded-xl border border-neutral-700 bg-[#ffffff]/5 p-7 ${i < 3 ? "lg:col-span-2" : "lg:col-span-3"} ${i === 4 ? "md:col-span-2" : ""}`}
              >
                <span className="mb-5 flex h-11 w-11 items-center justify-center rounded-lg bg-[#a8b522] text-[#0f2138]" aria-hidden="true">
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <h3 className="mb-2 text-xl font-bold text-white">{title}</h3>
                <p className="grow text-sm leading-relaxed text-neutral-300">{body}</p>
                {href && (
                  <Link href={href} className="mt-5 inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#d3de5c] underline decoration-transparent underline-offset-4 transition-colors duration-200 hover:decoration-current">
                    {linkLabel} <span aria-hidden="true">→</span>
                  </Link>
                )}
              </div>
            ))}
          </div>

          <p className="mt-12 max-w-4xl border-l-4 border-volt-500 pl-6 text-xl md:text-2xl font-semibold leading-snug text-white">
            The goal isn&apos;t more software or more reports. It&apos;s giving your organization the visibility it needs to operate
            effectively and make informed decisions.
          </p>
          <ArticleCallout slug="your-business-has-the-data-why-cant-you-get-the-answers" />
        </div>
      </section>

      {/* ================= PROCESS ================= */}
      <section className="bg-charcoal py-16 md:py-24 border-t border-neutral-800 relative overflow-hidden">
        {/* Ambient glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-200 h-48 bg-white/[0.04] blur-[100px] pointer-events-none" />

        <div className="mx-auto max-w-375 px-6 sm:px-10 md:px-14 lg:px-20">
          {/* Section header */}
          <div className="flex items-center gap-6 mb-12 md:mb-16">
            <div>
              <span className="inline-block mb-3 text-xs tracking-[0.5em] uppercase text-white font-mono">
                {"// How I Work"}
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-white">
                The Process
              </h2>
            </div>
            <div className="flex-1 h-px bg-linear-to-r from-white/10 via-white/10 to-transparent" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/[0.04] rounded-xl overflow-hidden border border-neutral-800">
            {[
              {
                step: "01",
                title: "Discovery",
                body: "Before writing a line of code I need to understand what you're actually trying to solve — the business goal, the technical constraints, and where the current setup is failing. I'll talk with you, ask uncomfortable questions, and figure out if it's a fit.",
              },
              {
                step: "02",
                title: "Architecture",
                body: "I map out the technical approach: stack, integrations, data model, and anything that's going to bite you later if you get it wrong early. No code yet — just a clear plan so nothing gets built twice.",
              },
              {
                step: "03",
                title: "Build",
                body: "Hands on keyboard. I build incrementally, keep you looped in on real progress (not status theater), and make decisions in the open. You'll see working software early and often, not at the end of a long runway.",
              },
              {
                step: "04",
                title: "Review & QA",
                body: "Everything gets tested against real scenarios — not just happy paths. Performance, accessibility, cross-browser behavior, and the edge cases that always show up in production. I find the problems before your users do.",
              },
              {
                step: "05",
                title: "Launch",
                body: "Deployment is planned, not improvised. DNS, caching, redirects, monitoring — the details that make the difference between a clean cutover and a 2 a.m. fire. I stay available through go-live.",
              },
              {
                step: "06",
                title: "Iterate",
                body: "Shipping isn't the finish line. I track what the data shows after launch, flag what needs attention, and keep improving. If something isn't working, you'll hear it from me first — not from your bounce rate.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="bg-surface p-8 md:p-10 group hover:bg-surface-raised transition-colors duration-300 relative"
              >
                <div className="flex items-start gap-5 mb-5">
                  <span aria-hidden="true" className="text-4xl font-black font-mono text-white/10 leading-none tracking-tighter group-hover:text-white transition-colors duration-300 shrink-0 pt-1">
                    {item.step}
                  </span>
                  <div className="h-px w-10 bg-linear-to-r from-white/10 to-white/10 mt-5 shrink-0" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-white transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="text-sm text-neutral-500 leading-relaxed group-hover:text-neutral-400 transition-colors duration-300">
                  {item.body}
                </p>
                {/* Bottom accent on hover */}
                <div className="absolute bottom-0 left-8 right-8 h-px bg-linear-to-r from-transparent via-white/10 to-transparent group-hover:via-white/10 transition-all duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <SelectedWork />

      <FounderByline />

      {/* ================= CLOSE ================= */}
      <PageClose
        title="Not Sure Where to Start?"
        body="Tell me what isn't working, and I'll recommend the right fix — not the biggest project."
        secondaryHref="/work"
        secondaryLabel="View My Work"
      />
      </main>
    </>
  );
}
