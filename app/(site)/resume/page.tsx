import type { Metadata } from "next";
import { PrintButton } from "@/components/PrintButton";
import { contentFor } from "@/lib/localized";
import { getLang, t } from "@/lib/i18n";
import { PageTurn } from "@/components/PageTurn";

export async function generateMetadata(): Promise<Metadata> {
  return { title: t(await getLang()).resume.title, alternates: { canonical: "/resume" } };
}

export default async function Resume() {
  const lang = await getLang();
  const R = t(lang).resume;
  const { caseStudies, jobs, site, tools } = contentFor(lang);
  return (
    <PageTurn>
<main className="resume">
      <div className="resume-head">
        <div>
          <span className="mono signal">{R.head}</span>
          <h1>{site.name}</h1>
          <p className="muted" style={{ margin: 0, fontSize: 15 }}>
            {site.email} · github.com/HangyeomLee · linkedin.com/in/hangyeomlee · {site.location}
          </p>
        </div>
        <PrintButton label={R.download} />
      </div>

      <section className="resume-sec split-3">
        <h2>{R.education}</h2>
        <div className="r-item">
          <span className="r-role">{R.degree}</span>{" "}
          <span className="muted" style={{ fontSize: 15 }}>· {R.school}</span>
        </div>
      </section>

      <section className="resume-sec split-3">
        <h2>{R.experience}</h2>
        <div>
          {jobs.map((j) => (
            <div key={j.org} className="r-item">
              <div className="r-top">
                <div>
                  <span className="r-role">{j.role}</span> <span className="muted" style={{ fontSize: 15 }}>· {j.org}</span>
                </div>
                <span className="mono">{j.dates}</span>
              </div>
              <p>{j.line}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="resume-sec split-3">
        <h2>{R.projects}</h2>
        <div>
          {caseStudies.map((c) => (
            <div key={c.slug} className="r-item">
              <span className="r-role">{c.title}</span> <span className="muted" style={{ fontSize: 15 }}>· {c.meta}</span>
              <p>
                {c.decision} {c.result}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="resume-sec split-3">
        <h2>{R.skills}</h2>
        <div className="skills">
          {tools.map((t) => (
            <div key={t.group}>
              <span className="mono">{t.group}</span>
              <span style={{ fontSize: 16 }}>{t.items}</span>
            </div>
          ))}
          <div>
            <span className="mono">{R.spoken}</span>
            <span style={{ fontSize: 16 }}>{R.spokenValue}</span>
          </div>
        </div>
      </section>
    </main>
</PageTurn>
  );
}
