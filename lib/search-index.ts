import "server-only";
import { experience, products, profile, sideProjects, skills } from "@/components/portfolioData";
import type { SearchItem } from "./search";
import { getSupabase } from "./supabase";
import { htmlToText, normalize } from "./posts";

const BODY_CHARS = 6000;

function stripLinks(s: string) {
  return s.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
}

export function staticSearchItems(): SearchItem[] {
  return [
    { label: "Home", meta: "", href: "/" },
    { label: "Projects", meta: "Section", href: "/#projects" },
    ...products.map((p) => ({
      label: p.title,
      meta: p.tag,
      href: `/projects/${p.slug}`,
      text: [p.oneLiner, p.summary, p.stack.join(" "), ...p.impact.map(stripLinks)].join(" "),
    })),
    { label: "Writing", meta: "Section", href: "/#writing" },
    ...experience.map((e) => ({
      label: `${e.role} — ${e.company}`,
      meta: "Experience",
      href: "/#experience",
      text: [e.period, e.description, ...e.bullets.map(stripLinks)].join(" "),
    })),
    ...sideProjects.map((s) => ({
      label: s.name,
      meta: "Side project",
      href: s.liveUrl ?? s.repoUrl ?? "/#side-projects",
      external: Boolean(s.liveUrl ?? s.repoUrl),
      text: `${s.blurb} ${s.stack}`,
    })),
    {
      label: "Skills",
      meta: "Section",
      href: "/#skills",
      text: skills.map((g) => `${g.label} ${g.items.join(" ")}`).join(" "),
    },
    { label: "Blog", meta: "", href: "/blog" },
    { label: "Resume", meta: "", href: "/resume" },
    { label: "Contact", meta: "Section", href: "/#contact", text: `${profile.email} ${profile.location}` },
    { label: "GitHub", meta: "External", href: profile.github, external: true },
    { label: "LinkedIn", meta: "External", href: profile.linkedin, external: true },
  ];
}

export async function postSearchItems(): Promise<SearchItem[]> {
  const supabase = getSupabase();
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .eq("published", true)
    .order("created_at", { ascending: false });
  if (error || !data) return [];
  return data.map((row) => {
    const post = normalize(row);
    const translated = Object.values(post.translations)
      .map((t) => `${t?.title ?? ""} ${htmlToText(t?.content ?? "").slice(0, BODY_CHARS)}`)
      .join(" ");
    return {
      label: post.title,
      meta: "Post",
      href: `/blog/${post.slug}`,
      text: `${post.tags.join(" ")} ${htmlToText(post.content).slice(0, BODY_CHARS)} ${translated}`,
    };
  });
}
