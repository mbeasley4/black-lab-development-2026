// Contextual internal links: maps case studies and articles to the service,
// platform and industry pages they relate to, so those pages are linked from
// body content and not only from the site navigation.

export type InternalLink = { href: string; label: string; description: string };

const SERVICES = {
  smallBusiness: {
    href: "/services/small-business-website-design",
    label: "Small business website design",
    description: "Custom sites built to turn local searches into leads.",
  },
  custom: {
    href: "/services/custom-web-development",
    label: "Custom web development",
    description: "Next.js and WordPress builds, integrations and internal tools.",
  },
  performance: {
    href: "/services/website-performance-optimization",
    label: "Website speed & Core Web Vitals optimization",
    description: "Fix slow pages without rebuilding the whole site.",
  },
  conversion: {
    href: "/services/conversion-optimization",
    label: "Conversion rate optimization",
    description: "Turn more of the traffic you already have into enquiries.",
  },
  wordpress: {
    href: "/wordpress-development",
    label: "Custom WordPress development",
    description: "Block themes and custom blocks, no page builders.",
  },
  shopify: {
    href: "/shopify-development",
    label: "Custom Shopify development",
    description: "Theme builds, redesigns and store integrations.",
  },
  drupal: {
    href: "/drupal-development",
    label: "Custom Drupal development",
    description: "Builds, upgrades and migrations for Drupal sites.",
  },
  laravel: {
    href: "/laravel-development",
    label: "Custom Laravel development",
    description: "Web apps, APIs and third-party integrations.",
  },
  whiteLabel: {
    href: "/partners/white-label-web-development",
    label: "White-label web development for agencies",
    description: "Senior development delivered under your agency's brand.",
  },
  seoFulfillment: {
    href: "/partners/seo-fulfillment",
    label: "Technical SEO fulfillment for agencies",
    description: "Core Web Vitals, schema and indexation work for your clients.",
  },
} satisfies Record<string, InternalLink>;

const INDUSTRIES = {
  healthcare: {
    href: "/industries/healthcare",
    label: "Healthcare website design",
    description: "Accessible, fast sites for clinics and medical practices.",
  },
  manufacturing: {
    href: "/industries/manufacturing",
    label: "Manufacturing website design",
    description: "Catalogs and quote workflows for industrial buyers.",
  },
  professionalServices: {
    href: "/industries/professional-services",
    label: "Professional services website design",
    description: "Sites that build trust and bring in B2B enquiries.",
  },
  education: {
    href: "/industries/education",
    label: "Education website design",
    description: "Enrollment-focused, accessible sites for education and training.",
  },
  ecommerce: {
    href: "/industries/ecommerce",
    label: "Ecommerce website development",
    description: "Stores built for speed, average order value and repeat sales.",
  },
  technology: {
    href: "/industries/technology",
    label: "SaaS & tech website development",
    description: "Marketing sites and product front ends for tech companies.",
  },
} satisfies Record<string, InternalLink>;

// Platform shown on a case study -> the two service pages closest to that work.
const PLATFORM_LINKS: Record<string, InternalLink[]> = {
  wordpress: [SERVICES.wordpress, SERVICES.smallBusiness],
  shopify: [SERVICES.shopify, SERVICES.conversion],
  drupal: [SERVICES.drupal, SERVICES.custom],
  laravel: [SERVICES.laravel, SERVICES.custom],
  "custom next.js": [SERVICES.custom, SERVICES.performance],
  squarespace: [SERVICES.smallBusiness, SERVICES.performance],
  marketo: [SERVICES.custom, SERVICES.conversion],
};

// Case study industry label -> industry page. Labels with no matching
// industry page (restaurants, construction, media...) are left unlinked.
const INDUSTRY_LINKS: Record<string, InternalLink> = {
  healthcare: INDUSTRIES.healthcare,
  "medical devices": INDUSTRIES.healthcare,
  manufacturing: INDUSTRIES.manufacturing,
  "financial services": INDUSTRIES.professionalServices,
  associations: INDUSTRIES.professionalServices,
  education: INDUSTRIES.education,
  technology: INDUSTRIES.technology,
};

function dedupe(links: InternalLink[]): InternalLink[] {
  const seen = new Set<string>();
  return links.filter((l) => (seen.has(l.href) ? false : (seen.add(l.href), true)));
}

