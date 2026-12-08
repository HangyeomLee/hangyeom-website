export type ViewRow = {
  path: string;
  referrer_host: string | null;
  country: string | null;
  device: string | null;
  visitor_hash: string;
  created_at: string;
};

export type Count = { key: string; views: number; visitors: number };

export type Report = {
  days: { date: string; views: number; visitors: number }[];
  totals: { views: number; visitors: number };
  pages: Count[];
  referrers: Count[];
  countries: Count[];
  devices: Count[];
};

function tally(rows: ViewRow[], keyOf: (r: ViewRow) => string, limit: number): Count[] {
  const map = new Map<string, { views: number; visitors: Set<string> }>();
  for (const r of rows) {
    const key = keyOf(r);
    const entry = map.get(key) ?? { views: 0, visitors: new Set<string>() };
    entry.views += 1;
    entry.visitors.add(r.visitor_hash);
    map.set(key, entry);
  }
  return [...map.entries()]
    .map(([key, v]) => ({ key, views: v.views, visitors: v.visitors.size }))
    .sort((a, b) => b.views - a.views)
    .slice(0, limit);
}

/**
 * Aggregate raw page views. Visitor hashes rotate daily, so "visitors" means
 * visitor-days: someone who came on three days counts three times.
 */
export function buildReport(rows: ViewRow[], dayCount: number, now = new Date()): Report {
  const days: Report["days"] = [];
  const byDay = new Map<string, ViewRow[]>();
  for (const r of rows) {
    const d = r.created_at.slice(0, 10);
    const list = byDay.get(d);
    if (list) list.push(r);
    else byDay.set(d, [r]);
  }
  for (let i = dayCount - 1; i >= 0; i--) {
    const date = new Date(now.getTime() - i * 86_400_000).toISOString().slice(0, 10);
    const list = byDay.get(date) ?? [];
    days.push({ date, views: list.length, visitors: new Set(list.map((r) => r.visitor_hash)).size });
  }
  return {
    days,
    totals: {
      views: rows.length,
      visitors: days.reduce((n, d) => n + d.visitors, 0),
    },
    pages: tally(rows, (r) => r.path, 15),
    referrers: tally(rows, (r) => r.referrer_host ?? "(direct)", 10),
    countries: tally(rows, (r) => r.country ?? "??", 10),
    devices: tally(rows, (r) => r.device ?? "unknown", 3),
  };
}
