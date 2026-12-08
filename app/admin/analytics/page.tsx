import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { getSupabase } from "@/lib/supabase";
import { buildReport, type Count, type ViewRow } from "@/lib/analytics-report";
import styles from "@/components/admin/admin.module.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Analytics",
  robots: { index: false, follow: false },
};

const RANGES = [7, 30, 90] as const;

function Table({ title, rows }: { title: string; rows: Count[] }) {
  const max = Math.max(1, ...rows.map((r) => r.views));
  return (
    <div className={styles.statCard}>
      <h2 className={styles.statTitle}>{title}</h2>
      {rows.length === 0 && <p className={styles.statEmpty}>No data yet.</p>}
      <ul className={styles.statList}>
        {rows.map((r) => (
          <li key={r.key} className={styles.statRow}>
            <span className={styles.statBar} style={{ width: `${(r.views / max) * 100}%` }} />
            <span className={styles.statKey}>{r.key}</span>
            <span className={styles.statNum}>{r.views}</span>
            <span className={styles.statNumMuted}>{r.visitors}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function AnalyticsPage({
  searchParams,
}: {
  searchParams: Promise<{ days?: string }>;
}) {
  if (!(await isAdmin())) redirect("/admin");
  const { days: daysParam } = await searchParams;
  const days = RANGES.find((d) => String(d) === daysParam) ?? 30;

  const supabase = getSupabase();
  let rows: ViewRow[] = [];
  let error: string | null = null;
  if (supabase) {
    const since = new Date(Date.now() - (days - 1) * 86_400_000);
    since.setUTCHours(0, 0, 0, 0);
    const res = await supabase
      .from("page_views")
      .select("path, referrer_host, country, device, visitor_hash, created_at")
      .gte("created_at", since.toISOString())
      .order("created_at", { ascending: false })
      .limit(50_000);
    if (res.error) error = res.error.message;
    rows = res.data ?? [];
  } else {
    error = "Supabase is not configured.";
  }

  const report = buildReport(rows, days);
  const maxDay = Math.max(1, ...report.days.map((d) => d.views));

  return (
    <div className={styles.adminWrap}>
      <div className={styles.adminHeader}>
        <h1 className={styles.adminTitle}>Analytics</h1>
        <div className={styles.adminActions}>
          {RANGES.map((d) => (
            <Link
              key={d}
              href={`/admin/analytics?days=${d}`}
              className={d === days ? styles.btnPrimary : styles.btnSecondary}
            >
              {d}d
            </Link>
          ))}
          <Link href="/admin" className={styles.btnSecondary}>
            ← Posts
          </Link>
        </div>
      </div>

      {error && (
        <p className={styles.statError}>
          {error} If the page_views table is missing, run
          supabase/migrations/2026_12_bilingual_ideas_analytics.sql.
        </p>
      )}

      <div className={styles.statTotals}>
        <div>
          <span className={styles.statBig}>{report.totals.views.toLocaleString()}</span>
          <span className={styles.statLabel}>page views</span>
        </div>
        <div>
          <span className={styles.statBig}>{report.totals.visitors.toLocaleString()}</span>
          <span className={styles.statLabel}>visitor-days</span>
        </div>
      </div>

      <div className={styles.statChart} role="img" aria-label={`Daily page views, last ${days} days`}>
        {report.days.map((d) => (
          <div key={d.date} className={styles.statDay} title={`${d.date}: ${d.views} views, ${d.visitors} visitors`}>
            <span className={styles.statDayBar} style={{ height: `${(d.views / maxDay) * 100}%` }} />
          </div>
        ))}
      </div>
      <div className={styles.statChartAxis}>
        <span>{report.days[0]?.date}</span>
        <span>{report.days.at(-1)?.date}</span>
      </div>

      <div className={styles.statGrid}>
        <Table title="Pages" rows={report.pages} />
        <Table title="Referrers" rows={report.referrers} />
        <Table title="Countries" rows={report.countries} />
        <Table title="Devices" rows={report.devices} />
      </div>

      <p className={styles.statFoot}>
        Views · visitor-days. Visitors are counted per day from a hash that rotates daily; no IP
        addresses are stored. Your own visits while signed in, bots, and Do Not Track browsers are
        not counted. Vercel Analytics (dashboard on vercel.com) runs alongside this.
      </p>
    </div>
  );
}
