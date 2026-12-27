import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Figure } from "@/components/Figure";
import { Reveal } from "@/components/Reveal";
import { IncidentReplay } from "@/components/demos/IncidentReplay";
import { PermissionDemo } from "@/components/demos/PermissionDemo";
import { ZoneDemo } from "@/components/demos/ZoneDemo";
import { caseStudies } from "@/lib/content";
import { contentFor } from "@/lib/localized";
import { getLang, t } from "@/lib/i18n";
import { getAllPostsSafe, toRows } from "@/lib/blog";
import { PageTurn } from "@/components/PageTurn";
import { Story } from "@/components/Story";
import { Flowchart } from "@/components/Flowchart";
import { ZoomStory } from "@/components/ZoomStory";
import { illustrations } from "@/components/Illustrations";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = contentFor(await getLang()).caseStudies.find((x) => x.slug === slug);
  return c ? { title: c.title, description: c.intro, alternates: { canonical: `/projects/${c.slug}` } } : {};
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const lang = await getLang();
  const ui = t(lang);
  const L = ui.cs;
  const c = contentFor(lang).caseStudies.find((x) => x.slug === slug);
  if (!c) notFound();
  const rows = toRows(await getAllPostsSafe(), lang);
  const h = ui.home;
  const g = c.gallery;
  const body = (id: string) => c.sections.find((x) => x.id === id && !x.callout)?.body;
  const beats = [
    { label: h.problem, line: c.problem, body: body("problem"), shot: g[0] },
    { label: h.decision, line: c.decision, body: body("decision"), shot: g[1] ?? g[0] },
    { label: h.result, line: c.result, body: body("result"), shot: g[2] ?? g[1] ?? g[0] },
  ];
  const arts = illustrations[c.slug];
  if (arts) beats.forEach((b, i) => { const Art = arts[i]; if (Art) (b as typeof b & { art?: React.ReactNode }).art = <Art lang={lang} />; });
  const rest = g;
  const tradeoff = c.sections.find((s) => s.callout);

  return (
    <PageTurn>
<main className={`wrap cs theme-${c.slug}`}>
      <div className="cs-glow" aria-hidden="true" />
      <ZoomStory slug={c.slug} lang={lang} label={lang === "ko" ? "이야기로 보는 프로젝트" : "The project as a story"} ctaHref="#story" ctaLabel={lang === "ko" ? "자세한 이야기" : "Read the full story"} vt={`zs-${c.slug}`} />
      <span id="story" />
      <Link href="/#work" transitionTypes={["nav-back"]} style={{ display: "inline-flex", alignItems: "center", minHeight: 44, fontSize: 15 }}>
        {L.back}
      </Link>
      <div className="split" style={{ marginTop: 24 }}>
        <div style={{ paddingTop: 14 }}>
          <span className="cs-chip">{L.caseStudy} {c.letter}</span>
        </div>
        <div>
          <h1 className="ink-in" style={{ viewTransitionName: `cs-title-${c.slug}` }}>
            {c.title}
            <span className="cs-sub">{c.subtitle}</span>
          </h1>
          <p className="intro rise-2">{c.intro}</p>
          <div className="facts rise-3">
            {c.facts.map((f) => (
              <div key={f.label}>
                <span className="mono">{f.label}</span>
                <strong>{f.value}</strong>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Story headA={L.storyA} headB={L.storyB} kicker={`${L.caseStudy} ${c.letter}`} title={c.title} beats={beats} vt={`shot-${c.slug}`} />
      <Flowchart slug={c.slug} lang={lang} heading={lang === "ko" ? "생각의 흐름" : "How I thought it through"} />

      <div id="try" className="demos-intro split">
        <div style={{ paddingTop: 10 }}>
          <span className="mono signal">{L.play}</span>
        </div>
        <h2>
          {L.tryA} <em className="accent">{L.tryB}</em>
        </h2>
      </div>
      {c.slug === "mask12" && (
        <>
          <PermissionDemo lang={lang} />
          <IncidentReplay lang={lang} title={rows.find((r) => r.slug === "the-door-that-kept-being-left-open")?.title ?? ""} incId={rows.find((r) => r.slug === "the-door-that-kept-being-left-open")?.id ?? "INC"} />
        </>
      )}
      {c.slug === "crowd-monitoring" && <ZoneDemo src={c.screenshot} lang={lang} />}

      <div style={{ marginTop: 72 }}>
        {c.sections
          .filter((s) => !s.callout && !["problem", "decision", "result"].includes(s.id))
          .map((s) => (
            <Reveal as="section" key={s.id} id={s.id} className="cs-sec split-3">
              <h2>{s.title}</h2>
              <p>{s.body}</p>
            </Reveal>
          ))}
        {tradeoff && (
          <Reveal as="section" id={tradeoff.id} className="cs-sec split-3">
            <div>
              <span className="mono signal">{tradeoff.title}</span>
            </div>
            <p className="quote">“{tradeoff.body}”</p>
          </Reveal>
        )}
        {c.built && (
          <Reveal as="section" id="built" className="cs-sec split-3">
            <h2>{L.built}</h2>
            <div className="built">
              {c.built.map((b) => (
                <div key={b.title}>
                  <b>{b.title}</b>
                  <p>{b.body}</p>
                </div>
              ))}
            </div>
          </Reveal>
        )}
        {rest.length > 0 && (
          <Reveal as="section" id="screens" className="cs-sec">
            <h2 style={{ marginBottom: 28 }}>{L.screens}</h2>
            <div className="gallery">
              {rest.map((g, i) => (
                <Figure key={g.src} src={g.src} caption={g.caption} n={i + 1} figLabel={ui.fig} />
              ))}
            </div>
          </Reveal>
        )}
        {(c.stack.length > 0 || c.links.length > 0) && (
          <section className="cs-sec split-3">
            <div>
              <span className="mono signal">{L.stack}</span>
            </div>
            <div>
              <span className="mono ink">{c.stack.join(" · ")}</span>
              {c.links.map((l) => (
                <a key={l.href} href={l.href} className="cs-link" style={{ display: "block", marginTop: 12 }}>
                  {l.label} →
                </a>
              ))}
            </div>
          </section>
        )}
        {c.related.length > 0 && (
          <section className="cs-sec split-3">
            <div>
              <span className="mono signal">{L.related}</span>
            </div>
            <div className="related">
              {c.related.map((r) => (
                <Link key={r.slug} href={`/blog/${r.slug}`}>
                  {rows.find((x) => x.slug === r.slug)?.id} — {r.title} →
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
</PageTurn>
  );
}
