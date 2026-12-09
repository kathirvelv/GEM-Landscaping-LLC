import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, ShieldCheck } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { NAV_LINKS, SITE_INFO } from '../data/siteContent';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" aria-label="GEM Landscaping LLC Home">
              <BrandLogo variant="light" />
            </Link>
            <p
              style={{
                marginTop: '1.1rem',
                fontSize: '0.92rem',
                maxWidth: '340px',
                color: 'rgba(244, 243, 238, 0.78)',
              }}
            >
              Engineering-grade drainage solutions and architectural hardscaping built
              for North Carolina Piedmont clay and luxury Triangle estates.
            </p>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                marginTop: '1.15rem',
                fontSize: '0.82rem',
                color: 'var(--gold-bright)',
                fontWeight: 600,
              }}
            >
              <ShieldCheck size={16} />
              <span>Engineered Sub-Bases &amp; Schedule-40 Drainage</span>
            </div>
          </div>

          <div>
            <h3 className="footer-heading">Navigation</h3>
            <ul className="footer-links">
              {NAV_LINKS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to}>{item.label}</Link>
                </li>
              ))}
              <li>
                <Link to="/gallery#consultation">Book 3D Consultation</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Service Communities</h3>
            <ul className="footer-links">
              {SITE_INFO.communities.map((place) => (
                <li key={place}>{place}, NC</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Direct Contact</h3>
            <ul className="footer-links">
              <li>
                <a
                  href={SITE_INFO.phoneHref}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}
                >
                  <Phone size={15} style={{ color: 'var(--gold)' }} />
                  <span>{SITE_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                <MapPin size={15} style={{ color: 'var(--gold)' }} />
                <span>{SITE_INFO.location}</span>
              </li>
              <li style={{ marginTop: '0.6rem' }}>
                <Link to="/gallery#consultation" className="btn btn--gold btn--sm">
                  Schedule On-Site 3D Consult
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            &copy; {CURRENT_YEAR} {SITE_INFO.companyName}. All rights reserved.
          </p>
          <p>Serving {SITE_INFO.targetMarket}</p>
        </div>
      </div>
    </footer>
  );
}
