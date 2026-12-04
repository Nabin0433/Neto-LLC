"use client";
import { LazyMotion } from "motion/react";
// The first paint uses server-rendered content. Motion features are needed only
// when the visitor starts exploring; load on any input, including keyboard use.
function loadFeatures() {
  return new Promise<(typeof import("motion/react"))["domAnimation"]>(
    (resolve) => {
      const events = ["scroll", "pointerdown", "keydown"] as const;
      const load = () => {
        events.forEach((event) => window.removeEventListener(event, load));
        import("./motion-features").then((module) => resolve(module.default));
      };
      if (window.scrollY > 10) load();
      else
        events.forEach((event) =>
          window.addEventListener(event, load, { once: true, passive: true }),
        );
    },
  );
}
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      {children}
    </LazyMotion>
  );
}
