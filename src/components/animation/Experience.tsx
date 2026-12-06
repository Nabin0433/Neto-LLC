"use client";
import { useEffect } from "react";
import { useReducedMotion } from "motion/react";
import { usePathname } from "next/navigation";
// Native scrolling stays untouched. Content remains visible without JavaScript.
export function Experience() {
  const reduced = useReducedMotion();
  const pathname = usePathname();
  useEffect(() => {
    if (reduced) return;
    const animations: Animation[] = [];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          animations.push(
            el.animate(
              [
                {
                  transform: "translateY(22px)",
                  opacity: 1,
                  clipPath: "inset(0 0 8% 0)",
                },
                {
                  transform: "translateY(0)",
                  opacity: 1,
                  clipPath: "inset(0 0 0 0)",
                },
              ],
              {
                duration: 850,
                easing: "cubic-bezier(.22,1,.36,1)",
                fill: "none",
              },
            ),
          );
          observer.unobserve(el);
        });
      },
      { threshold: 0.06 },
    );
    document
      .querySelectorAll("[data-reveal]")
      .forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      animations.forEach((a) => a.cancel());
    };
  }, [reduced, pathname]);
  return null;
}