/** Service and industry pages related to a case study. */
export function getCaseStudyLinks(platform?: string | null, industry?: string | null): InternalLink[] {
  const platformKey = platform?.trim().toLowerCase() ?? "";
  const platformLinks =
    PLATFORM_LINKS[platformKey] ??
    Object.entries(PLATFORM_LINKS).find(([key]) => platformKey.includes(key))?.[1] ??
    [SERVICES.custom, SERVICES.smallBusiness];
  const industryLink = INDUSTRY_LINKS[industry?.trim().toLowerCase() ?? ""];
  const links = [...platformLinks];
  if (platformKey === "shopify") links.push(INDUSTRIES.ecommerce);
  if (industryLink) links.push(industryLink);
  return dedupe(links).slice(0, 3);
}

// Topic patterns checked against an article's title and excerpt, in priority order.
const ARTICLE_RULES: [RegExp, InternalLink][] = [
  [/wordpress|wp ?engine|gutenberg/i, SERVICES.wordpress],
  [/shopify/i, SERVICES.shopify],
  [/drupal/i, SERVICES.drupal],
  [/laravel/i, SERVICES.laravel],
  [/white.?label|agenc(y|ies)/i, SERVICES.whiteLabel],
  [/\bseo\b|core web vitals|page speed|performance|html|schema|search/i, SERVICES.performance],
  [/conversion|\bcro\b|landing page|leads?\b/i, SERVICES.conversion],
  [/e-?commerce|checkout|online store/i, INDUSTRIES.ecommerce],
  [/healthcare|medical|clinic|patient/i, INDUSTRIES.healthcare],
  [/manufactur|industrial/i, INDUSTRIES.manufacturing],
  [/small business|cost|pricing|budget/i, SERVICES.smallBusiness],
  [/plugin|integration|\bapi\b|\bdata\b|headless|\bcms\b|custom/i, SERVICES.custom],
];

const ARTICLE_FALLBACK = [SERVICES.smallBusiness, SERVICES.custom, SERVICES.performance];

/** Up to three service pages related to an article, matched on its title and excerpt. */
export function getArticleLinks(title?: string | null, excerpt?: string | null): InternalLink[] {
  const text = `${title ?? ""} ${excerpt ?? ""}`;
  const matched = ARTICLE_RULES.filter(([pattern]) => pattern.test(text)).map(([, link]) => link);
  return dedupe([...matched, ...ARTICLE_FALLBACK]).slice(0, 3);
}

/** Deep links shown in the site footer. */
export const FOOTER_LINK_GROUPS: { heading: string; links: { href: string; label: string }[] }[] = [
  {
    heading: "Services",
    links: [
      { href: SERVICES.smallBusiness.href, label: "Small Business Website Design" },
      { href: SERVICES.custom.href, label: "Custom Web Development" },
      { href: SERVICES.performance.href, label: "Core Web Vitals Optimization" },
      { href: SERVICES.conversion.href, label: "Conversion Rate Optimization" },
      { href: "/cincinnati-web-developer", label: "Cincinnati Web Developer" },
    ],
  },
  {
    heading: "Platforms",
    links: [
      { href: SERVICES.wordpress.href, label: "WordPress Development" },
      { href: SERVICES.shopify.href, label: "Shopify Development" },
      { href: SERVICES.drupal.href, label: "Drupal Development" },
      { href: SERVICES.laravel.href, label: "Laravel Development" },
    ],
  },
  {
    heading: "Industries",
    links: [
      { href: INDUSTRIES.manufacturing.href, label: "Manufacturing" },
      { href: INDUSTRIES.healthcare.href, label: "Healthcare" },
      { href: INDUSTRIES.professionalServices.href, label: "Professional Services" },
      { href: INDUSTRIES.ecommerce.href, label: "Ecommerce" },
      { href: INDUSTRIES.technology.href, label: "SaaS & Technology" },
      { href: INDUSTRIES.education.href, label: "Education" },
    ],
  },
  {
    heading: "For Agencies",
    links: [
      { href: "/partners", label: "Agency Partnerships" },
      { href: SERVICES.whiteLabel.href, label: "White-Label Web Development" },
      { href: SERVICES.seoFulfillment.href, label: "Technical SEO Fulfillment" },
    ],
  },
];
