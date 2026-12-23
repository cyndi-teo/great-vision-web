import { TESTIMONIALS } from "@/data/home";

export function SuccessStoriesSection() {
  return (
    <section className="section" id="success-stories">
      <div className="container">
        <div className="stories-head">
          <div>
            <span className="eyebrow">Success Stories</span>
            <h2>In our students&apos; own words</h2>
            <p>
              Hear from graduates and scholars whose studies were made possible
              through Great Vision programmes.
            </p>
          </div>
          <a className="stories-link" href="#story">
            Read more stories &rarr;
          </a>
        </div>

        <div className="testimonial-grid">
          {TESTIMONIALS.map((item) => (
            <article className="testimonial-card" key={item.name}>
              <div>
                <span className="quote-mark" aria-hidden="true">
                  &ldquo;
                </span>
                <p className="testimonial-quote">{item.quote}</p>
              </div>
              <div className="testimonial-author">
                <div className="testimonial-avatar">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.avatar} alt={item.name} />
                </div>
                <div>
                  <strong>{item.name}</strong>
                  <span>{item.role}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
