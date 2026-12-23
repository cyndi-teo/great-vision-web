import { VISION_MISSION } from "@/data/about";

export function VisionMissionSection() {
  return (
    <section className="section section-sand" id="vision-mission">
      <div className="container">
        <div className="vm-tagline-card">
          <span className="vm-tagline-label">{VISION_MISSION.taglineLabel}</span>
          <blockquote className="vm-tagline-quote">
            &ldquo;{VISION_MISSION.tagline}&rdquo;
          </blockquote>
          <p className="vm-tagline-sub">{VISION_MISSION.taglineSub}</p>
        </div>

        <div className="vm-grid">
          {VISION_MISSION.items.map((item) => (
            <article className="vm-card" key={item.id}>
              <div className="vm-card-head">
                <span className="vm-pill">{item.label}</span>
                <h3>{item.title}</h3>
              </div>
              <p className="vm-desc">{item.description}</p>
              <ul className="vm-points">
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
