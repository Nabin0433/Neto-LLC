"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { Universe } from "@/components/universe/Universe";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ventures, type VentureId } from "@/data/ventures";
export function Ecosystem() {
  const [index, setIndex] = useState(0);
  const scene = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const top = scene.current?.getBoundingClientRect().top ?? 0;
        setProgress(
          Math.max(
            0,
            Math.min(
              1,
              (window.innerHeight * 0.85 - top) / (window.innerHeight * 0.5),
            ),
          ),
        );
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  const v = ventures[index];
  const reduced = useReducedMotion();
  useEffect(() => {
    const select = (e: Event) => {
      const id = (e as CustomEvent<VentureId>).detail;
      const i = ventures.findIndex((v) => v.id === id);
      if (i >= 0) setIndex(i);
    };
    window.addEventListener("neto:select", select);
    return () => window.removeEventListener("neto:select", select);
  }, []);
  const select = (id: VentureId) =>
    setIndex(ventures.findIndex((v) => v.id === id));
  return (
    <section className="section ecosystem-section" id="ecosystem">
      <div className="container">
        <div className="section-top">
          <SectionHeading label="OUR UNIVERSE">
            Three worlds.
            <br />
            <span className="muted-heading">Find your connection.</span>
          </SectionHeading>
          <p className="section-aside">
            A closer look at our businesses.
            <br />
            Choose a world to explore.
            <br />
            <span className="eyebrow small"></span>
          </p>
        </div>
        <div
          className="venture-tabs"
          role="tablist"
          aria-label="Select a venture"
        >
          {ventures.map((venture, i) => (
            <button
              key={venture.id}
              role="tab"
              aria-selected={index === i}
              aria-controls={`venture-panel-${venture.id}`}
              id={`venture-tab-${venture.id}`}
              tabIndex={index === i ? 0 : -1}
              onClick={() => setIndex(i)}
              onKeyDown={(e) => {
                if (
                  ["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key)
                ) {
                  e.preventDefault();
                  const next =
                    e.key === "Home"
                      ? 0
                      : e.key === "End"
                        ? 2
                        : (index + (e.key === "ArrowRight" ? 1 : 2)) % 3;
                  setIndex(next);
                  document
                    .getElementById(`venture-tab-${ventures[next].id}`)
                    ?.focus();
                }
              }}
            >
              <span
                className="planet-dot"
                style={{
                  background: venture.color,
                }}
              />
              <span>{venture.name}</span>
              <span className="tab-number">{venture.number}</span>
            </button>
          ))}
        </div>
        <div
          className="ecosystem-body"
          style={{ "--venture-color": v.color } as React.CSSProperties}
        >
          <div
            className="ecosystem-scene"
            ref={scene}
            onTouchStart={(e) => {
              e.currentTarget.dataset.touch = String(e.touches[0].clientX);
            }}
            onTouchEnd={(e) => {
              const distance =
                Number(e.currentTarget.dataset.touch) -
                e.changedTouches[0].clientX;
              if (Math.abs(distance) > 70)
                setIndex((index + (distance > 0 ? 1 : 2)) % 3);
            }}
          >
            <Universe
              ecosystem
              selected={v.id}
              onSelect={select}
              progress={progress}
            />
            <div className="scene-bottom">
              <span className="eyebrow">{v.material}</span>
              <div>
                <button
                  aria-label="Previous venture"
                  onClick={() => setIndex((index + 2) % 3)}
                >
                  <ChevronLeft size={16} />
                </button>
                <span>0{index + 1} / 03</span>
                <button
                  aria-label="Next venture"
                  onClick={() => setIndex((index + 1) % 3)}
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <m.div
              key={v.id}
              role="tabpanel"
              id={`venture-panel-${v.id}`}
              aria-labelledby={`venture-tab-${v.id}`}
              className="venture-detail"
              initial={{ opacity: 0, y: reduced ? 0 : 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{
                duration: reduced ? 0 : 0.45,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <p className="eyebrow venture-category">
                {v.number} / {v.category}
              </p>
              <h3>{v.title}</h3>
              <p>{v.description}</p>
              <ul className="capability-list">
                {v.capabilities.map((c) => (
                  <li key={c}>
                    <Plus size={12} />
                    {c}
                  </li>
                ))}
              </ul>
              <a
                href={v.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-link"
              >
                {v.cta}
                <ArrowUpRight size={16} />
              </a>
            </m.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
