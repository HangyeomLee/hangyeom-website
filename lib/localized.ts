import * as en from "@/lib/content";
import * as ko from "@/lib/content.ko";
import type { Lang } from "@/lib/i18n";

// 언어에 맞는 내용을 한 번에 돌려줘요. 숫자, 링크, 이미지는 영어판 것을 그대로 써요.
export function postTitle(slug: string, fallback: string, lang: Lang) {
  return lang === "ko" ? ko.postTitlesKo[slug] ?? fallback : fallback;
}

export function tagLabel(tag: string, lang: Lang) {
  return lang === "ko" ? ko.tagLabelsKo[tag] ?? tag : tag;
}

export function contentFor(lang: Lang) {
  if (lang === "en") {
    return {
      site: en.site,
      proof: en.proof,
      timeline: en.timeline.map((t) => ({ ...t })),
      caseStudies: en.caseStudies,
      jobs: en.jobs,
      builds: en.builds,
      tools: en.tools,
    };
  }
  return {
    site: { ...en.site, ...ko.siteKo },
    proof: en.proof.map((p, i) => ({ ...p, ...ko.proofKo[i] })),
    timeline: en.timeline.map((t, i) => ({ ...t, ...ko.timelineKo[i] })),
    caseStudies: en.caseStudies.map((c) => ({
      ...c,
      ...ko.caseStudiesKo[c.slug],
      related: c.related.map((r) => ({ ...r, title: postTitle(r.slug, r.title, "ko") })),
    })),
    jobs: en.jobs.map((j, i) => ({ ...j, ...ko.jobsKo[i] })),
    builds: en.builds.map((b, i) => ({ ...b, ...ko.buildsKo[i] })),
    tools: en.tools.map((t, i) => ({ ...t, group: ko.toolGroupsKo[i] ?? t.group })),
  };
}
