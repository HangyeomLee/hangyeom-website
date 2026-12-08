import { sideProjects, type SideProject } from "../portfolioData";
import styles from "./home.module.css";

function SideList({ items }: { items: SideProject[] }) {
  return (
    <ul className={styles.sideList}>
      {items.map((p) => (
        <li key={p.name} className={styles.sideItem}>
          <div className={styles.sideHead}>
            <span className={styles.sideName}>{p.name}</span>
            <span className={styles.sideYear}>{p.year}</span>
          </div>
          <p className={styles.sideBlurb}>{p.blurb}</p>
          <div className={styles.sideFoot}>
            <span className={styles.sideStack}>{p.stack}</span>
            <span className={styles.sideLinks}>
              {p.liveUrl && (
                <a href={p.liveUrl} target="_blank" rel="noreferrer">
                  Visit
                </a>
              )}
              {p.repoUrl && (
                <a href={p.repoUrl} target="_blank" rel="noreferrer">
                  Source
                </a>
              )}
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function SideProjectsSection() {
  const ai = sideProjects.filter((p) => p.group === "ai");
  const other = sideProjects.filter((p) => p.group !== "ai");
  return (
    <section id="side-projects" className={styles.section}>
      <div className={styles.container}>
        <div className="section-label" aria-hidden="true">
          <span className="section-label__num">04</span> Side projects
        </div>
        <h2 className={styles.sectionTitle}>Smaller things</h2>
        <p className={styles.sectionLead}>
          Weekend builds, coursework, and one site for a hotel. AI projects are grouped first.
        </p>

        <h3 className={styles.sideName}>AI projects</h3>
        <SideList items={ai} />
        <h3 className={styles.sideName}>Other builds</h3>
        <SideList items={other} />
      </div>
    </section>
  );
}
