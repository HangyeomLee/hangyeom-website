"use client";

import { useEffect } from "react";
import Link from "next/link";
import styles from "@/components/home/home.module.css";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className={styles.container} style={{ padding: "6rem 1.5rem", maxWidth: "620px" }}>
      <h1 className={styles.sectionTitle}>Something broke on my end</h1>
      <p className={styles.sectionLead} style={{ margin: "1rem 0 2rem" }}>
        The page hit an unexpected error. Trying again usually works.
      </p>
      <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
        <button type="button" className={styles.btnPrimary} onClick={reset}>
          Try again
        </button>
        <Link href="/" className={styles.btnSecondary}>
          Back to home
        </Link>
      </div>
    </div>
  );
}
