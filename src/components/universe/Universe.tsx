"use client";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import type { VentureId } from "@/data/ventures";
import overview from "../../../public/images/universe/universe-cinematic.webp";
import technology from "../../../public/images/universe/technology-cinematic.webp";
import digital from "../../../public/images/universe/digital-cinematic.webp";
import platform from "../../../public/images/universe/platform-cinematic.webp";
const posters = { technology, digital, platform };
const Scene = dynamic(() => import("./UniverseScene"), { ssr: false });
export function Universe({
  ecosystem = false,
  selected,
  onSelect,
  progress = 1,
}: {
  ecosystem?: boolean;
  progress?: number;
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
  const poster = ecosystem && selected ? posters[selected] : overview;
  return (
    <div
      ref={root}
      className={`universe-art ${ecosystem ? "ecosystem-art" : ""} ${ready ? "scene-ready" : ""}`}
    >
      <Image
        className="universe-fallback"
        src={poster}
        alt={
          ecosystem && selected
            ? `A detailed, naturally lit ${selected} world`
            : "A rocky central world and three distinct planets connected by fine orbital paths"
        }
        sizes={
          ecosystem
            ? "(max-width: 600px) 100vw, 50vw"
            : "(max-width: 800px) 100vw, 80vw"
        }
        loading={ecosystem ? "lazy" : "eager"}
        fetchPriority={!ecosystem ? "high" : "auto"}
      />
      {enabled && (
        <Scene
          selected={selected}
          onSelect={onSelect}
          ecosystem={ecosystem}
          progress={progress}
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
