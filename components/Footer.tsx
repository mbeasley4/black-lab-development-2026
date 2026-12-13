import Link from "next/link";
import Image from "next/image";
import CookieSettingsButton from "./CookieSettingsButton";
import { FOOTER_LINK_GROUPS } from "@/lib/internalLinks";

export default function Footer() {
    return (
        <footer className="bg-surface-raised border-t border-neutral-800 text-neutral-400">
            <div className="mx-auto max-w-375 px-6 sm:px-10 md:px-14 lg:px-20 py-24 grid grid-cols-1 md:grid-cols-12 gap-y-16">

                {/* Brand / Description */}
                <div className="md:col-span-3 md:pr-12">
                    <Link href="/" className="inline-flex items-center gap-3 mb-6 group">
                        <div className="relative shrink-0">
                            <Image
                                src="/images/blacklabdevelopment-dark.png"
                                alt="Black Lab Development"
                                width={36}
                                height={36}
                                className="relative z-10"
                            />
                            <div className="absolute inset-0 bg-white/[0.04] blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        </div>
                        <div className="flex flex-col gap-1 uppercase leading-none">
                            <span className="text-[15px] font-bold tracking-tight text-neutral-200">Black Lab</span>
                            <span className="text-[9px] font-semibold tracking-[0.3em] text-white">Development</span>
                        </div>
                    </Link>
                    <p className="max-w-md text-sm leading-relaxed">
                        Custom websites for small businesses and agencies, built
                        directly by a senior web developer in Cincinnati.
                    </p>
                </div>

                {/* Navigation */}
                <div className="md:col-span-3">
                    <h4 className="text-neutral-300 text-xs uppercase tracking-widest mb-2">
                        Explore
                    </h4>
                    <ul className="space-y-3 text-sm">
                        <li><Link href="/services" className="hover:text-neutral-200">Web Development</Link></li>
                        <li><Link href="/industries" className="hover:text-neutral-200">Industries</Link></li>
                        <li><Link href="/work" className="hover:text-neutral-200">Work</Link></li>
                        <li><Link href="/articles" className="hover:text-neutral-200">SEO & Insights</Link></li>
                        <li><Link href="/about" className="hover:text-neutral-200">About</Link></li>
                        <li><Link href="/contact" className="hover:text-neutral-200">Let&apos;s Talk</Link></li>
                    </ul>
                </div>

                {/* Navigation */}
                <div className="md:col-span-3">
                    <h4 className="text-neutral-300 text-sm uppercase tracking-widest mb-2">
                        Demos
                    </h4>
                    <ul className="space-y-3 text-sm">
                        <li><Link href="https://dog.blacklabdev.com" target="_blank" className="hover:text-neutral-200">Diamond Dogs (WordPress + Vue.js)</Link></li>
                        <li><Link href="https://fit30.blacklabdev.com" target="_blank" className="hover:text-neutral-200">Fit30 App (Laravel + React)</Link></li>
                        <li><Link href="https://vault.blacklabdev.com" target="_blank" className="hover:text-neutral-200">Vault Cyber (Drupal)</Link></li>
                        <li><Link href="https://mntr.blacklabdev.com" target="_blank" className="hover:text-neutral-200">SiteMonitor (Laravel)</Link></li>
                    </ul>
                </div>

                {/* Contact */}
                <div className="md:col-span-3">
                    <h4 className="text-neutral-300 text-sm uppercase tracking-widest mb-2">
                        Contact
                    </h4>

                    <p className="text-sm mb-4">
                        Interested in working together?
                    </p>

                    {/* Mobile: Click-to-call */}
                    <a
                        href="tel:+15135204362"
                        className="block md:hidden text-sm text-neutral-200 hover:text-white transition"
                        aria-label="Call Black Lab Development"
                    >
                        513.520.4362
                    </a>

                    {/* Desktop: Text only (no rogue clicks) */}
                    <span className="hidden md:block text-sm text-neutral-300 select-text">
                        513.520.4362
                    </span>

                    <p className="text-sm text-neutral-500 mt-1">Cincinnati, OH</p>

                    <Link
                        href="/contact"
                        className="inline-block mt-6 text-sm text-white border-b border-neutral-800 hover:text-neutral-300 hover:border-neutral-500 transition"
                    >
                        Start a conversation
                    </Link>

                    <a
                        href="https://www.linkedin.com/company/blacklabdevelopment/"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Black Lab Development on LinkedIn"
                        className="flex items-center gap-2 mt-4 text-base text-white hover:text-neutral-300 transition"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                        </svg>
                        LinkedIn
                    </a>

                    <ul className="mt-6 space-y-3 text-sm">
                        <li><CookieSettingsButton className="hover:text-neutral-200 transition-colors">Manage Cookie Preferences</CookieSettingsButton></li>
                    </ul>
                </div>
            </div>

            {/* Deep links to service, platform, industry and partner pages */}
            <nav
                aria-label="Services, platforms and industries"
                className="mx-auto max-w-375 px-6 sm:px-10 md:px-14 lg:px-20 pb-20 grid grid-cols-2 md:grid-cols-12 gap-y-12 gap-x-6 border-t border-neutral-800 pt-16"
            >
                {FOOTER_LINK_GROUPS.map((group) => (
                    <div key={group.heading} className="md:col-span-3">
                        <h4 className="text-neutral-300 text-xs uppercase tracking-widest mb-2">
                            {group.heading}
                        </h4>
                        <ul className="space-y-3 text-sm">
                            {group.links.map((link) => (
                                <li key={link.href}>
                                    <Link href={link.href} className="hover:text-neutral-200">{link.label}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </nav>

            {/* Bottom */}
            <div className="band-navy px-6 py-5 flex flex-col items-center justify-center gap-3 text-center text-[11px] tracking-widest uppercase text-neutral-400 sm:flex-row sm:gap-4">
                <p>© {new Date().getFullYear()} Black Lab Development</p>
                <span className="hidden text-neutral-700 sm:inline">•</span>
                <Link href="/privacy" className="hover:text-neutral-300 transition-colors">Privacy Policy</Link>
                <span className="hidden text-neutral-700 sm:inline">•</span>
                <Link href="/terms" className="hover:text-neutral-300 transition-colors">Terms &amp; Conditions</Link>
                <span className="hidden text-neutral-700 sm:inline">•</span>
                <Link href="/cookies" className="hover:text-neutral-300 transition-colors">Cookie Policy</Link>
            </div>
        </footer>
    );
}
