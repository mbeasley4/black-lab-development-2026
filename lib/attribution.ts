/**
 * Remembers which pages a visitor viewed during this visit so a contact
 * form submission can say where the inquiry came from.
 *
 * Held in memory only: nothing is written to cookies or browser storage,
 * and nothing leaves the browser unless the visitor submits the form.
 */

export type VisitSource = {
  /** First page viewed this visit. */
  landingPage: string;
  /** The site the visitor arrived from, if the browser shared it. */
  referrer: string;
  /** Pages viewed this visit, oldest first, most recent last. */
  pages: string[];
};

const MAX_PAGES = 15;

let landingPage = "";
let referrer = "";
const pages: string[] = [];

export function recordPageVisit(path: string): void {
  if (typeof window === "undefined") return;

  if (!landingPage) {
    landingPage = path + window.location.search;
    try {
      const from = document.referrer ? new URL(document.referrer) : null;
      referrer = from && from.host !== window.location.host ? from.host + from.pathname : "";
    } catch {
      referrer = "";
    }
  }

  if (pages[pages.length - 1] !== path) {
    pages.push(path);
    if (pages.length > MAX_PAGES) pages.shift();
  }
}

export function getVisitSource(): VisitSource {
  return { landingPage, referrer, pages: [...pages] };
}
