import Link from "next/link";
import type { InternalLink } from "@/lib/internalLinks";

interface RelatedServicesProps {
  links: InternalLink[];
  heading: string;
  eyebrow?: string;
  className?: string;
}

// A short row of links to the service and industry pages related to the
// current case study or article.
export default function RelatedServices({
  links,
  heading,
  eyebrow = "Related Services",
  className = "",
}: RelatedServicesProps) {
  if (links.length === 0) return null;
  return (
    <nav aria-label={heading} className={className}>
      <span className="eyebrow inline-block mb-3 text-xs tracking-[0.2em] uppercase text-neutral-400 font-semibold">
        {eyebrow}
      </span>
      <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white mb-6">{heading}</h2>
      <ul className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="group flex h-full flex-col rounded-2xl border border-neutral-800 bg-white/[0.03] p-6 no-underline transition-colors duration-200 hover:border-neutral-500 hover:bg-white/[0.06]"
            >
              <span className="text-base font-semibold text-white">{link.label}</span>
              <span className="mt-2 text-sm leading-relaxed text-neutral-400">{link.description}</span>
              <span className="mt-4 text-sm font-semibold text-volt-500" aria-hidden="true">
                Learn more →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
