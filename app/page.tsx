import type { Metadata } from "next";
import { DEFAULT_OG_IMAGE } from "@/app/lib/og";
import HomepageHero from "@/components/HomepageHero";
import Differentiation from "@/components/Differentiation";
import WhoIWorkWith from "@/components/WhoIWorkWith";
import CoreServices from "@/components/CoreServices";
import Results from "@/components/Results";
import PageClose from "@/components/PageClose";
import FounderStrip from "@/components/FounderStrip";
import Testimonial from "@/components/Testimonial";
import FaqSection from "@/components/FaqSection";
import ArticlesBlock from "@/components/ArticlesBlock";
import JsonLd from "@/components/JsonLd";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Web Design for Small Businesses & Agencies | Black Lab Dev",
  description:
    "Custom website design and development for small businesses and agencies. Fast, SEO-ready sites built directly by a senior web developer in Cincinnati.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Web Design for Small Businesses & Agencies | Black Lab Dev",
    description:
      "Custom website design and development for small businesses and agencies. Fast, SEO-ready sites built directly by a senior web developer in Cincinnati.",
    url: "/",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    title: "Web Design for Small Businesses & Agencies | Black Lab Dev",
    description:
      "Custom website design and development for small businesses and agencies. Fast, SEO-ready sites built directly by a senior web developer in Cincinnati.",
    images: [DEFAULT_OG_IMAGE.url],
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://blacklabdev.com/#website",
  name: "Black Lab Development",
  url: "https://blacklabdev.com",
  publisher: { "@type": "Organization", "@id": "https://blacklabdev.com/#business" },
  inLanguage: "en-US",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How long does a typical project take?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Most projects launch in 6–10 weeks. Smaller optimization engagements (conversion audits, performance work) can be completed in 2–4 weeks. Timelines depend on scope and content readiness — I'll give you an honest estimate before anything starts.",
      },
    },
    {
      "@type": "Question",
      name: "What's the typical investment for a project?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It depends on the type of project and its scale — a new website, a redesign, and an optimization engagement are priced very differently. Every project is scoped around your goals, not a one-size-fits-all package, and you get a clear, fixed quote before any work starts.",
      },
    },
    {
      "@type": "Question",
      name: "What do you need from us to get started?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A conversation about your business goals, your current pain points, and access to your existing site (if applicable). I handle discovery, strategy, and technical planning — you don't need a brief, wireframes, or a spec document to get started.",
      },
    },
    {
      "@type": "Question",
      name: "Do you work with companies outside of Cincinnati?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. While I'm based in Cincinnati, OH, I work with small businesses and agency partners nationwide. My process is fully remote-friendly, with direct communication between you and me — the person actually doing the work.",
      },
    },
    {
      "@type": "Question",
      name: "What happens after launch?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "I don't disappear after go-live. Every project includes a post-launch support window, performance monitoring, and a handoff your team can actually maintain. Ongoing retainers for optimization, content, and technical support are available if needed.",
      },
    },
    {
      "@type": "Question",
      name: "How is working with you different from a typical agency?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You work directly with a senior engineer — not a project manager relaying messages or a junior developer assigned after the sale. Fewer handoffs means faster decisions, fewer gaps, and better outcomes. Every engagement involves direct communication and full accountability.",
      },
    },
  ],
};

export default function Home() {
  return (
    <>
      <JsonLd data={[websiteSchema, faqSchema]} />
      <div className="w-full mt-0">
        <HomepageHero />
        <Differentiation />
        <WhoIWorkWith />
        <CoreServices />
        <Results />
        <Testimonial />
        <FounderStrip />
        <ArticlesBlock />

        <FaqSection
          faqs={faqSchema.mainEntity.map((faq) => ({ question: faq.name, answer: faq.acceptedAnswer.text }))}
        />

        <PageClose

          title="Let's Talk About Your Website"

          body="Tell me what isn't working. I'll tell you what it would take to fix, and whether it's worth fixing."

          secondaryHref="/work"

          secondaryLabel="View My Work"

        />
      </div>
    </>
  );
}
