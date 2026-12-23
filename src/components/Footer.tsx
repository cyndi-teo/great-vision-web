"use client";

import { useState } from "react";
import Link from "next/link";

export function Footer() {
  const [logoError, setLogoError] = useState(false);

  return (
    <>
      {/* FOOTER CTA BAND */}
      <section className="footer-cta-band" aria-label="Get involved">
        <div className="container footer-cta-inner">
          <div className="footer-cta-copy">
            <h2>Be part of a student&apos;s brighter future</h2>
            <p>
              Your support helps underprivileged students across Malaysia stay in
              school, graduate, and thrive.
            </p>
          </div>

          <div className="footer-cta-actions">
            <Link className="btn btn-warm" href="/#donation">
              <svg aria-hidden="true">
                <use href="#icon-heart" />
              </svg>
              Donate Now
            </Link>
            <Link className="btn btn-outline-light" href="/#partner">
              Partner With Us
            </Link>
            <Link className="btn btn-outline-light" href="/#volunteer">
              Volunteer
            </Link>
          </div>
        </div>
      </section>

      {/* SITE FOOTER */}
      <footer className="site-footer" id="contact">
        <div className="container">
          <div className="footer-grid">
            {/* Brand */}
            <div className="footer-about">
              <Link className="footer-logo-box" href="/#home">
                {!logoError ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    className="footer-logo"
                    src="/logo-footer.png"
                    alt="Great Vision Charity Association, Persatuan Harapan Mulia"
                    onError={() => setLogoError(true)}
                  />
                ) : (
                  <strong
                    className="text-white"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    Great Vision
                  </strong>
                )}
              </Link>
              <p>
                A non-profit organisation dedicated to empowering underprivileged
                children and youth through education, care, and opportunity.
              </p>
              <div className="socials">
                <a className="social-btn" href="#" aria-label="Facebook">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fill="currentColor"
                      d="M14 8.2h2.2V5h-2.2C11.7 5 10 6.7 10 9.2V11H8v3.2h2V19h3.2v-4.8H16l.5-3.2h-3.3V9.2c0-.6.4-1 1-1z"
                    />
                  </svg>
                </a>
                <a className="social-btn" href="#" aria-label="Instagram">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fill="currentColor"
                      d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8A3.6 3.6 0 0 0 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6A3.6 3.6 0 0 0 16.4 4H7.6zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"
                    />
                  </svg>
                </a>
              </div>
            </div>

            {/* Programme Menu */}
            <div>
              <h3 className="footer-heading">Programme</h3>
              <ul className="footer-menu">
                <li><Link href="/#educare">Great Vision EduCARE</Link></li>
                <li><Link href="/#eduaid">Great Vision EduAID</Link></li>
                <li><Link href="/#scholarship">Great Vision Scholarship</Link></li>
                <li><Link href="/#back-to-school">Back-To-School</Link></li>
                <li><Link href="/#you-and-me">You &amp; Me Educational Program</Link></li>
                <li><Link href="/#rakan-shopping">Rakan Shopping</Link></li>
              </ul>
            </div>

            {/* Get Involved Menu */}
            <div>
              <h3 className="footer-heading">Get Involved</h3>
              <ul className="footer-menu">
                <li><Link href="/#upcoming-event">Upcoming Event</Link></li>
                <li><Link href="/#volunteer">Volunteer</Link></li>
                <li><Link href="/#partner">Partner/Sponsor</Link></li>
                <li><Link href="/#beneficiary">Beneficiary</Link></li>
                <li><Link href="/#fundraising">Fundraising</Link></li>
              </ul>
            </div>

            {/* Get In Touch / Contact */}
            <div>
              <h3 className="footer-heading">Get In Touch</h3>
              <ul className="footer-touch-list">
                <li className="footer-touch-item">
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
                  </svg>
                  <span>Kuala Lumpur, Malaysia</span>
                </li>
                <li className="footer-touch-item">
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
                  </svg>
                  <a href="mailto:info@greatvision.org.my">info@greatvision.org.my</a>
                </li>
                <li className="footer-touch-item">
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z" />
                  </svg>
                  <a href="tel:+60300000000">+60 3-xxxx xxxx</a>
                </li>
              </ul>
            </div>
          </div>

          {/* Legal */}
          <div className="footer-legal">
            <span>
              &copy; 2026 Great Vision Charity Association (Persatuan Harapan
              Mulia). All rights reserved.
            </span>
            <div className="legal-links">
              <Link href="/#privacy">Privacy Policy</Link>
              <Link href="/#fraud-alert">Fraud Alert</Link>
              <Link href="/#terms">Terms of Use</Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
