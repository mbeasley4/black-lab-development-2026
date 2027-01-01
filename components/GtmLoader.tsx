"use client";

import { useEffect, useSyncExternalStore } from "react";
import { getServerConsent, readStoredConsent, subscribeConsent } from "@/lib/consent";

const SCRIPT_ID = "gtm-src";

/**
 * Injects the GTM container only once the visitor has accepted analytics
 * cookies. Until then no request is made to googletagmanager.com at all —
 * Consent Mode "denied" defaults alone still let Google tags send cookieless
 * pings, so the container itself is held back.
 *
 * Events pushed to window.dataLayer before consent stay in the page and are
 * picked up by GTM if and when it loads. Withdrawing consent later can't
 * unload the script, but the Consent Mode update (see lib/consent.ts) turns
 * storage back off and the container won't load on the next page view.
 */
export default function GtmLoader({ gtmId, nonce }: { gtmId: string; nonce?: string }) {
  const stored = useSyncExternalStore(subscribeConsent, readStoredConsent, getServerConsent);
  const analyticsGranted = stored?.analytics === true;

  useEffect(() => {
    if (!analyticsGranted || document.getElementById(SCRIPT_ID)) return;

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ "gtm.start": new Date().getTime(), event: "gtm.js" });

    const script = document.createElement("script");
    script.id = SCRIPT_ID;
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`;
    if (nonce) script.nonce = nonce;
    document.head.appendChild(script);
  }, [analyticsGranted, gtmId, nonce]);

  return null;
}
