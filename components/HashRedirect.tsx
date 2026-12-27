"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

// 예전 사이트의 해시 주소(#project/..., #post/..., #projects 등)로 들어온 사람을 새 주소로 보내요.
const PROJECTS: Record<string, string> = {
  mask12: "mask12", "mask12.com": "mask12", "fifa2026.ca": "mask12",
  "ai-monitoring": "crowd-monitoring", "crowd-monitoring": "crowd-monitoring",
};
const SECTIONS: Record<string, string> = {
  projects: "/#work", writing: "/#log", "new-post": "/admin", blog: "/blog", about: "/#contact",
};

export function HashRedirect() {
  const router = useRouter();
  useEffect(() => {
    let raw = window.location.hash.slice(1);
    try {
      raw = decodeURIComponent(raw);
    } catch {
      return;
    }
    const lower = raw.toLowerCase();
    if (lower.startsWith("project/")) {
      const slug = PROJECTS[lower.slice("project/".length)];
      router.replace(slug ? `/projects/${slug}` : "/#work");
    } else if (lower.startsWith("post/")) {
      router.replace(`/blog/${encodeURIComponent(raw.slice("post/".length))}`);
    } else if (lower.startsWith("edit-post/")) {
      router.replace("/admin");
    } else if (Object.hasOwn(SECTIONS, lower)) {
      router.replace(SECTIONS[lower]);
    }
  }, [router]);
  return null;
}
