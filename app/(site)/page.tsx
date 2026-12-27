import Link from "next/link";
import { SectionHead } from "@/components/Header";
import { IncidentList } from "@/components/IncidentList";
import { Reveal } from "@/components/Reveal";
import { timelineYears } from "@/lib/content";
import { contentFor } from "@/lib/localized";
import { getLang, t } from "@/lib/i18n";
import { getAllPostsSafe, toRows } from "@/lib/blog";
import { HashRedirect } from "@/components/HashRedirect";
import { PageTurn } from "@/components/PageTurn";
import { WordFill } from "@/components/WordFill";
import { Avatar } from "@/components/Avatar";
import { ProjectTeaser } from "@/components/ProjectTeaser";

export default async function Home() {
  const lang = await getLang();
  const ui = t(lang);
  const h = ui.home;
  const { builds, caseStudies, jobs, proof, site, timeline } = contentFor(lang);
  const rows = toRows(await getAllPostsSafe(), lang);
  // 메인 화면에 소개할 대표 글 (바꾸려면 이 주소만 고치면 돼요)
  const featured = rows.find((r) => r.slug === "the-door-that-kept-being-left-open");
  return (
    <PageTurn>
      <HashRedirect />
<main>
      <section className="wrap hero has-bg">
        <div className="hero-bg" aria-hidden="true" />
        <div className="split">
          <div className="hero-meta">
            <span className="mono ink">{h.metaPortfolio}</span>
            <span className="mono">{h.metaEdition}</span>
            <span className="mono">{h.metaSchool}</span>
          </div>
          <div>
            <h1 className="ink-in">
              Hangyeom
              <br />
              Christian <em className="accent">Lee</em>
              <Avatar label={lang === "ko" ? "이한겸의 아바타" : "Hangyeom’s avatar"} />
            </h1>
            <div className="hero-row rise-2">
              <p className="lede">{site.tagline}</p>
              <div className="status">
                <div>
                  <span className="mono signal">{h.now}</span>
                  <span>{h.nowText}</span>
                </div>
                <div>
                  <span className="mono">{h.next}</span>
                  <span>{h.nextText(site.nextTerm)}</span>
                </div>
              </div>
            </div>
            <div className="btns rise-3">
              <Link href="#work" className="btn solid">
                {h.seeWork}
              </Link>
              <a href={site.github} className="btn">
                GitHub
              </a>
              <a href={site.linkedin} className="btn">
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap" aria-label="Timeline" style={{ paddingBottom: 72 }}>
        <div className="split">
          <div className="hero-meta" style={{ paddingTop: 4 }}>
            <span className="mono ink">{h.atAGlance}</span>
            <span className="mono">2023 – 2027</span>
          </div>
          <div>
            <div className="tl-scroll">
              <div className="tl">
                {timeline.map((t) => {
                  // 막대 한 칸 = 한 달, 0번 칸 = 2023년 5월
                  const month = (i: number) => {
                    const d = new Date(2023, 4 + i, 1);
                    return lang === "ko" ? `${d.getFullYear()}.${d.getMonth() + 1}` : d.toLocaleString("en", { month: "short", year: "numeric" });
                  };
                  const last = "lastMonth" in t && typeof t.lastMonth === "number" ? t.lastMonth : t.start + t.length - 1;
                  const months = last - t.start + 1;
                  const edge = t.start < 6 ? " pop-left" : t.start + t.length > 42 ? " pop-right" : "";
                  return (
                    <div
                      key={`${t.label}-${t.start}`}
                      className={`bar ${t.kind}${edge}`}
                      tabIndex={0}
                      aria-label={`${t.label}, ${t.note}, ${month(t.start)} – ${month(last)}`}
                      style={{ "--len": t.length } as React.CSSProperties}
                    >
                      <b>{t.label}</b>
                      <span>{t.note}</span>
                      <i className="bar-when" aria-hidden="true">
                        <span className="pop-when">
                          {month(t.start)} – {month(last)} · {lang === "ko" ? `${months}개월` : `${months} mo`}
                        </span>
                      </i>
                    </div>
                  );
                })}
              </div>
              <div className="tl-years">
                {timelineYears.map((y) => (
                  <div key={y.year} className="mono ink" style={{ gridColumn: `${y.start} / span ${y.span}`, fontSize: 11 }}>
                    {y.year}
                  </div>
                ))}
              </div>
            </div>
            <div className="legend mono ink" style={{ fontSize: 11 }}>
              <span><i aria-hidden="true" style={{ background: "var(--ink)" }} />{h.legend.work}</span>
              <span><i aria-hidden="true" style={{ background: "var(--mute)" }} />{h.legend.service}</span>
              <span><i aria-hidden="true" style={{ border: "1px dashed var(--ink)" }} />{h.legend.study}</span>
              <span><i aria-hidden="true" style={{ background: "var(--signal)" }} />{h.legend.next}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap statement" aria-label={lang === "ko" ? "소개" : "About"}>
        <WordFill text={h.statement} />
      </section>

      <section className="wrap sec" aria-label="Proof">
        <div className="split">
          <div style={{ paddingTop: 22 }}>
            <span className="mono ink">{h.inNumbers}</span>
          </div>
          <div className="ledger">
            {proof.map((p) => (
              <div key={p.value} className="row">
                <div className="v">
                  {p.value}
                  <small> {p.unit}</small>
                </div>
                <div style={{ fontSize: 16 }}>{p.note}</div>
                <div className="src mono">{p.source}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="work" className="wrap" style={{ paddingBottom: 24 }}>
        <SectionHead num="01" title={h.work} right={<span className="mono">{h.workNote}</span>} />
        <div className="teaser-list">
          {caseStudies.map((c) => (
            <ProjectTeaser
              key={c.slug}
              slug={c.slug}
              letter={c.letter}
              title={c.title}
              subtitle={c.subtitle}
              lang={lang}
              cta={lang === "ko" ? "케이스 스터디 바로 가기" : "Go to the case study"}
            />
          ))}
        </div>
      </section>

      <Reveal as="section" className="wrap sec" id="log">
        <SectionHead
          num="02"
          title={h.log}
          right={
            <Link href="/blog" className="more">
              {h.allPosts(rows.length)}
            </Link>
          }
        />
        {featured && (
          <div className="feat-post">
          <div className="fp-card">
            <div className="fp-text">
              <span className="mono fp-kicker">{lang === "ko" ? "대표 글" : "Featured post"} · {featured.tagLabel ?? featured.tag}</span>
              <Link href={`/blog/${featured.slug}`} className="fp-title">{featured.title}</Link>
              <p className="fp-ex">{featured.excerpt}</p>
              <span className="mono fp-meta">{featured.date} · {lang === "ko" ? `${featured.minutes}분` : `${featured.minutes} min`}</span>
              <div className="fp-actions">
                <Link href={`/blog/${featured.slug}`} className="fp-btn primary">{lang === "ko" ? "글 읽기" : "Read the post"}</Link>
                <Link href="/blog" className="fp-btn">{lang === "ko" ? "블로그 가기" : "Go to the blog"} <span aria-hidden="true">→</span></Link>
              </div>
            </div>
          </div>
          </div>
        )}
        <div className="split">
          <p className="muted" style={{ margin: 0, fontSize: 15 }}>
            {h.logIntro}
          </p>
          <IncidentList rows={rows.slice(0, 5)} />
        </div>
      </Reveal>

      <Reveal as="section" className="wrap sec" id="experience">
        <SectionHead num="03" title={h.experience} />
        <ul className="jobs">
          {jobs.map((j) => (
            <li key={j.org} className="job row split">
              <div className={`when mono${"next" in j && j.next ? " signal" : ""}`}>{j.dates}</div>
              <div className="body">
                <div>
                  <span className="role">{j.role}</span>
                  <br />
                  <span className="org">{j.org}</span>
                </div>
                <p>{j.line}</p>
              </div>
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal as="section" className="wrap sec">
        <SectionHead num="04" title={h.builds} />
        <div className="builds">
          {builds.map((b) => (
            <a key={b.name} href={b.href} className="build">
              <div className="top">
                <span className="name">{b.name}</span>
                <span className="mono">{b.year}</span>
              </div>
              <p>{b.line}</p>
              <span className="mono">{b.stack}</span>
            </a>
          ))}
        </div>
      </Reveal>

      <section id="contact" className="ct">
        <div className="wrap ct-top">
          <div className="ct-head">
            <span className="sec-num">05</span>
            <h2 className="ct-title">
              {lang === "ko" ? (
                <>
                  <em>{site.nextTerm}</em> {h.hiring}
                </>
              ) : (
                <>
                  {h.hiring} <em>{site.nextTerm}</em>?
                </>
              )}
            </h2>
          </div>
          <a href={`mailto:${site.email}`} className="ct-mail">
            {site.email} <span aria-hidden="true">↗</span>
          </a>
          <p className="ct-connect">
            {lang === "ko" ? (
              <>
                <a href={site.linkedin}>LinkedIn</a>, <a href={site.github}>GitHub</a>에서도 볼 수 있고, <Link href="/resume">이력서</Link>는 한 페이지로 정리해 두었어요.
              </>
            ) : (
              <>
                Also on <a href={site.linkedin}>LinkedIn</a> and <a href={site.github}>GitHub</a>. The <Link href="/resume">resume</Link> fits on one page.
              </>
            )}
          </p>
        </div>
      </section>
    </main>
</PageTurn>
  );
}
