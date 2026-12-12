import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm"
import PageClose from "@/components/PageClose";
import PageHero from "@/components/PageHero"
import JsonLd from "@/components/JsonLd";
import { DEFAULT_OG_IMAGE } from "@/app/lib/og";

export const metadata: Metadata = {
  title: "Contact a Cincinnati Web Developer",
  description:
    "Talk to a senior web developer in Cincinnati about a new website, a redesign or an agency partnership. Schedule a call with Black Lab Development.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact a Cincinnati Web Developer | Black Lab Dev",
    description:
      "Talk to a senior web developer in Cincinnati about a new website, a redesign or an agency partnership. Schedule a call with Black Lab Development.",
    url: "/contact",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    title: "Contact a Cincinnati Web Developer | Black Lab Dev",
    description:
      "Talk to a senior web developer in Cincinnati about a new website, a redesign or an agency partnership. Schedule a call with Black Lab Development.",
    images: [DEFAULT_OG_IMAGE.url],
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Black Lab Development",
  url: "https://blacklabdev.com",
  telephone: "+15135204362",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Cincinnati",
    addressRegion: "OH",
    addressCountry: "US",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+15135204362",
    contactType: "sales",
    availableLanguage: "en",
  },
  areaServed: [
    { "@type": "City", name: "Cincinnati" },
    { "@type": "Country", name: "United States" },
  ],
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const { type } = await searchParams;
  const defaultType = type === "review" ? "review" : "project";

  return (
    <>
      <JsonLd data={localBusinessSchema} />
      <main className="w-full bg-surface text-white">
      {/* ================= HERO ================= */}
      <PageHero
        label=" Contact Me"
        title="Contact a Senior Web Developer. Let's Talk About Your Project."
        titleHighlight="Let's Talk About Your Project."
        description="Tell me what isn't working with your website, or what you want to build. You'll hear back from me directly, the person who would do the work."
        backgroundImage="/images/contact-hero-bg.png"
        badges={["Direct with the developer", "Fixed quotes", "Small businesses & agencies"]}
      />

      {/* ================= CONTENT + FORM ================= */}
      <section className="pt-12 pb-16 md:pt-20 md:pb-32">
        <div className="mx-auto max-w-375 px-6 sm:px-10 md:px-14 lg:px-20 grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-start">
          {/* Left Content */}
          <div className="max-w-xl">
            <div className="flex items-center gap-6 mb-6">
              <div>
                <span className="inline-block mb-3 text-xs tracking-[0.5em] uppercase text-white font-mono">
                  {"// About"}
                </span>
                <h2 className="text-3xl md:text-5xl font-bold text-white">
                  Work Directly With a Senior Engineer
                </h2>
              </div>
              <div className="flex-1 h-px bg-linear-to-r from-white/10 via-white/10 to-transparent" />
            </div>

            <p className="text-neutral-400 leading-relaxed mb-6">
              I&apos;ve spent 15+ years building websites for small businesses,
              agencies and national brands. Every project is hands-on, from the
              first call through launch and the support that follows.
            </p>

            <p className="text-neutral-400 leading-relaxed mb-6">
              You work directly with me — the person designing the site,
              writing the code, and accountable for the outcome. No project managers
              in the middle, no rotating junior team. Just clear communication and
              a site that fits your actual problem.
            </p>

            <h3 className="text-xl font-medium mb-4">
              Common Reasons Clients Reach Out
            </h3>

            <ul className="space-y-3 text-neutral-400 mb-8 list-disc list-inside">
              <li>A new website, or a redesign of one that looks dated</li>
              <li>A site that&apos;s slow, hard to find on Google, or not bringing in leads</li>
              <li>An agency that needs reliable white-label development</li>
              <li>Connecting the website to a CRM, booking system or other business tools</li>
              <li>Business systems and reports that don&apos;t talk to each other</li>
              <li>A developer or agency who stopped responding</li>
            </ul>

            <p className="text-neutral-500 text-sm leading-relaxed">
              The focus is always on solving the right problem — not selling a
              package. If the honest answer is &ldquo;you don&apos;t need me for
              that,&rdquo; you&apos;ll get that answer.
            </p>

            <div id="site-review" className="mt-10 scroll-mt-32 rounded-2xl border border-neutral-800 bg-white/[0.03] p-6">
              <h3 className="text-xl font-medium mb-3">
                Not Ready for a Call? Get a Quick Site Review.
              </h3>
              <p className="text-neutral-400 leading-relaxed">
                Send me your website address and I&apos;ll reply by email with the
                first few things I&apos;d fix and why. It&apos;s free, it&apos;s short, and
                nobody will make you sit through a slide deck. Choose
                &ldquo;Get a quick site review&rdquo; in the form.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div id="contact-form" className="scroll-mt-32 rounded-2xl border border-neutral-800 bg-neutral-950 p-8 lg:p-10">
            <h3 className="text-2xl font-medium mb-6">
              Start the Conversation
            </h3>

            <p className="text-neutral-400 leading-relaxed mb-8">
              Share a bit about your project, goals, or challenges. You&apos;ll hear
              back from me directly to talk through next steps and whether
              it&apos;s a good fit. No sales team will follow up, mostly because
              there isn&apos;t one.
            </p>

            <ContactForm defaultType={defaultType} />
          </div>
        </div>
      </section>

      {/* ================= SEO CONTENT ================= */}
      <section className="relative overflow-hidden border-t border-neutral-900">
        {/* ================= CLOSE ================= */}
        <PageClose
          reviewLink={false}
          title="Not Ready to Talk Yet?"
          body="Look through the work and services first, then reach out when you're ready."
          primaryHref="/work"
          primaryLabel="View My Work"
          secondaryHref="/services"
          secondaryLabel="Explore Services"
        />
      </section>
      </main>
    </>
  );
}
