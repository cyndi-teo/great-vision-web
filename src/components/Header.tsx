"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

type DropdownKey = "about" | "programme" | "involved" | "public" | null;

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const [flyoutOpen, setFlyoutOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSections, setMobileSections] = useState<Record<string, boolean>>({});
  const [logoError, setLogoError] = useState(false);

  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const navRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
        setFlyoutOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setFlyoutOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("click", onDocClick);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("click", onDocClick);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleMouseEnter = (key: DropdownKey) => {
    if (typeof window !== "undefined" && window.innerWidth <= 1024) return;
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setOpenDropdown(key);
    if (key !== "programme") setFlyoutOpen(false);
  };

  const handleMouseLeave = () => {
    if (typeof window !== "undefined" && window.innerWidth <= 1024) return;
    closeTimerRef.current = setTimeout(() => {
      setOpenDropdown(null);
      setFlyoutOpen(false);
    }, 120);
  };

  const toggleDropdown = (key: DropdownKey) => {
    setOpenDropdown((prev) => (prev === key ? null : key));
    setFlyoutOpen(false);
  };

  const toggleMobileSection = (key: string) => {
    setMobileSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const closeAll = () => {
    setOpenDropdown(null);
    setFlyoutOpen(false);
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className={`site-header${isScrolled ? " is-scrolled" : ""}`}
        id="siteHeader"
      >
        <nav className="container nav-bar" aria-label="Primary" ref={navRef}>
          <Link className="brand" href="/#home" onClick={closeAll}>
            {!logoError ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                className="brand-logo"
                src="/logo-footer.png"
                alt="Great Vision Charity Association, Persatuan Harapan Mulia"
                onError={() => setLogoError(true)}
              />
            ) : (
              <span
                className="brand-fallback"
                style={{ display: "inline-flex" }}
              >
                Great Vision <span>Charity</span>
              </span>
            )}
          </Link>

          <ul className="nav-menu" id="desktopMenu">
            {/* About */}
            <li
              className={`nav-item${openDropdown === "about" ? " is-open" : ""}`}
              data-dropdown
              onMouseEnter={() => handleMouseEnter("about")}
              onMouseLeave={handleMouseLeave}
            >
              <button
                className="nav-trigger"
                type="button"
                aria-expanded={openDropdown === "about"}
                aria-controls="about-menu"
                onClick={() => toggleDropdown("about")}
              >
                About
                <svg className="nav-caret" aria-hidden="true">
                  <use href="#icon-chevron" />
                </svg>
              </button>
              <ul className="mega-menu" id="about-menu">
                <li>
                  <Link className="mega-link" href="/about-us" onClick={closeAll}>
                    About Association
                  </Link>
                </li>
                <li>
                  <Link className="mega-link" href="/#board" onClick={closeAll}>
                    Board of Committee
                  </Link>
                </li>
                <li>
                  <Link className="mega-link" href="/about-us#story-line" onClick={closeAll}>
                    Story
                  </Link>
                </li>
                <li>
                  <Link className="mega-link" href="/#career" onClick={closeAll}>
                    Career
                  </Link>
                </li>
                <li>
                  <Link className="mega-link" href="/#faq" onClick={closeAll}>
                    FAQ
                  </Link>
                </li>
              </ul>
            </li>

            {/* Programme */}
            <li
              className={`nav-item${openDropdown === "programme" ? " is-open" : ""}`}
              data-dropdown
              onMouseEnter={() => handleMouseEnter("programme")}
              onMouseLeave={handleMouseLeave}
            >
              <button
                className="nav-trigger"
                type="button"
                aria-expanded={openDropdown === "programme"}
                aria-controls="programme-menu"
                onClick={() => toggleDropdown("programme")}
              >
                Programme
                <svg className="nav-caret" aria-hidden="true">
                  <use href="#icon-chevron" />
                </svg>
              </button>
              <ul className="mega-menu" id="programme-menu">
                <li>
                  <Link className="mega-link" href="/#educare" onClick={closeAll}>
                    Great Vision EduCARE
                  </Link>
                </li>
                <li>
                  <Link className="mega-link" href="/#eduaid" onClick={closeAll}>
                    Great Vision EduAID
                  </Link>
                </li>
                <li>
                  <Link className="mega-link" href="/#scholarship" onClick={closeAll}>
                    Great Vision Scholarship
                  </Link>
                </li>
                <li>
                  <Link className="mega-link" href="/#back-to-school" onClick={closeAll}>
                    Back-To-School
                  </Link>
                </li>
                <li>
                  <Link className="mega-link" href="/#you-and-me" onClick={closeAll}>
                    You &amp; Me Educational Program
                  </Link>
                </li>
                <li className={`has-flyout${flyoutOpen ? " is-open" : ""}`}>
                  <button
                    className="mega-link flyout-trigger"
                    type="button"
                    aria-expanded={flyoutOpen}
                    aria-controls="special-menu"
                    onClick={(e) => {
                      e.stopPropagation();
                      setFlyoutOpen((prev) => !prev);
                    }}
                  >
                    Special Project
                    <svg className="flyout-caret" aria-hidden="true">
                      <use href="#icon-chevron" />
                    </svg>
                  </button>
                  <ul className="mega-menu flyout" id="special-menu">
                    <li>
                      <Link className="mega-link" href="/#rakan-shopping" onClick={closeAll}>
                        Rakan Shopping
                      </Link>
                    </li>
                  </ul>
                </li>
              </ul>
            </li>

            {/* Get Involved */}
            <li
              className={`nav-item${openDropdown === "involved" ? " is-open" : ""}`}
              data-dropdown
              onMouseEnter={() => handleMouseEnter("involved")}
              onMouseLeave={handleMouseLeave}
            >
              <button
                className="nav-trigger"
                type="button"
                aria-expanded={openDropdown === "involved"}
                aria-controls="involved-menu"
                onClick={() => toggleDropdown("involved")}
              >
                Get Involved
                <svg className="nav-caret" aria-hidden="true">
                  <use href="#icon-chevron" />
                </svg>
              </button>
              <ul className="mega-menu" id="involved-menu">
                <li>
                  <Link className="mega-link" href="/#upcoming-event" onClick={closeAll}>
                    Upcoming Event
                  </Link>
                </li>
                <li>
                  <Link className="mega-link" href="/#volunteer" onClick={closeAll}>
                    Volunteer
                  </Link>
                </li>
                <li>
                  <Link className="mega-link" href="/#partner" onClick={closeAll}>
                    Partner/Sponsor
                  </Link>
                </li>
                <li>
                  <Link className="mega-link" href="/#beneficiary" onClick={closeAll}>
                    Beneficiary
                  </Link>
                </li>
                <li>
                  <Link className="mega-link" href="/#fundraising" onClick={closeAll}>
                    Fundraising
                  </Link>
                </li>
              </ul>
            </li>

            {/* Public */}
            <li
              className={`nav-item${openDropdown === "public" ? " is-open" : ""}`}
              data-dropdown
              onMouseEnter={() => handleMouseEnter("public")}
              onMouseLeave={handleMouseLeave}
            >
              <button
                className="nav-trigger"
                type="button"
                aria-expanded={openDropdown === "public"}
                aria-controls="public-menu"
                onClick={() => toggleDropdown("public")}
              >
                Public
                <svg className="nav-caret" aria-hidden="true">
                  <use href="#icon-chevron" />
                </svg>
              </button>
              <ul className="mega-menu" id="public-menu">
                <li>
                  <Link className="mega-link" href="/#annual-review" onClick={closeAll}>
                    Our Impact / Annual Review
                  </Link>
                </li>
                <li>
                  <Link className="mega-link" href="/#thanksgiving-award" onClick={closeAll}>
                    Thanks Giving Award
                  </Link>
                </li>
                <li>
                  <Link className="mega-link" href="/#media-news" onClick={closeAll}>
                    Media &amp; News
                  </Link>
                </li>
              </ul>
            </li>

            {/* Contact Us */}
            <li className="nav-item">
              <Link className="nav-trigger" href="/#contact" onClick={closeAll}>
                Contact Us
              </Link>
            </li>
          </ul>

          <div className="nav-actions">
            <Link className="btn btn-warm btn-donate-nav" href="/#donation" onClick={closeAll}>
              <svg aria-hidden="true">
                <use href="#icon-heart" />
              </svg>
              Donation
            </Link>
          </div>

          <button
            className="menu-toggle"
            id="menuToggle"
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobileDrawer"
            aria-label="Toggle menu"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            <svg className="icon-open" aria-hidden="true">
              <use href="#icon-menu" />
            </svg>
            <svg className="icon-close" aria-hidden="true">
              <use href="#icon-close" />
            </svg>
          </button>
        </nav>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        className={`mobile-drawer${mobileOpen ? " is-open" : ""}`}
        id="mobileDrawer"
        aria-hidden={!mobileOpen}
        onClick={(e) => {
          if (e.target === e.currentTarget) setMobileOpen(false);
        }}
      >
        <div className="mobile-panel" role="dialog" aria-label="Mobile Navigation">
          <div className="mobile-group">
            <button
              className="mobile-trigger"
              type="button"
              aria-expanded={!!mobileSections.about}
              onClick={() => toggleMobileSection("about")}
            >
              About
              <svg aria-hidden="true">
                <use href="#icon-chevron" />
              </svg>
            </button>
            <div className={`mobile-sub${mobileSections.about ? " is-open" : ""}`}>
              <Link href="/about-us" onClick={closeAll}>About Association</Link>
              <Link href="/#board" onClick={closeAll}>Board of Committee</Link>
              <Link href="/about-us#story-line" onClick={closeAll}>Story</Link>
              <Link href="/#career" onClick={closeAll}>Career</Link>
              <Link href="/#faq" onClick={closeAll}>FAQ</Link>
            </div>
          </div>

          <div className="mobile-group">
            <button
              className="mobile-trigger"
              type="button"
              aria-expanded={!!mobileSections.programme}
              onClick={() => toggleMobileSection("programme")}
            >
              Programme
              <svg aria-hidden="true">
                <use href="#icon-chevron" />
              </svg>
            </button>
            <div className={`mobile-sub${mobileSections.programme ? " is-open" : ""}`}>
              <Link href="/#educare" onClick={closeAll}>Great Vision EduCARE</Link>
              <Link href="/#eduaid" onClick={closeAll}>Great Vision EduAID</Link>
              <Link href="/#scholarship" onClick={closeAll}>Great Vision Scholarship</Link>
              <Link href="/#back-to-school" onClick={closeAll}>Back-To-School</Link>
              <Link href="/#you-and-me" onClick={closeAll}>You &amp; Me Educational Program</Link>
              <div className="mobile-nested-label">Special Project</div>
              <Link href="/#rakan-shopping" onClick={closeAll}>Rakan Shopping</Link>
            </div>
          </div>

          <div className="mobile-group">
            <button
              className="mobile-trigger"
              type="button"
              aria-expanded={!!mobileSections.involved}
              onClick={() => toggleMobileSection("involved")}
            >
              Get Involved
              <svg aria-hidden="true">
                <use href="#icon-chevron" />
              </svg>
            </button>
            <div className={`mobile-sub${mobileSections.involved ? " is-open" : ""}`}>
              <Link href="/#upcoming-event" onClick={closeAll}>Upcoming Event</Link>
              <Link href="/#volunteer" onClick={closeAll}>Volunteer</Link>
              <Link href="/#partner" onClick={closeAll}>Partner/Sponsor</Link>
              <Link href="/#beneficiary" onClick={closeAll}>Beneficiary</Link>
              <Link href="/#fundraising" onClick={closeAll}>Fundraising</Link>
            </div>
          </div>

          <div className="mobile-group">
            <button
              className="mobile-trigger"
              type="button"
              aria-expanded={!!mobileSections.public}
              onClick={() => toggleMobileSection("public")}
            >
              Public
              <svg aria-hidden="true">
                <use href="#icon-chevron" />
              </svg>
            </button>
            <div className={`mobile-sub${mobileSections.public ? " is-open" : ""}`}>
              <Link href="/#annual-review" onClick={closeAll}>Our Impact / Annual Review</Link>
              <Link href="/#thanksgiving-award" onClick={closeAll}>Thanks Giving Award</Link>
              <Link href="/#media-news" onClick={closeAll}>Media &amp; News</Link>
            </div>
          </div>

          <div className="mobile-group">
            <Link className="mobile-trigger" href="/#contact" onClick={closeAll}>
              Contact Us
            </Link>
          </div>

          <div className="mobile-cta">
            <Link className="btn btn-warm" href="/#donation" onClick={closeAll}>
              <svg aria-hidden="true">
                <use href="#icon-heart" />
              </svg>
              Donation
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
