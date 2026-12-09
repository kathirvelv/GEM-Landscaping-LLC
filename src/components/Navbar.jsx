import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Phone, X, ArrowRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { NAV_LINKS, SITE_INFO } from '../data/siteContent';

export function Navbar() {
  const [openRouteKey, setOpenRouteKey] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const routeKey = `${location.pathname}${location.hash}`;
  const menuOpen = openRouteKey === routeKey;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpenRouteKey(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
      <div className="container">
        <nav className="nav-bar" aria-label="Primary navigation">
          <Link to="/" className="nav-brand-link" aria-label="GEM Landscaping LLC Home">
            <BrandLogo variant="light" />
          </Link>

          <ul className="nav-links">
            {NAV_LINKS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `nav-link ${isActive ? 'nav-link--active' : ''}`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="nav-actions">
            <a href={SITE_INFO.phoneHref} className="nav-phone" aria-label={`Call ${SITE_INFO.phoneDisplay}`}>
              <Phone size={15} />
              <span>{SITE_INFO.phoneDisplay}</span>
            </a>
            <Link to="/gallery#consultation" className="btn btn--gold btn--sm">
              <span>3D Consultation</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="nav-mobile-controls">
            <a
              href={SITE_INFO.phoneHref}
              className="nav-icon-btn"
              aria-label={`Call ${SITE_INFO.phoneDisplay}`}
            >
              <Phone size={18} />
            </a>
            <button
              type="button"
              className="nav-icon-btn"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              onClick={() =>
                setOpenRouteKey((prev) => (prev === routeKey ? null : routeKey))
              }
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </div>

      <div
        id="mobile-navigation-drawer"
        className={`mobile-drawer ${menuOpen ? 'mobile-drawer--open' : ''}`}
      >
        <div className="mobile-drawer__links">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `mobile-drawer__link ${isActive ? 'mobile-drawer__link--active' : ''}`
              }
            >
              <span>{item.label}</span>
              <ArrowRight size={16} />
            </NavLink>
          ))}
        </div>

        <div className="mobile-drawer__actions">
          <Link to="/gallery#consultation" className="btn btn--gold">
            Schedule Your On-Site 3D Design Consultation
          </Link>
          <a href={SITE_INFO.phoneHref} className="btn btn--outline-light">
            <Phone size={16} />
            <span>Call {SITE_INFO.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
