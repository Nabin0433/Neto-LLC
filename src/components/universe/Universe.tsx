"use client";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import type { VentureId } from "@/data/ventures";
const Scene = dynamic(() => import("./UniverseScene"), { ssr: false });
export function Universe({
  ecosystem = false,
  selected,
  onSelect,
}: {
  ecosystem?: boolean;
  selected?: VentureId;
  onSelect?: (id: VentureId) => void;
}) {
  const root = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [ready, setReady] = useState(false);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (
      window.matchMedia("(max-width: 700px)").matches ||
      reduced ||
      new URLSearchParams(window.location.search).get("visual") === "static"
    )
      return;
    let timer: ReturnType<typeof setTimeout>;
    const observer = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          timer = setTimeout(
            () => {
              try {
                const canvas = document.createElement("canvas");
                const context = canvas.getContext("webgl2");
                if (context) {
                  context.getExtension("WEBGL_lose_context")?.loseContext();
                  setEnabled(true);
                }
              } catch {}
            },
            ecosystem ? 50 : 900,
          );
          observer.disconnect();
        }
      },
      { rootMargin: "200px" },
    );
    if (root.current) observer.observe(root.current);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [reduced, ecosystem]);
  return (
    <div
      ref={root}
      className={`universe-art ${ecosystem ? "ecosystem-art" : ""} ${ready ? "scene-ready" : ""}`}
    >
      <Image
        className="universe-fallback"
        src="/images/universe/universe.svg"
        alt="A luminous central world connected to blue technology, violet creativity and emerald connectivity planets by three elliptical orbits"
        width={1200}
        height={600}
        priority={!ecosystem}
        fetchPriority={!ecosystem ? "high" : "auto"}
      />
      {enabled && (
        <Scene
          selected={selected}
          onSelect={onSelect}
          ecosystem={ecosystem}
          reduced={!!reduced}
          onReady={() => setReady(true)}
          onFailure={() => {
            setReady(false);
            setEnabled(false);
          }}
        />
      )}
    </div>
  );
}
