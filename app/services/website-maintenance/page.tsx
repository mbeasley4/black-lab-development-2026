import type { Metadata } from "next";
import Link from "next/link";
import { Bot, Gauge, MessageCircleQuestion, PencilLine, RefreshCw, Search, ShieldCheck, type LucideIcon } from "lucide-react";
import PageHero from "@/components/PageHero";
import PageClose from "@/components/PageClose";
import QuickAnswerBlock from "@/components/QuickAnswerBlock";
import JsonLd from "@/components/JsonLd";
import FaqSection from "@/components/FaqSection";
import FounderByline from "@/components/FounderByline";
import SelectedWork from "@/components/SelectedWork";
import { DEFAULT_OG_IMAGE } from "@/app/lib/og";

const DESCRIPTION =
  "Monthly website maintenance from the developer who knows your site: updates, backups, security monitoring, speed checks and small changes handled for you, with ongoing SEO, AEO and GEO available.";

export const metadata: Metadata = {
  title: "Website Maintenance & Support",
  description: DESCRIPTION,
  alternates: { canonical: "/services/website-maintenance" },
  openGraph: {
    title: "Website Maintenance & Support | Black Lab Dev",
    description: DESCRIPTION,
    url: "/services/website-maintenance",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    title: "Website Maintenance & Support | Black Lab Dev",
    description: DESCRIPTION,
    images: [DEFAULT_OG_IMAGE.url],
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://blacklabdev.com" },
    { "@type": "ListItem", position: 2, name: "Services", item: "https://blacklabdev.com/services" },
    { "@type": "ListItem", position: 3, name: "Website Maintenance", item: "https://blacklabdev.com/services/website-maintenance" },
  ],
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Website Maintenance",
  serviceType: "Website Maintenance & Support",
  description: DESCRIPTION,
  provider: {
    "@type": "Organization",
    "@id": "https://blacklabdev.com/#business",
    name: "Black Lab Development",
    url: "https://blacklabdev.com",
    telephone: "+15135204362",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Cincinnati",
      addressRegion: "OH",
      addressCountry: "US",
    },
  },
  areaServed: { "@type": "Country", name: "United States" },
  url: "https://blacklabdev.com/services/website-maintenance",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What does website maintenance include?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Four things: software, plugin and theme updates that are applied and then checked; regular backups and security monitoring, with a fix if something goes wrong; the small changes that come up every month, like new photos, hours, staff or a landing page; and ongoing checks on load times and search health so they don't slip after launch. The exact mix is scoped to your site.",
      },
    },
    {
      "@type": "Question",
      name: "How much does website maintenance cost?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It depends on the site: the platform, how many plugins and integrations it runs, how often content changes, and how much hands-on work you want included each month. Maintenance is scoped to your site and quoted as a fixed monthly amount after a short conversation, so you know the number before you commit.",
      },
    },
    {
      "@type": "Question",
      name: "Do I really need maintenance if my site is working fine?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A site that is working fine today is running on software that keeps changing underneath it. Plugins release security fixes, browsers change, hosting platforms retire old versions, and a form can stop delivering without anyone noticing. Maintenance is how those things get caught on a quiet Tuesday instead of the week of your biggest campaign.",
      },
    },
    {
      "@type": "Question",
      name: "Can you maintain a website you didn't build?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Usually, yes. It starts with a review of how the site is built, what it depends on, and what state it's in, so we both know what I'd be taking on. If something needs to be fixed before it can be looked after responsibly, you'll hear that up front along with what it would take.",
      },
    },
    {
      "@type": "Question",
      name: "Can maintenance include SEO, AEO and GEO?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Ongoing search work can be added to a maintenance plan: SEO for traditional rankings, AEO (answer engine optimization) so your content can be pulled into direct answers, and GEO (generative engine optimization) so AI search tools can read and cite your site. The goal is to get your site onto the first page organically, or keep it there. Nobody can honestly guarantee a ranking, so what you get is steady work and a plain report of what changed.",
      },
    },
    {
      "@type": "Question",
      name: "Who actually does the work?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "I do. There's no support queue and no rotating team. When you send a request, it goes to the developer who knows how your site is put together, which is why small changes stay small.",
      },
    },
    {
      "@type": "Question",
      name: "What happens if something breaks?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You tell me, or more often I tell you. Backups mean there's a known-good version to restore, and monitoring means problems tend to surface before a customer reports them. I find the cause, fix it, and let you know in plain language what happened and what changed.",
      },
    },
  ],
};

const included: { title: string; body: string; icon: LucideIcon }[] = [
  {
    title: "Updates, Applied and Checked",
    icon: RefreshCw,
    body: "Core software, plugins and themes are kept current. Each round is checked afterward, because an update that quietly breaks the contact form isn't much of an update.",
  },
  {
    title: "Backups & Security",
    icon: ShieldCheck,
    body: "Regular backups you can actually restore from, plus monitoring for the things that go wrong on live sites. If something does, it gets fixed.",
  },
  {
    title: "Small Changes, Done",
    icon: PencilLine,
    body: "New photos, new hours, a new team member, a landing page for next month's promotion. Send it over and it gets done, without opening a project for it.",
  },
  {
    title: "Speed & Search Checks",
    icon: Gauge,
    body: "Load times and search health are watched after launch, so the site you paid to make fast stays that way.",
  },
];

