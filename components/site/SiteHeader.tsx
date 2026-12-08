"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./ThemeToggle";
import styles from "./site.module.css";

const NAV = [
  { label: "Projects", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Skills", href: "/#skills" },
  { label: "Blog", href: "/blog" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "/#contact" },
];

const SPY_IDS = ["projects", "experience", "skills", "contact"];

function isActive(pathname: string, href: string, spy: string | null) {
  if (href.startsWith("/#")) return pathname === "/" && spy === href.slice(2);
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMac, setIsMac] = useState(false);
  const [spy, setSpy] = useState<string | null>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setIsMac(/Mac|iPhone|iPad/.test(navigator.platform));
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Scroll-spy for home sections.
  useEffect(() => {
    if (pathname !== "/") {
      setSpy(null);
      return;
    }
    const els = SPY_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (els.length === 0 || typeof IntersectionObserver === "undefined") return;
    const visible = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target.id);
          else visible.delete(e.target.id);
        }
        setSpy(SPY_IDS.find((id) => visible.has(id)) ?? null);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  // Esc closes the mobile menu and returns focus to its button.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const openPalette = () => {
    window.dispatchEvent(new CustomEvent("open-cmdk"));
    setMenuOpen(false);
  };

  const links = NAV.map((item) => (
    <Link
      key={item.href}
      href={item.href}
      className={`${styles.navLink} ${isActive(pathname, item.href, spy) ? styles.navLinkActive : ""}`}
      aria-current={isActive(pathname, item.href, spy) ? "true" : undefined}
      onClick={() => setMenuOpen(false)}
    >
      {item.label}
    </Link>
  ));

  return (
    <header className={styles.header}>
      <div className={styles.headerInner}>
        <Link href="/" className={styles.logo}>
          Hangyeom Christian Lee
        </Link>

        <nav className={styles.nav} aria-label="Main">
          {links}
          <button type="button" className={styles.cmdBtn} onClick={openPalette}>
            Search
            <span className={styles.cmdKey}>{isMac ? "⌘K" : "Ctrl K"}</span>
          </button>
          <ThemeToggle />
        </nav>

        <div className={styles.mobileThemeSlot}>
          <ThemeToggle />
        </div>
        <button
          type="button"
          className={styles.menuBtn}
          ref={menuBtnRef}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          onClick={() => setMenuOpen((o) => !o)}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            {menuOpen ? (
              <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            ) : (
              <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <nav id="mobile-nav" className={styles.mobileNav} aria-label="Mobile">
          {links}
          <button type="button" className={styles.navLink} onClick={openPalette}>
            Search
          </button>
        </nav>
      )}
    </header>
  );
}
