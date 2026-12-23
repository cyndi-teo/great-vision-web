import { ABOUT_OVERVIEW } from "@/data/about";

export function AboutOverviewSection() {
  return (
    <section className="section" id="about-overview">
      <div className="container">
        <div className="about-grid">
          <div className="about-copy">
            <span className="eyebrow">{ABOUT_OVERVIEW.eyebrow}</span>
            <h2>{ABOUT_OVERVIEW.title}</h2>
            {ABOUT_OVERVIEW.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}

            <div className="about-highlights">
              {ABOUT_OVERVIEW.highlights.map((item) => (
                <div className="about-highlight-item" key={item.label}>
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="about-media">
            <div className="about-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={ABOUT_OVERVIEW.image}
                alt={ABOUT_OVERVIEW.imageAlt}
              />
            </div>
            <div className="since-badge">
              <strong>{ABOUT_OVERVIEW.sinceYear}</strong>
              <span>{ABOUT_OVERVIEW.sinceCaption}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
