import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';
import { SITE_INFO } from '../data/siteContent';

export function CtaBand({
  heading = 'Ready to Transform Your Piedmont Clay Backyard?',
  subcopy = 'Lock in your on-site 3D design visualization and scientific drainage evaluation with GEM Landscaping LLC.',
}) {
  return (
    <section className="cta-band" aria-label="Consultation call to action">
      <div className="container cta-band__inner">
        <div className="cta-band__copy">
          <span className="eyebrow">Holly Springs • Fuquay-Varina • Apex</span>
          <h2>{heading}</h2>
          <p>{subcopy}</p>
        </div>
        <div className="cta-band__actions">
          <Link to="/gallery#consultation" className="btn btn--gold">
            <span>Schedule Your On-Site 3D Design Consultation</span>
            <ArrowRight size={16} />
          </Link>
          <a href={SITE_INFO.phoneHref} className="btn btn--outline-light">
            <Phone size={16} />
            <span>Call {SITE_INFO.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
