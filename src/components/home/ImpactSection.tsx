"use client";

import { useEffect, useRef, useState } from "react";
import { IMPACT_STATS, type ImpactStat } from "@/data/home";

function formatStat(stat: ImpactStat, val: number): string {
  const decimals = stat.decimals ?? 0;
  const formatted =
    decimals > 0
      ? val.toFixed(decimals)
      : Math.round(val).toLocaleString();
  return `${stat.prefix ?? ""}${formatted}${stat.suffix ?? ""}`;
}

function ImpactNumber({ stat }: { stat: ImpactStat }) {
  const [display, setDisplay] = useState("0");
  const elRef = useRef<HTMLDivElement | null>(null);
  const animatedRef = useRef(false);

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const runAnimation = () => {
      if (animatedRef.current) return;
      animatedRef.current = true;

      if (prefersReduced) {
        setDisplay(formatStat(stat, stat.target));
        return;
      }

      const duration = 1200;
      const start = performance.now();

      const step = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplay(formatStat(stat, stat.target * eased));
        if (progress < 1) {
          requestAnimationFrame(step);
        }
      };

      requestAnimationFrame(step);
    };

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              runAnimation();
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.4 }
      );
      observer.observe(el);
      return () => observer.disconnect();
    } else {
      runAnimation();
    }
  }, [stat]);

  return (
    <div className="impact-number" ref={elRef}>
      {display}
    </div>
  );
}

export function ImpactSection() {
  return (
    <section className="section section-sand" id="impact">
      <div className="container">
        <div className="impact-header">
          <span className="eyebrow">Our Impact</span>
          <h2>Small acts of care, measurable change</h2>
          <p>
            Dummy figures illustrating how community donors and volunteers help
            students stay in school and thrive.
          </p>
        </div>

        <div className="impact-grid">
          {IMPACT_STATS.map((stat) => (
            <div className="impact-card" key={stat.label}>
              <ImpactNumber stat={stat} />
              <div className="impact-label">{stat.label}</div>
              <p className="impact-sub">{stat.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