const search: { title: string; label: string; body: string; icon: LucideIcon }[] = [
  {
    title: "SEO",
    label: "Search engine optimization",
    icon: Search,
    body: "The fundamentals, kept up month after month: technical health, page titles and descriptions, internal links, local listings, and content aimed at what your customers actually search for.",
  },
  {
    title: "AEO",
    label: "Answer engine optimization",
    icon: MessageCircleQuestion,
    body: "Pages written to answer real questions clearly and up front, so search engines and voice assistants can lift the answer straight from your site instead of a competitor's.",
  },
  {
    title: "GEO",
    label: "Generative engine optimization",
    icon: Bot,
    body: "Content that AI search tools can crawl, understand and cite. Mostly that means clear structure, specifics and accuracy. No magic files, no tricks that stop working next quarter.",
  },
];

const neglect = [
  "A plugin update breaks the booking form, and nobody notices for three weeks",
  "The site gets slower every few months as things pile up",
  "A security patch ships and sits uninstalled",
  "The only backup is the one the host may or may not be taking",
  "A simple text change turns into a week of emails with someone new",
];

const steps = [
  {
    step: "01",
    title: "A Look Under the Hood",
    body: "I review how your site is built, what it depends on, and what shape it's in. If I built it, this part is short.",
  },
  {
    step: "02",
    title: "A Scope That Fits Your Site",
    body: "You get a plain description of what's covered each month and a fixed monthly quote. No tiers named after precious metals.",
  },
  {
    step: "03",
    title: "Quiet, Regular Upkeep",
    body: "Updates, backups and checks happen on a schedule. You hear from me when something needs a decision, not every time I do my job.",
  },
  {
    step: "04",
    title: "Requests Go Straight to Me",
    body: "Need a change? Send it. It goes to the person who knows the site, and it gets done.",
  },
];

