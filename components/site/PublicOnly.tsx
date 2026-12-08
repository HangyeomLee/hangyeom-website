"use client";

import { usePathname } from "next/navigation";

// The admin area is a tool, not part of the portfolio: no site header, footer
// or search palette there.
export function PublicOnly({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;
  return <>{children}</>;
}
