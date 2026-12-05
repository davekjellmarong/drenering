"use client";

import { useEffect } from "react";
import { track } from "@/src/utils/track";

// Site-wide listeners for events that would otherwise need client code in
// every server component:
// - quote_cta_clicked: any link to /tilbud, with the nearest data-cta value as
//   its location (header, mobile-bar, ctabox ...) or "inline" for text links.
// - faq_opened: a question opened in a <Faq> block (marked with data-faq).
export function Analytics() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.("a[href^='/tilbud']");
      if (!link || link.getAttribute("href")?.startsWith("/tilbud/takk")) return;
      const location = link.closest<HTMLElement>("[data-cta]")?.dataset.cta ?? "inline";
      track("quote_cta_clicked", {
        location,
        target: link.getAttribute("href") ?? "/tilbud",
        page: window.location.pathname,
      });
    };

    // "toggle" doesn't bubble, so listen in the capture phase.
    const onToggle = (event: Event) => {
      const details = event.target as HTMLDetailsElement;
      if (!(details instanceof HTMLDetailsElement) || !details.open) return;
      if (!details.closest("[data-faq]")) return;
      track("faq_opened", {
        question: details.querySelector("summary")?.textContent?.trim() ?? "",
        page: window.location.pathname,
      });
    };

    document.addEventListener("click", onClick);
    document.addEventListener("toggle", onToggle, true);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("toggle", onToggle, true);
    };
  }, []);

  return null;
}
