/**
 * Global behaviors, loaded on every page (see skeleton.liquid).
 *
 * 1. Anti-harvest mailto. The contact address never appears in the shipped
 *    HTML: `a.js-mailto` links carry no usable href in the source, and this
 *    module fills it in at runtime from a base64 constant. Bots that scrape
 *    served pages for email addresses find nothing.
 *
 * 2. Umami click tracking. Any element carrying `data-umami="<event name>"`
 *    fires `umami.track(name)` on click, via a single delegated listener.
 *    Event names: `cta_email` (any mailto link), `cta_book_chat`
 *    (Proton booking calendar link — used sitewide, including the
 *    sticky mobile CTA bar in the base layout).
 */

declare global {
    interface Window {
        umami?: { track: (eventName: string, properties?: Record<string, unknown>) => void };
    }
}

/** base64-encoded contact email — keep the plaintext address out of shipped assets */
const EMAIL_B64 = "am9yZGFuQGRhbW5nb29kLnRlY2g=";

function buildMailtoLinks(): void {
    const email = atob(EMAIL_B64);
    for (const a of document.querySelectorAll<HTMLAnchorElement>("a.js-mailto")) {
        a.href = `mailto:${email}`;
    }
}

function trackClick(event: MouseEvent): void {
    const target =
        event.target instanceof Element ? event.target.closest<HTMLElement>("[data-umami]") : null;
    if (!target) return;
    const name = target.getAttribute("data-umami");
    if (name && window.umami && typeof window.umami.track === "function") {
        window.umami.track(name);
    }
}

document.addEventListener("click", trackClick, { passive: true });

// This file loads as a module (deferred), so the document is fully parsed
// before it runs — no DOMContentLoaded wait needed.
buildMailtoLinks();

export {};
