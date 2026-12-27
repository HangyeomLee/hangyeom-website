"use client";

import Link from "next/link";
import { useState } from "react";

export type IncidentRow = { id: string; date: string; tag: string; tagLabel?: string; title: string; slug: string };

export function IncidentList({
  rows,
  filters,
  big = false,
  allLabel = "ALL",
  filterLabel = "Filter by topic",
  filterLabels = {},
}: {
  rows: IncidentRow[];
  filters?: string[];
  big?: boolean;
  allLabel?: string;
  filterLabel?: string;
  filterLabels?: Record<string, string>;
}) {
  const [pick, setPick] = useState("ALL");
  const shown = pick === "ALL" ? rows : rows.filter((r) => r.tag === pick);
  return (
    <>
      {filters && (
        <div role="group" aria-label={filterLabel} className="filters">
          {filters.map((f) => (
            <button key={f} type="button" aria-pressed={f === pick} onClick={() => setPick(f)}>
              {f === "ALL" ? allLabel : filterLabels[f] ?? f}
            </button>
          ))}
        </div>
      )}
      <ul className={`log${big ? " big" : ""}`} style={filters ? { marginTop: 48 } : undefined}>
        {shown.map((p) => (
          <li key={p.slug}>
            <Link href={`/blog/${p.slug}`} className="row">
              <span className="mono signal id" style={{ viewTransitionName: `inc-${p.slug}` }}>{p.id || "—"}</span>
              <span className="mono date">{p.date}</span>
              <span className="mono tag">{p.tagLabel ?? p.tag}</span>
              <span className="t">
                <span className="tt" style={{ viewTransitionName: `post-${p.slug}` }}>{p.title}</span> <span className="arr muted" aria-hidden="true">→</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
