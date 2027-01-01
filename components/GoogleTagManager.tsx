import GtmLoader from "@/components/GtmLoader";
import { CONSENT_STORAGE_KEY } from "@/lib/consent";
import { getNonce } from "@/lib/nonce";

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;

/**
 * Consent Mode v2 bootstrap — synchronous inline head script.
 *
 * Must run BEFORE the GTM container so that consent defaults are in the
 * dataLayer when GTM evaluates them. The container itself only loads after
 * analytics consent (see GtmLoader.tsx).
 *
 * Also replays the stored per-category preferences for returning visitors
 * (analytics vs. marketing), so their consent is honoured before GTM fires.
 */
const consentBootstrap = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('consent', 'default', {
  analytics_storage: 'denied',
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  wait_for_update: 500
});
try {
  var stored = JSON.parse(window.localStorage.getItem('${CONSENT_STORAGE_KEY}') || 'null');
  if (stored && typeof stored === 'object') {
    var marketing = stored.marketing ? 'granted' : 'denied';
    gtag('consent', 'update', {
      analytics_storage: stored.analytics ? 'granted' : 'denied',
      ad_storage: marketing,
      ad_user_data: marketing,
      ad_personalization: marketing
    });
  }
} catch (e) {}
`;

/** Inline head script that sets Consent Mode v2 defaults before GTM loads. */
export async function ConsentModeBootstrap() {
  const nonce = await getNonce();
  return (
    <script
      id="consent-mode-default"
      nonce={nonce}
      // See the comment in components/JsonLd.tsx — browsers hide the
      // `nonce` attribute from DOM reads post-insertion, which produces a
      // false hydration-mismatch warning on this attribute alone.
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: consentBootstrap }}
    />
  );
}

/**
 * Renders nothing until the visitor accepts analytics cookies; GtmLoader then
 * injects the container. There is deliberately no <noscript> iframe: it would
 * contact Google for visitors who have no way to give consent.
 *
 * No-ops when NEXT_PUBLIC_GTM_ID is unset — safe to include unconditionally.
 */
export async function GoogleTagManager() {
  if (!GTM_ID) return null;
  const nonce = await getNonce();
  return <GtmLoader gtmId={GTM_ID} nonce={nonce} />;
}
