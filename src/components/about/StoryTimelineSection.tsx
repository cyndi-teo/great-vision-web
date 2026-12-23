"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { STORY_TIMELINE, type StoryIcon } from "@/data/about";

const ITEM_WIDTH = 168;
const TRACK_PADDING_START = 44;
const TRACK_PADDING_END = 212;

const ICON_PATHS: Record<StoryIcon, string[]> = {
  rocket: [
    "M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5",
    "M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09",
    "M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z",
    "M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05",
  ],
  landmark: [
    "M10 18v-7",
    "M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z",
    "M14 18v-7",
    "M18 18v-7",
    "M3 22h18",
    "M6 18v-7",
  ],
  heart: [
    "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",
  ],
  graduation: [
    "M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",
    "M22 10v6",
    "M6 12.5V16a6 3 0 0 0 12 0v-3.5",
  ],
  users: [
    "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",
    "M9 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",
    "M22 21v-2a4 4 0 0 0-3-3.87",
    "M16 3.13a4 4 0 0 1 0 7.75",
  ],
  door: [
    "M10 21H2",
    "M10 3H7a2 2 0 0 0-2 2v16",
    "M14 12h.01",
    "M19 21V5a2 2 0 0 0-1.675-1.974l-6.163-1.013A1 1 0 0 0 10 3v18a1 1 0 0 0 1.124.992z",
    "M22 21h-3",
  ],
  laptop: [
    "M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16",
  ],
  award: [
    "M12 2a6 6 0 1 0 0 12 6 6 0 0 0 0-12z",
    "M15.477 12.89 17 22l-5-3-5 3 1.523-9.11",
  ],
  globe: [
    "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z",
    "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",
    "M2 12h20",
  ],
  sparkles: [
    "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
  ],
};

function MilestoneIcon({ name }: { name: StoryIcon }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICON_PATHS[name].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

function ArrowIcon({ direction }: { direction: "prev" | "next" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={direction === "prev" ? "m15 18-6-6 6-6" : "m9 18 6-6-6-6"} />
    </svg>
  );
}

export function StoryTimelineSection() {
  const { milestones } = STORY_TIMELINE;
  const total = milestones.length;
  const trackWidth = TRACK_PADDING_START + total * ITEM_WIDTH + TRACK_PADDING_END;

  const runwayRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const mobileRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const updateMobileState = useCallback(() => {
    const el = mobileRef.current;
    const first = el?.firstElementChild as HTMLElement | null;
    if (!el || !first) return;
    const step = first.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "0");
    setActiveIndex(Math.min(total - 1, Math.max(0, Math.round(el.scrollLeft / step))));
  }, [total]);

  useEffect(() => {
    let rafId = 0;
    let maxTranslate = 0;

    const syncScroll = () => {
      rafId = 0;
      const runway = runwayRef.current;
      const track = trackRef.current;
      if (!runway || !track) return;

      const rect = runway.getBoundingClientRect();
      const scrollable = runway.offsetHeight - window.innerHeight;
      const progress =
        scrollable > 0 ? Math.min(1, Math.max(0, -rect.top / scrollable)) : 0;

      track.style.transform = `translate3d(${-progress * maxTranslate}px, 0, 0)`;
    };

    const measure = () => {
      const runway = runwayRef.current;
      const viewport = viewportRef.current;
      if (!runway || !viewport) return;

      const viewportWidth = viewport.clientWidth;
      const style = getComputedStyle(viewport);
      const padLeft = parseFloat(style.paddingLeft) || 0;
      const padRight = parseFloat(style.paddingRight) || 0;
      const innerWidth = Math.max(0, viewportWidth - padLeft - padRight);

      maxTranslate = Math.max(0, trackWidth - innerWidth);
      runway.style.height = `${window.innerHeight + maxTranslate}px`;
      syncScroll();
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(syncScroll);
      }
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
    };
  }, [trackWidth]);

  const scrollMobileTo = (index: number) => {
    const el = mobileRef.current;
    const card = el?.children[index] as HTMLElement | undefined;
    if (!el || !card) return;
    el.scrollTo({ left: card.offsetLeft - el.offsetLeft - 24, behavior: "smooth" });
  };

  const active = milestones[activeIndex];

  return (
    <section className="story-section" id="story-line">
      <div className="container story-head">
        <span className="story-kicker">{STORY_TIMELINE.kicker}</span>
        <h2>
          <strong>{STORY_TIMELINE.titleStrong}</strong>
          <br />
          <em>{STORY_TIMELINE.titleEm}</em>
        </h2>
        <p>{STORY_TIMELINE.subtitle}</p>
      </div>

      {/* Mobile: swipeable cards */}
      <div className="story-mobile">
        <div
          ref={mobileRef}
          className="story-mobile-track"
          tabIndex={0}
          role="region"
          aria-label="Our story timeline, swipe or use the arrows for more milestones"
          onScroll={updateMobileState}
        >
          {milestones.map((m, i) => (
            <article
              key={`${m.year}-${m.title}`}
              className="story-mobile-card"
              aria-label={`${i + 1} of ${total}: ${m.year}, ${m.title}`}
            >
              <div className="story-mobile-card-top">
                <span className="story-mobile-icon">
                  <MilestoneIcon name={m.icon} />
                </span>
                <p className="story-mobile-year">{m.year}</p>
              </div>
              <h3>{m.title}</h3>
              <p>{m.description}</p>
            </article>
          ))}
        </div>

        <div className="story-mobile-controls">
          <p className="story-counter" aria-hidden="true">
            {activeIndex + 1} / {total}
          </p>
          <p className="sr-only" aria-live="polite">
            {activeIndex + 1} of {total}, {active.year}, {active.title}
          </p>
          <div className="story-nav">
            <button
              type="button"
              className="story-nav-btn"
              aria-label="Previous milestone"
              disabled={activeIndex === 0}
              onClick={() => scrollMobileTo(activeIndex - 1)}
            >
              <ArrowIcon direction="prev" />
            </button>
            <button
              type="button"
              className="story-nav-btn"
              aria-label="Next milestone"
              disabled={activeIndex === total - 1}
              onClick={() => scrollMobileTo(activeIndex + 1)}
            >
              <ArrowIcon direction="next" />
            </button>
          </div>
        </div>
      </div>

      {/* Desktop: scroll-driven horizontal alternating timeline */}
      <div className="story-desktop">
        <div ref={runwayRef} className="story-scroll-runway">
          <div className="story-sticky">
            <div
              ref={viewportRef}
              className="story-viewport"
              role="region"
              aria-label="Our story timeline"
            >
              <div
                ref={trackRef}
                className="story-track"
                style={{ width: trackWidth }}
              >
                <div className="story-line" aria-hidden="true" />
                <ol className="story-list" style={{ paddingLeft: TRACK_PADDING_START }}>
                  {milestones.map((m, i) => (
                    <li
                      key={`${m.year}-${m.title}`}
                      className={`story-node ${i % 2 === 0 ? "is-up" : "is-down"}`}
                      style={{ width: ITEM_WIDTH }}
                    >
                      <span className="story-dot" aria-hidden="true" />
                      <span className="story-connector" aria-hidden="true" />
                      <span className="story-icon" aria-hidden="true">
                        <MilestoneIcon name={m.icon} />
                      </span>
                      <div className="story-text">
                        <p className="story-year">{m.year}</p>
                        <h3>{m.title}</h3>
                        <p className="story-desc">{m.description}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
