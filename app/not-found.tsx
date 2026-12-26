import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: true },
};

const destinations = [
  {
    href: "/services",
    title: "Services",
    description: "Website design, custom development, performance and conversion work.",
  },
  {
    href: "/work",
    title: "Work",
    description: "Recent launches and the results behind them.",
  },
  {
    href: "/articles",
    title: "Articles",
    description: "Practical writing on websites, search and business technology.",
  },
  {
    href: "/about",
    title: "About",
    description: "Who you'd be working with, and how the work gets done.",
  },
];

export default function NotFound() {
  return (
    <main>
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-375 px-6 sm:px-10 md:px-14 lg:px-20">
          <div className="max-w-3xl">
            <span className="eyebrow mb-4 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-neutral-400">
              Error 404
            </span>

            <h1 className="mb-6 text-4xl font-bold leading-[1.1] tracking-tight text-white text-balance md:text-6xl">
              This page <span className="text-neutral-400">can&apos;t be found.</span>
            </h1>

            <p className="max-w-2xl text-lg leading-relaxed text-neutral-300">
              The link may be out of date, or the address may have been typed incorrectly. The pages
              below are the best places to pick things back up.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row md:gap-4">
              <Link href="/" className="btn btn-primary">
                Go to the homepage
              </Link>
              <Link href="/contact" className="btn btn-secondary">
                Contact me
              </Link>
            </div>
          </div>

          <nav aria-label="Popular pages" className="mt-16 border-t border-neutral-800 pt-10">
            <h2 className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-neutral-400">
              Popular pages
            </h2>
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {destinations.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group flex h-full flex-col rounded-2xl border border-neutral-800 bg-white/[0.03] p-6 transition-colors duration-200 hover:border-neutral-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt-500"
                  >
                    <span className="flex items-center justify-between gap-3 text-lg font-bold text-white">
                      {item.title}
                      <span
                        aria-hidden="true"
                        className="text-volt-700 transition-transform duration-200 group-hover:translate-x-1"
                      >
                        →
                      </span>
                    </span>
                    <span className="mt-2 text-sm leading-relaxed text-neutral-400">
                      {item.description}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>
    </main>
  );
}
