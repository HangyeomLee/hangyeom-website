import Link from "next/link";
import { experience } from "../portfolioData";
import { RichText } from "../RichText";
import styles from "./home.module.css";

// The home page shows the top of each role; the resume has the rest.
const VISIBLE = 3;

export function ExperienceSection() {
  return (
    <section id="experience" className={styles.section}>
      <div className={styles.container}>
        <div className="section-label" aria-hidden="true">
          <span className="section-label__num">03</span> Experience
        </div>
        <h2 className={styles.sectionTitle}>Where I&rsquo;ve worked</h2>
        <div className={styles.timeline}>
          {experience.map((e) => (
            <div key={`${e.company}-${e.period}`} className={styles.timelineItem}>
              <span className={styles.timelineDot} />
              <div className={styles.expHeader}>
                <span className={styles.expRole}>{e.role}</span>
                <span className={styles.expCompany}>{e.company}</span>
                <span className={styles.expPeriod}>{e.period}</span>
              </div>
              <p className={styles.expDescription}>{e.description}</p>
              {e.bullets.length > 0 && (
                <ul className={styles.expBullets}>
                  {e.bullets.slice(0, VISIBLE).map((b) => (
                    <li key={b}>
                      <RichText className={styles.inlineLink}>{b}</RichText>
                    </li>
                  ))}
                </ul>
              )}
              {e.bullets.length > VISIBLE && (
                <details className={styles.expMore}>
                  <summary>Show {e.bullets.length - VISIBLE} more</summary>
                  <ul className={styles.expBullets}>
                    {e.bullets.slice(VISIBLE).map((b) => (
                      <li key={b}>
                        <RichText className={styles.inlineLink}>{b}</RichText>
                      </li>
                    ))}
                  </ul>
                </details>
              )}
            </div>
          ))}
        </div>
        <Link href="/resume" className={styles.postsMore}>
          Full resume
        </Link>
      </div>
    </section>
  );
}
