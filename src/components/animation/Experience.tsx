"use client";
import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import { usePathname } from "next/navigation";
import { Brand } from "@/components/ui/Brand";
export function Experience() {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const [intro, setIntro] = useState(false);
  useEffect(() => {
    if (reduced) return;
    try {
      if (!sessionStorage.getItem("neto-entered")) {
        sessionStorage.setItem("neto-entered", "1");
        const start = setTimeout(() => setIntro(true), 0);
        const end = setTimeout(() => setIntro(false), 950);
        return () => {
          clearTimeout(start);
          clearTimeout(end);
        };
      }
    } catch {}
  }, [reduced]);
  useEffect(() => {
    if (reduced) return;
    let dispose = () => {};
    let cancelled = false;
    const load = () => {
      Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
        ([{ gsap }, { ScrollTrigger }]) => {
          if (cancelled) return;
          gsap.registerPlugin(ScrollTrigger);
          const ctx = gsap.context(() => {
            gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
              if (el.getBoundingClientRect().top < window.innerHeight * 0.8)
                return;
              gsap.from(el, {
                y: 28,
                opacity: 0,
                duration: 0.8,
                ease: "power2.out",
                scrollTrigger: { trigger: el, start: "top 94%", once: true },
              });
            });
            if (document.querySelector(".streams-art"))
              gsap.to(".streams-art", {
                y: -24,
                scrollTrigger: {
                  trigger: "#about",
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 1,
                },
              });
          });
          dispose = () => ctx.revert();
        },
      );
    };
    window.addEventListener("scroll", load, { once: true, passive: true });
    return () => {
      window.removeEventListener("scroll", load);
      cancelled = true;
      dispose();
    };
  }, [reduced, pathname]);
  return intro ? (
    <div className="intro" aria-label="Welcome to the Neto universe">
      <div className="intro-light" />
      <Brand />
      <span className="eyebrow">ONE VISION. INFINITE POSSIBILITIES.</span>
      <button onClick={() => setIntro(false)}>Skip intro ↗</button>
    </div>
  ) : null;
}
