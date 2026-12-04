"use client";
import Image from "next/image";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  GraduationCap,
  Plane,
  Users,
  UserRound,
} from "lucide-react";
import { productFeatures, productLinks } from "@/data/products";
import { SectionHeading } from "@/components/ui/SectionHeading";
const icons = [GraduationCap, Plane, Users, UserRound];
export function AppShowcase() {
  const reduced = useReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [nearby, setNearby] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting)
            setActive(Number((e.target as HTMLElement).dataset.feature));
        });
      },
      { rootMargin: "-25% 0px -35% 0px", threshold: 0.15 },
    );
    root.current
      ?.querySelectorAll("[data-feature]")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNearby(true);
          observer.disconnect();
        }
      },
      { rootMargin: "350px" },
    );
    if (root.current) observer.observe(root.current);
    return () => observer.disconnect();
  }, []);
  return (
    <section className="section product-section" id="products">
      <div className="container">
        <div className="section-top">
          <SectionHeading label="03 / OUR DIGITAL PRODUCT">
            One App.
            <br />
            <span className="muted-heading">A World of Opportunities.</span>
          </SectionHeading>
          <a
            className="inline-link"
            href={productLinks.website}
            target="_blank"
            rel="noopener noreferrer"
          >
            Meet Neto Group <ArrowUpRight size={16} />
          </a>
        </div>
        <div className="product-journey" ref={root}>
          <div
            className="phone-sticky"
            style={
              {
                "--product-accent": productFeatures[active].color,
              } as React.CSSProperties
            }
          >
            <div className="phone-orbit" aria-hidden="true" />
            <div
              className="product-stage"
              data-active-product={productFeatures[active].id}
            >
              <AnimatePresence mode="wait" initial={false}>
                <m.div
                  key={active}
                  initial={{ opacity: 0, y: reduced ? 0 : 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduced ? 0 : 0.35 }}
                >
                  {nearby && (
                    <Image
                      src={productFeatures[active].image}
                      alt={productFeatures[active].alt}
                      width={1024}
                      height={896}
                      sizes="(max-width: 800px) 45vw, 560px"
                    />
                  )}
                </m.div>
              </AnimatePresence>
            </div>
            <div className="phone-home mobile-phone">
              {nearby && (
                <Image
                  src="/images/products/app-home.webp"
                  alt="Official Neto Group mobile app home screen showing education, travel and test preparation services"
                  width={516}
                  height={1024}
                  sizes="(max-width: 700px) 230px, 280px"
                />
              )}
            </div>
            <div className="product-phone-caption">
              <span className="status-dot" />
              <span>YOUR NEXT STEP. ONE CONNECTION.</span>
            </div>
          </div>
          <div className="product-features">
            {productFeatures.map((f, i) => {
              const Icon = icons[i];
              return (
                <article
                  key={f.id}
                  className={`product-feature ${active === i ? "is-active" : ""}`}
                  data-feature={i}
                  style={{ "--product-accent": f.color } as React.CSSProperties}
                >
                  <div className="feature-number">
                    <span>0{i + 1} / 04</span>
                    <Icon size={19} />
                  </div>
                  <p className="eyebrow">{f.label}</p>
                  <h3>{f.title}</h3>
                  <p>{f.description}</p>
                  <div className="product-proof">
                    {nearby && (
                      <Image
                        src={f.image}
                        alt={f.alt}
                        width={1024}
                        height={f.id === "travel" ? 655 : 896}
                        sizes="(max-width: 700px) 90vw, 460px"
                      />
                    )}
                  </div>
                  <a
                    className="inline-link"
                    href={`${productLinks.website}${f.id === "study" ? "services/study-abroad/" : f.id === "travel" ? "services/travel-tour/" : f.id === "rewards" ? "earnings-rewards/" : "about-us/"}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Explore{" "}
                    {f.id === "profile"
                      ? "the platform"
                      : f.id === "rewards"
                        ? "referrals & rewards"
                        : f.id === "travel"
                          ? "travel services"
                          : "study abroad"}{" "}
                    <ArrowUpRight size={15} />
                  </a>
                </article>
              );
            })}
          </div>
        </div>
        <div className="product-footnote">
          <p>A connected platform. A world within reach.</p>
          <a
            className="button button-outline"
            href={productLinks.website}
            target="_blank"
            rel="noopener noreferrer"
          >
            Explore the Neto Group App <ArrowUpRight size={16} />
          </a>
          {productLinks.googlePlay && (
            <a
              className="inline-link"
              href={productLinks.googlePlay}
              target="_blank"
              rel="noopener noreferrer"
            >
              Get it on Google Play <ArrowUpRight size={16} />
            </a>
          )}
          {productLinks.appStore && (
            <a href={productLinks.appStore}>Download on the App Store</a>
          )}
        </div>
      </div>
    </section>
  );
}
