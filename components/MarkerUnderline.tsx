"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Matches the secondary phrase of two-tone headings (see "Two-tone headings"
// in globals.css). CSS decides which of these actually get a marker stroke.
const SELECTOR =
    ":is(h1, h2) :is(.text-neutral-400, .text-neutral-500, .text-neutral-600)";

/**
 * Draws the lime marker underline on two-tone headings as they scroll into view.
 * <html> carries .marker-js (layout.tsx), which hides every stroke from first
 * paint; this adds .marker-in to each phrase once it is visible, which plays
 * the CSS draw-on animation.
 */
export default function MarkerUnderline() {
    const pathname = usePathname();

    useEffect(() => {
        const reveal = (el: Element) => el.classList.add("marker-in");

        if (!("IntersectionObserver" in window)) {
            document.querySelectorAll(SELECTOR).forEach(reveal);
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (!entry.isIntersecting) continue;
                    reveal(entry.target);
                    observer.unobserve(entry.target);
                }
            },
            { threshold: 0.75, rootMargin: "0px 0px -20% 0px" }
        );

        const watch = (root: ParentNode) => {
            root.querySelectorAll(SELECTOR).forEach((el) => {
                if (!el.classList.contains("marker-in")) observer.observe(el);
            });
        };
        watch(document);

        // Headings rendered after this runs (streamed or client-loaded content)
        // start hidden too, so pick them up as they appear.
        const mutations = new MutationObserver((records) => {
            for (const record of records) {
                record.addedNodes.forEach((node) => {
                    if (node instanceof Element) {
                        if (node.matches(SELECTOR)) observer.observe(node);
                        watch(node);
                    }
                });
            }
        });
        mutations.observe(document.body, { childList: true, subtree: true });

        return () => {
            observer.disconnect();
            mutations.disconnect();
        };
    }, [pathname]);

    return null;
}
