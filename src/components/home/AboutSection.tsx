import Link from "next/link";

export function AboutSection() {
  return (
    <section className="section" id="about-association">
      <div className="container about-grid">
        <div className="about-copy">
          <span className="eyebrow">About Great Vision</span>
          <h2>Walking alongside students from classroom to graduation</h2>
          <p>
            Great Vision Charity Association (Persatuan Harapan Mulia) is a
            Malaysian non-profit dedicated to lifting underprivileged children
            and youth out of poverty through sustained education and care.
          </p>
          <p>
            From primary school essentials to college and university
            scholarships, we pair financial support with hands-on mentoring so
            every student has the confidence to finish what they started.
          </p>
          <Link className="btn btn-outline" href="/about-us">
            About GV
          </Link>
        </div>

        <div className="about-media">
          <div className="about-photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://picsum.photos/seed/gv-about-team/840/630"
              alt="Great Vision volunteers and students at a community event"
            />
          </div>
          <div className="since-badge">
            <strong>Since 2012</strong>
            <span>Serving communities in Malaysia</span>
          </div>
        </div>
      </div>
    </section>
  );
}
