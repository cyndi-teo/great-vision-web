"use client";

import { useState } from "react";
import { PROGRAMMES } from "@/data/home";

export function ProgrammesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [stageIndex, setStageIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);

  const handleSelect = (idx: number) => {
    if (idx === activeIndex) return;
    setActiveIndex(idx);
    setIsFading(true);
    setTimeout(() => {
      setStageIndex(idx);
      setIsFading(false);
    }, 160);
  };

  const stageItem = PROGRAMMES[stageIndex];

  return (
    <section className="section" id="programmes">
      <div className="container">
        <div className="programmes-head">
          <span className="eyebrow">Our Programmes</span>
          <h2>Programmes for Every Student</h2>
          <p>
            Select a programme to see how we support students at every stage of
            their learning journey.
          </p>
        </div>

        <div className="accordion-layout">
          <div
            className="accordion-list"
            id="programmeAccordion"
            role="region"
            aria-label="Great Vision Programmes"
          >
            {PROGRAMMES.map((p, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  className={`acc-item${isActive ? " is-active" : ""}`}
                  key={p.id}
                >
                  <button
                    className="acc-trigger"
                    type="button"
                    aria-expanded={isActive}
                    aria-controls={`acc-panel-${p.id}`}
                    id={`acc-btn-${p.id}`}
                    onClick={() => handleSelect(idx)}
                  >
                    <span>{p.title}</span>
                    <svg className="acc-caret" aria-hidden="true">
                      <use href="#icon-chevron" />
                    </svg>
                  </button>
                  <div
                    className="acc-panel"
                    id={`acc-panel-${p.id}`}
                    role="region"
                    aria-labelledby={`acc-btn-${p.id}`}
                  >
                    <div className="acc-panel-inner">
                      <div className="acc-body">
                        <div className="acc-mobile-media">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={p.image} alt={p.title} />
                        </div>
                        <p>{p.body}</p>
                        <a className="acc-link" href={p.href}>
                          {p.cta} <span className="arrow">&rarr;</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="accordion-stage" aria-live="polite">
            <div className="stage-frame">
              <div
                className={`stage-card${isFading ? " is-fading" : ""}`}
                id="stageCard"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  id="stageImg"
                  src={stageItem.image}
                  alt={stageItem.title}
                />
                <div className="stage-overlay">
                  <span className="stage-tag" id="stageTag">
                    {stageItem.tag}
                  </span>
                  <div className="stage-caption" id="stageCaption">
                    {stageItem.title}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
