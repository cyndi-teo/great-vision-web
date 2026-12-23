const TAGLINE =
  "Empowering Lives. Transforming Futures. From Receiving to Giving.";

function MarqueeTrack({ hidden }: { hidden?: boolean }) {
  return (
    <div className="marquee-track" aria-hidden={hidden || undefined}>
      {[0, 1, 2].map((i) => (
        <span className="partner-pill" key={i}>
          <svg viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="8" fill="currentColor" opacity=".25" />
            <circle cx="12" cy="12" r="4" fill="currentColor" />
          </svg>
          {TAGLINE}
        </span>
      ))}
    </div>
  );
}

export function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-blob hero-blob-blue" aria-hidden="true" />
      <div className="hero-blob hero-blob-warm" aria-hidden="true" />

      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="eyebrow fade-up">Persatuan Harapan Mulia</span>
          <h1 className="hero-title fade-up delay-1">
            Every student deserves a{" "}
            <span className="hero-highlight">
              brighter
              <svg
                className="hero-underline"
                viewBox="0 0 220 14"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3 10.5C58 3.5 154 2 217 9.5"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>{" "}
            future
          </h1>
          <p className="hero-lead fade-up delay-2">
            We empower underprivileged school, college, and university students
            across Malaysia through scholarships, monthly study care, and
            community mentoring.
          </p>
          <div className="hero-actions fade-up delay-3">
            <a className="btn btn-warm" href="#donation">
              <svg aria-hidden="true">
                <use href="#icon-heart" />
              </svg>
              Donate Now
            </a>
            <a className="btn btn-outline" href="#programmes">
              Explore Programmes
            </a>
          </div>
        </div>

        <div
          className="hero-collage fade-up delay-2"
          aria-label="Students supported by Great Vision"
        >
          <figure className="collage-card collage-top" style={{ margin: 0 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://picsum.photos/seed/gv-campus-1/480/360"
              alt="University students studying together"
            />
          </figure>
          <figure className="collage-card collage-main" style={{ margin: 0 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://picsum.photos/seed/gv-student-main/720/640"
              alt="Smiling college student holding books"
            />
          </figure>
          <figure className="collage-card collage-left" style={{ margin: 0 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://picsum.photos/seed/gv-mentor-2/520/420"
              alt="Volunteer mentoring a young student"
            />
          </figure>
          <div className="collage-tag">
            <span className="collage-dot" aria-hidden="true" />
            <div>
              <strong>2026 Scholarship Intake</strong>
              <span>Supporting school to university</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tagline Marquee */}
      <div className="partner-strip" aria-label="Great Vision tagline">
        <div className="marquee">
          <MarqueeTrack />
          <MarqueeTrack hidden />
        </div>
      </div>
    </section>
  );
}
