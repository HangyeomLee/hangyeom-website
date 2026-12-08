"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/** Sends one beacon per page navigation to /api/track. Honours Do Not Track. */
export function PageViewTracker() {
  const pathname = usePathname();
  const last = useRef<string | null>(null);
  const sentFirst = useRef(false);

  useEffect(() => {
    if (!pathname || pathname === last.current || pathname.startsWith("/admin")) return;
    if (navigator.doNotTrack === "1") return;
    last.current = pathname;
    // Only the first view in a tab carries the external referrer; later views
    // are client-side navigation inside the site.
    const referrer = sentFirst.current ? "" : document.referrer;
    sentFirst.current = true;
    const payload = JSON.stringify({ path: pathname, referrer });
    if (!navigator.sendBeacon?.("/api/track", new Blob([payload], { type: "text/plain" }))) {
      fetch("/api/track", { method: "POST", body: payload, keepalive: true }).catch(() => {});
    }
  }, [pathname]);

  return null;
}
