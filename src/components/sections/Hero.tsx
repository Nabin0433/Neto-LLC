"use client";
import { ArrowDown, ArrowUpRight, MoveRight } from "lucide-react";
import { Universe } from "@/components/universe/Universe";
import { ventures, type VentureId } from "@/data/ventures";
export function Hero() {
  function select(id: VentureId) {
    window.dispatchEvent(new CustomEvent("neto:select", { detail: id }));
    document.getElementById("ecosystem")?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }
  return (
    <section id="home" className="hero">
      <div className="hero-grain" aria-hidden="true" />
      <div className="container hero-copy">
        <p className="eyebrow hero-eyebrow">
          <span className="status-dot" /> AN ECOSYSTEM OF INNOVATION
        </p>
        <h1>
          Building What&apos;s <span>Next.</span>
        </h1>
        <p className="hero-description">
          Connecting technology, creativity and digital experiences
          <br className="desktop-break" /> to shape a more connected future.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#ecosystem">
            Explore Our Universe <ArrowUpRight size={17} />
          </a>
          <a className="button button-text" href="#about">
            Discover Our Story <MoveRight size={17} />
          </a>
        </div>
      </div>
      <div className="hero-universe">
        <Universe onSelect={select} />
        <div className="universe-caption caption-left">
          <span className="cross">+</span>
          <span>
            A SHARED VISION
            <br />
            <span className="muted">THREE CONNECTED WORLDS</span>
          </span>
        </div>
        <div className="universe-caption caption-right">
          <span className="coordinate-dot" /> LIMITLESS BY DESIGN
        </div>
      </div>
      <div className="container hero-bottom">
        <a href="#about" className="scroll-cue">
          <span className="scroll-circle">
            <ArrowDown size={15} />
          </span>{" "}
          SCROLL TO DISCOVER
        </a>
        <div className="hero-worlds">
          {ventures.map((v) => (
            <button key={v.id} onClick={() => select(v.id)}>
              <span style={{ background: v.color }} />
              {v.name}
              <ArrowUpRight size={12} />
            </button>
          ))}
        </div>
        <span className="hero-edition">THE UNIVERSE / 001</span>
      </div>
    </section>
  );
}
