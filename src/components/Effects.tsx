"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Global, lightweight interaction effects:
 * - Scroll reveal for any element with `data-reveal` (stagger via style="--d: 120ms").
 *   Uses the Web Animations API (fill: forwards) instead of toggling attributes,
 *   so it never touches React-managed markup and can't cause hydration mismatches.
 * - Cursor spotlight for any `.spotlight` element (sets --x / --y).
 */
/** Elements that have already animated in (survives effect re-runs). */
const done = new WeakSet<Element>();

export function Effects() {
  const pathname = usePathname();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          io.unobserve(el);
          done.add(el);
          const d = parseFloat(getComputedStyle(el).getPropertyValue("--d")) || 0;
          el.animate(
            [
              { opacity: 0, transform: "translateY(28px)", filter: "blur(4px)" },
              { opacity: 1, transform: "none", filter: "blur(0)" },
            ],
            { duration: 800, delay: d, easing: "cubic-bezier(0.2, 0.7, 0.2, 1)", fill: "forwards" },
          );
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );

    const watched = new WeakSet<Element>();
    const scan = () =>
      document.querySelectorAll("[data-reveal]").forEach((el) => {
        if (done.has(el) || watched.has(el)) return;
        watched.add(el);
        io.observe(el);
      });
    scan();
    // Catch content that streams in after the first scan.
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);

  useEffect(() => {
    function onMove(e: PointerEvent) {
      const card = (e.target as HTMLElement | null)?.closest<HTMLElement>(".spotlight");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--x", `${e.clientX - r.left}px`);
      card.style.setProperty("--y", `${e.clientY - r.top}px`);
    }
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
  }, []);

  return null;
}
