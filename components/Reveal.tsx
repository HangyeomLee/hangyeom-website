"use client";

import { useEffect, useRef } from "react";

// 화면에 들어올 때 살짝 떠오르는 효과. JS가 없거나 '동작 줄이기' 설정이면 처음부터 그대로 보여요.
export function Reveal({ children, as: Tag = "div", className = "", ...rest }: { children: React.ReactNode; as?: "div" | "section" | "article"; className?: string } & React.HTMLAttributes<HTMLElement>) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;
    const box = el.getBoundingClientRect();
    if (box.top < window.innerHeight) return; // 이미 보이는 건 숨기지 않음
    el.classList.add("is-hidden");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            el.classList.remove("is-hidden");
            io.disconnect();
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    io.observe(el);
    const onChange = () => {
      if (reduce.matches) el.classList.remove("is-hidden");
    };
    reduce.addEventListener("change", onChange);
    return () => {
      io.disconnect();
      reduce.removeEventListener("change", onChange);
    };
  }, []);
  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <Tag ref={ref as any} className={`reveal ${className}`} {...rest}>
      {children}
    </Tag>
  );
}
