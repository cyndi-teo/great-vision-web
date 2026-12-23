import { ACTIVITIES } from "@/data/home";

function ArrowUpRightIcon() {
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
      <path d="M7 7h10v10" />
      <path d="M7 17 17 7" />
    </svg>
  );
}

export function ActivitiesSection() {
  return (
    <section className="section activities-section" id="activities">
      <div className="container">
        <div className="activities-head">
          <div>
            <span className="activities-kicker">Activities</span>
            <h2>
              <strong>Student activities &amp;</strong>{" "}
              <em>school fund drives</em>
            </h2>
            <p>
              From You &amp; Me weekend workshops to Back-To-School
              distributions and community outings hosted for our students.
            </p>
          </div>
          <a className="activities-link" href="#upcoming-event">
            <span className="activities-link-icon">
              <ArrowUpRightIcon />
            </span>
            View upcoming activities
          </a>
        </div>

        <div className="activity-grid">
          {ACTIVITIES.map((act) => (
            <a
              className={`activity-card ${act.toneClass}`}
              href={act.href}
              aria-label={act.ariaLabel}
              key={act.label}
            >
              <div className="activity-top">
                <span className="activity-label">{act.label}</span>
                <span className="activity-arrow">
                  <ArrowUpRightIcon />
                </span>
              </div>
              <div className="activity-media">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={act.image} alt={act.imageAlt} loading="lazy" />
              </div>
              <div className="activity-tags">
                {act.tags.map((tag) => (
                  <span className="activity-tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