export default function WebsiteMaintenancePage() {
  return (
    <>
      <JsonLd data={[breadcrumbSchema, serviceSchema, faqSchema]} />
      <main className="w-full bg-black text-white">
        <PageHero
          label="Website Maintenance"
          title="Website Maintenance From the Developer Who Knows Your Site"
          titleHighlight="From the Developer Who Knows Your Site"
          description="A website needs looking after once it's live. I keep yours updated, backed up, fast and working, and handle the small changes as they come up."
          backgroundImage="/images/services-hero-bg.jpg"
          badges={["Updates & backups", "Small changes handled", "SEO, AEO & GEO available", "Direct with the developer"]}
        />

        <QuickAnswerBlock
          question="What is website maintenance?"
          answer="Website maintenance is the ongoing work that keeps a live site secure, fast and accurate: applying and testing software updates, taking backups, monitoring for security and uptime problems, checking load times and search health, and making the small content and layout changes a business needs month to month."
        />

        {/* Hero CTAs */}
        <section className="border-b border-neutral-800 bg-neutral-950/50">
          <div className="mx-auto max-w-375 px-6 sm:px-10 md:px-14 lg:px-20 py-8 flex flex-wrap gap-4">
            <Link href="/contact" className="btn btn-primary">
              Ask About Maintenance →
            </Link>
            <Link href="/contact?type=review#contact-form" className="btn btn-secondary">
              Get a Quick Site Review →
            </Link>
          </div>
        </section>

        {/* Why it matters */}
        <section className="py-20 border-b border-neutral-800">
          <div className="mx-auto max-w-375 px-6 sm:px-10 md:px-14 lg:px-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
              <div>
                <span className="eyebrow inline-block mb-4 text-xs tracking-[0.2em] uppercase text-neutral-400 font-semibold">
                  Why It Matters
                </span>
                <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
                  Launch Day Is the Easy Part
                </h2>
                <p className="text-neutral-400 leading-relaxed mb-6">
                  A new website is at its best the day it launches. After that, the software underneath it keeps changing: plugins ship fixes, browsers move on, hosting platforms retire old versions. None of it announces itself.
                </p>
                <p className="text-neutral-400 leading-relaxed">
                  Most website problems aren&apos;t dramatic. They&apos;re small things that went unnoticed until a customer mentioned them. Maintenance is the unglamorous habit of noticing first.
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-neutral-400 mb-5">
                  What &ldquo;we&apos;ll deal with it later&rdquo; looks like
                </p>
                <ul className="space-y-0 divide-y divide-neutral-800/60">
                  {neglect.map((item) => (
                    <li key={item} className="flex items-start gap-4 py-4">
                      <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full border-2 border-volt-500" />
                      <span className="text-neutral-300 leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* What's included */}
        <section className="bg-charcoal py-20 border-b border-neutral-800">
          <div className="mx-auto max-w-375 px-6 sm:px-10 md:px-14 lg:px-20">
            <div className="max-w-2xl mb-14">
              <span className="eyebrow inline-block mb-4 text-xs tracking-[0.2em] uppercase text-neutral-400 font-semibold">
                What&apos;s Included
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
                Four Things, Done Every Month
              </h2>
              <p className="text-neutral-400 leading-relaxed">
                The same person who builds the sites looks after them. That&apos;s the whole model.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {included.map(({ title, body, icon: Icon }) => (
                <div key={title} className="flex flex-col rounded-xl border border-neutral-800 bg-neutral-900/50 p-7">
                  <span className="mb-5 flex h-11 w-11 items-center justify-center rounded-lg bg-[#a8b522] text-[#0f2138]" aria-hidden="true">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <h3 className="mb-2 text-lg font-bold text-white">{title}</h3>
                  <p className="text-sm leading-relaxed text-neutral-400">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Search visibility add-on */}
        <section id="search" className="py-20 border-b border-neutral-800">
          <div className="mx-auto max-w-375 px-6 sm:px-10 md:px-14 lg:px-20">
            <div className="max-w-2xl mb-14">
              <span className="eyebrow inline-block mb-4 text-xs tracking-[0.2em] uppercase text-neutral-400 font-semibold">
                Optional Add-On
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
                Staying Found: SEO, AEO &amp; GEO
              </h2>
              <p className="text-neutral-400 leading-relaxed">
                A maintained site that nobody can find is just a very well-kept secret. I can add ongoing search work to your plan, aimed at getting your site onto the first page organically, or keeping it there, whether the person is asking Google or an AI assistant.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {search.map(({ title, label, body, icon: Icon }) => (
                <div key={title} className="flex flex-col rounded-xl border border-neutral-800 bg-neutral-900/50 p-7">
                  <span className="mb-5 flex h-11 w-11 items-center justify-center rounded-lg bg-[#a8b522] text-[#0f2138]" aria-hidden="true">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <h3 className="text-lg font-bold text-white">{title}</h3>
                  <p className="mb-3 text-xs uppercase tracking-wider text-neutral-400">{label}</p>
                  <p className="text-sm leading-relaxed text-neutral-400">{body}</p>
                </div>
              ))}
            </div>
            <p className="mt-10 max-w-3xl text-sm leading-relaxed text-neutral-400">
              The honest part: nobody can guarantee a first-page ranking, and anyone who does is selling something. What I can promise is steady, unglamorous work and a plain report of what changed.
            </p>
          </div>
        </section>

        {/* How it works */}
        <section className="py-20 border-b border-neutral-800">
          <div className="mx-auto max-w-375 px-6 sm:px-10 md:px-14 lg:px-20">
            <div className="max-w-2xl mb-14">
              <span className="eyebrow inline-block mb-4 text-xs tracking-[0.2em] uppercase text-neutral-400 font-semibold">
                How It Works
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
                Set Up Once, Then Mostly Invisible
              </h2>
            </div>
            <div className="space-y-10">
              {steps.map((item) => (
                <div key={item.step} className="grid grid-cols-1 lg:grid-cols-[80px_1fr] gap-6 items-start">
                  <div aria-hidden="true" className="text-5xl font-black font-mono text-white/10 leading-none">{item.step}</div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                    <p className="text-neutral-400 leading-relaxed max-w-3xl">{item.body}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-12 text-sm text-neutral-400">
              Maintenance is scoped to your site and quoted as a fixed monthly amount after a short conversation.
            </p>
          </div>
        </section>

        <SelectedWork slugs={["frischs-big-boy-wordpress-platform", "zero-gravity-performance-rebuild", "mona-dermatology-wordpress-woocommerce"]} />

        <FaqSection
          faqs={faqSchema.mainEntity.map((faq) => ({ question: faq.name, answer: faq.acceptedAnswer.text }))}
        />

        {/* Related */}
        <section className="py-16 border-b border-neutral-800">
          <div className="mx-auto max-w-375 px-6 sm:px-10 md:px-14 lg:px-20">
            <h2 className="text-lg font-bold text-white mb-6">Related Services</h2>
            <div className="flex flex-wrap gap-4">
              <Link href="/services/website-performance-optimization" className="btn btn-secondary">
                Performance Optimization →
              </Link>
              <Link href="/services/small-business-website-design" className="btn btn-secondary">
                Small Business Website Design →
              </Link>
              <Link href="/services/custom-web-development" className="btn btn-secondary">
                Custom Web Development →
              </Link>
            </div>
          </div>
        </section>

        <FounderByline />

        <PageClose
          title="Hand Off the Upkeep"
          body="Tell me about your site and I'll tell you what looking after it would involve."
          secondaryHref="/services"
          secondaryLabel="Explore Services"
        />
      </main>
    </>
  );
}
