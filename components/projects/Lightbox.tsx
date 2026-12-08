"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import styles from "./lightbox.module.css";

export type LightboxImage = {
  src: string;
  alt: string;
  label?: string;
};

type Props = {
  images: LightboxImage[];
  startIndex?: number;
  onClose: () => void;
};

export function Lightbox({ images, startIndex = 0, onClose }: Props) {
  const [idx, setIdx] = useState(startIndex);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Focus management: focus close button, restore focus on unmount, lock body scroll.
  useEffect(() => {
    const trigger = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
      trigger?.focus?.();
    };
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>("button:not([disabled])");
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement;
        if (e.shiftKey && (active === first || !dialogRef.current.contains(active))) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && (active === last || !dialogRef.current.contains(active))) {
          e.preventDefault();
          first.focus();
        }
        return;
      }
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setIdx((i) => (i + 1) % images.length);
      if (e.key === "ArrowLeft") setIdx((i) => (i - 1 + images.length) % images.length);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [images.length, onClose]);

  const current = images[idx];

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div
        ref={dialogRef}
        className={styles.content}
        role="dialog"
        aria-modal="true"
        aria-label={current.label ? `Image viewer: ${current.label}` : "Image viewer"}
        onClick={(e) => e.stopPropagation()}
      >
        <button ref={closeRef} className={styles.close} onClick={onClose} aria-label="Close">
          ×
        </button>

        <div className={styles.imageWrap}>
          <Image
            key={idx}
            src={current.src}
            alt={current.alt}
            width={1200}
            height={800}
            sizes="90vw"
            className={styles.image}
          />
        </div>

        <div className={styles.footer}>
          {images.length > 1 && (
            <div className={styles.nav}>
              <button
                className={styles.navBtn}
                aria-label="Previous image"
                onClick={() => setIdx((i) => (i - 1 + images.length) % images.length)}
              >
                ←
              </button>
              <button
                className={styles.navBtn}
                aria-label="Next image"
                onClick={() => setIdx((i) => (i + 1) % images.length)}
              >
                →
              </button>
            </div>
          )}
          {current.label && <span>{current.label}</span>}
          {images.length > 1 && (
            <span className={styles.counter}>
              {idx + 1} / {images.length}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
