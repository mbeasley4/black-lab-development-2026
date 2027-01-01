import type { Metadata, Viewport } from "next";
import "lenis/dist/lenis.css";
import "./globals.css";
import { inter, spaceGrotesk } from "./fonts";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import NavigationProgress from "@/components/NavigationProgress";
import CookieConsent from "@/components/CookieConsent";
import RouteChangeTracker from "@/components/RouteChangeTracker";
import MarkerUnderline from "@/components/MarkerUnderline";
import SmoothScroll from "@/components/SmoothScroll";
import {
  ConsentModeBootstrap,
  GoogleTagManager,
} from "@/components/GoogleTagManager";
import AptabaseClientProvider from "@/providers/AptabaseClientProvider";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { localBusinessSchema } from "@/app/lib/schema";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  metadataBase: new URL("https://blacklabdev.com"),
  title: {
    default: "Black Lab Development | Web Design for Small Businesses & Agencies",
    template: "%s | Black Lab Dev",
  },
  description:
    "Custom website design and development for small businesses and agencies. Fast, SEO-ready sites built directly by a senior web developer in Cincinnati.",
  openGraph: {
    type: "website",
    siteName: "Black Lab Development",
    locale: "en_US",
    images: [
      {
        url: "/images/blacklabdev-og.png",
        width: 1200,
        height: 630,
        alt: "Black Lab Development — Web Design for Small Businesses & Agencies",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/images/blacklabdev-og.png"],
  },
  verification: {
    google: "hl_RnOMNw7iG5JxGY8yM8q13tPpcCTmOxLyqs3zc0_8",
    other: {
      "msvalidate.01": "95879F64A7D2D20863885285CF4B7268",
    },
  },
};

// Drives the <meta name="theme-color"> tag — controls mobile browser chrome
// color to match the site's near-black background for a cohesive brand feel.
export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="marker-js">
      <head>
        {/* marker-js hides heading marker strokes from first paint so they can
            draw on when scrolled into view (see MarkerUnderline.tsx). Without
            JS nothing would reveal them, so show them outright. */}
        <noscript>
          <style>{`.marker-js :is(h1, h2) :is(.text-neutral-400, .text-neutral-500, .text-neutral-600) { background-size: 100% var(--marker-h) !important; }`}</style>
        </noscript>
        {/* Consent Mode v2 defaults must be inline before GTM loads. */}
        <ConsentModeBootstrap />
        <JsonLd data={localBusinessSchema} />
      </head>
      <body className={`${inter.variable} ${spaceGrotesk.variable} bg-surface text-[#24344b] antialiased`}>
        {/* GTM container — injected only after analytics consent */}
        <GoogleTagManager />
        <AptabaseClientProvider>
          <NavigationProgress />
          <Header />
          {/* pt-11 = the 44px the announcement bar and taller header add (see Header.tsx) */}
          <main className="pt-11">{children}</main>
          <Footer />
          <RouteChangeTracker />
          <MarkerUnderline />
          <SmoothScroll />
          <CookieConsent />
          <Analytics />
          <SpeedInsights />
        </AptabaseClientProvider>
      </body>
    </html>
  );
}