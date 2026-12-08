import Link from "next/link";
import { profile } from "../portfolioData";
import styles from "./home.module.css";

export function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <div className="section-label reveal" aria-hidden="true">
          <span className="section-label__num">00</span> Waterloo · Toronto
        </div>
        <h1 className={`${styles.heroTitle} reveal`} style={{ "--i": 1 } as React.CSSProperties}>
          {profile.name}
        </h1>
        <p className={`${styles.heroFacts} reveal`} style={{ "--i": 2 } as React.CSSProperties}>
          {profile.positioning}
        </p>

        <p className={`${styles.heroSubtitle} reveal`} style={{ "--i": 3 } as React.CSSProperties}>
          {profile.subtitle}
        </p>

        <div className={`${styles.heroCta} reveal`} style={{ "--i": 4 } as React.CSSProperties}>
          <Link href="/#projects" className={styles.btnPrimary}>
            See what I&rsquo;ve built
          </Link>
          <a href={`mailto:${profile.email}`} className={styles.btnSecondary}>
            Email me
          </a>
          <Link href="/resume" className={styles.btnSecondary}>
            Resume
          </Link>
          <a href={profile.github} target="_blank" rel="noreferrer" className={styles.btnSecondary}>
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className={styles.btnSecondary}>
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
