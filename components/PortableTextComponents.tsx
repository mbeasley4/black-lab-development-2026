import Image from "next/image";
import Link from "next/link";
import type { PortableTextComponents } from "next-sanity";
import OrganizationalVisibilityDiagram from "./OrganizationalVisibilityDiagram";
import { urlFor } from "@/sanity/lib/image";

type TableValue = {
    rows?: { cells?: string[] }[];
};

function PortableTextTable({ value }: { value: TableValue }) {
    const rows = value?.rows ?? [];
    if (rows.length === 0) return null;
    const [header, ...body] = rows;
    const columnCount = header.cells?.length ?? 0;
    const dataColWidth = columnCount > 1 ? `${72 / (columnCount - 1)}%` : undefined;

    return (
        <div className="not-prose my-8">
            <p className="mb-2 text-xs text-neutral-400 sm:hidden">Swipe to see all columns →</p>
            <div className="overflow-x-auto rounded-lg border border-neutral-800">
                <table className="w-full min-w-[640px] table-fixed border-collapse text-sm">
                    <colgroup>
                        {header.cells?.map((_, i) => (
                            <col key={i} style={{ width: i === 0 ? "28%" : dataColWidth }} />
                        ))}
                    </colgroup>
                    <thead>
                        <tr className="bg-neutral-900/60">
                            {header.cells?.map((cell, i) => (
                                <th
                                    key={i}
                                    className={`border-b border-neutral-800 px-3 py-2.5 font-semibold text-white ${
                                        i === 0
                                            ? "sticky left-0 z-10 bg-neutral-900 text-left shadow-[2px_0_4px_rgba(15,33,56,0.09)]"
                                            : "text-center"
                                    }`}
                                >
                                    {cell}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {body.map((row, i) => (
                            <tr key={i} className="group even:bg-neutral-900/30">
                                {row.cells?.map((cell, j) => (
                                    <td
                                        key={j}
                                        className={`border-b border-neutral-800/60 px-3 py-2.5 text-neutral-300 ${
                                            j === 0
                                                ? "sticky left-0 z-10 bg-surface text-left font-medium text-white shadow-[2px_0_4px_rgba(15,33,56,0.09)] group-even:bg-neutral-900/30"
                                                : "text-center"
                                        }`}
                                    >
                                        {cell}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

function PortableTextDiagram({ value }: { value: { diagram?: string; alt?: string } }) {
    if (value?.diagram === "organizational-visibility") {
        return <OrganizationalVisibilityDiagram alt={value.alt || undefined} />;
    }
    return null;
}

type ImageValue = {
    asset?: { _ref?: string };
    alt?: string;
};

/** A photo inside an article, shown whole at its own shape. */
function PortableTextImage({ value }: { value: ImageValue }) {
    const ref = value?.asset?._ref;
    if (!ref) return null;
    // Sanity asset refs end in "-<width>x<height>-<format>"
    const [, w, h] = ref.match(/-(\d+)x(\d+)-/) ?? ["", "1600", "1067"];
    const width = Number(w);
    const height = Number(h);
    const portrait = height > width;

    // Framed like the article hero. A portrait sits beside the text on wider
    // screens instead of filling the column with one very tall photo.
    const frame = "overflow-hidden rounded-2xl ring-4 ring-volt-500 shadow-[0_24px_60px_-28px_rgba(15,33,56,0.55)]";

    return (
        <figure
            className={`not-prose ${frame} ${
                portrait
                    ? "mx-auto my-10 max-w-xs md:float-right md:mb-6 md:ml-10 md:mr-1 md:mt-2 md:w-80 md:max-w-none"
                    : "clear-both my-12"
            }`}
        >
            <Image
                src={urlFor(value).width(Math.min(width, 1800)).url()}
                alt={value.alt ?? ""}
                width={width}
                height={height}
                sizes={portrait ? "320px" : "(min-width: 960px) 850px, 100vw"}
                className="m-0! block h-auto w-full rounded-none!"
            />
        </figure>
    );
}

function PortableTextCodeBlock({ value }: { value: { code?: string; language?: string } }) {
    if (!value?.code) return null;
    return (
        <pre className="my-8">
            <code className={value.language ? `language-${value.language}` : undefined}>{value.code}</code>
        </pre>
    );
}

const SITE_HOSTS = new Set(["blacklabdev.com", "www.blacklabdev.com"]);

/**
 * Links to this site stay in the same tab and use client-side navigation.
 * Links to any other domain open in a new tab.
 */
function PortableTextLink({ value, children }: { value?: { href?: string }; children: React.ReactNode }) {
    const href = value?.href ?? "";

    let internalPath: string | null = null;
    let external = false;
    if (href.startsWith("/") && !href.startsWith("//")) {
        internalPath = href;
    } else {
        try {
            const url = new URL(href);
            if (url.protocol === "http:" || url.protocol === "https:") {
                if (SITE_HOSTS.has(url.hostname)) {
                    internalPath = `${url.pathname}${url.search}${url.hash}`;
                } else {
                    external = true;
                }
            }
        } catch {
            // Fragments, mailto:, tel:, and malformed values fall through to a plain link.
        }
    }

    if (internalPath) {
        return <Link href={internalPath}>{children}</Link>;
    }
    if (external) {
        return (
            <a href={href} target="_blank" rel="noopener noreferrer">
                {children}
                <span className="sr-only"> (opens in a new tab)</span>
            </a>
        );
    }
    return <a href={href}>{children}</a>;
}

export const portableTextComponents: PortableTextComponents = {
    types: {
        table: PortableTextTable,
        diagram: PortableTextDiagram,
        image: PortableTextImage,
        codeBlock: PortableTextCodeBlock,
    },
    marks: {
        link: PortableTextLink,
    },
};
