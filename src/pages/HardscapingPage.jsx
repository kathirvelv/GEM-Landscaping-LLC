import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Phone } from 'lucide-react';
import { CtaBand } from '../components/CtaBand';
import { HARDSCAPING_CONTENT, SITE_INFO } from '../data/siteContent';

export function HardscapingPage() {
  const { eyebrow, headline, subheadline, signatures, process } = HARDSCAPING_CONTENT;

  return (
    <>
      <section className="page-hero">
        <div className="container page-hero__inner">
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="page-hero__title">{headline}</h1>
          <p className="page-hero__lead">{subheadline}</p>
          <div className="hero__ctas">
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

      {/* Our Signature Installations */}
      <section className="section section--ivory">
        <div className="container">
          <header className="section-header">
            <span className="eyebrow">Signature Craftsmanship</span>
            <h2 className="section-title">Our Signature Installations</h2>
            <p className="section-lead">
              Every stone surface, retaining structure, and outdoor hearth is engineered from
              the subsoil up to remain level, dry, and architecturally cohesive for decades.
            </p>
          </header>

          <div className="grid-3">
            {signatures.map((item) => (
              <article key={item.title} className="card">
                <div className="card__media">
                  <img src={item.image} alt={item.title} loading="lazy" />
                  <span className="card__badge">{item.tag}</span>
                </div>
                <div className="card__body">
                  <h3 className="card__title">{item.title}</h3>
                  <p className="card__text">{item.description}</p>
                  <ul className="card__list">
                    {item.specs.map((spec) => (
                      <li key={spec} className="card__list-item">
                        <CheckCircle2 size={15} />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="card__footer">
                    <Link to="/gallery#consultation" className="text-link">
                      <span>Request 3D Concept for This Feature</span>
                      <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* The 5-Step Craftsmanship Process */}
      <section className="section section--white">
        <div className="container">
          <header className="section-header section-header--center">
            <span className="eyebrow">Precision Methodology</span>
            <h2 className="section-title">The 5-Step Craftsmanship Process</h2>
            <p className="section-lead">
              From initial laser-grade drainage diagnostics to your white-glove walkthrough,
              every phase is engineered for zero structural surprises.
            </p>
          </header>

          <div className="process-grid">
            {process.map((step) => (
              <article key={step.step} className="process-step">
                <span className="process-step__num">{step.step}</span>
                <h3 className="process-step__title">{step.title}</h3>
                <p className="process-step__desc">{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        heading="See Your Patio &amp; Fire Pit in 3D Before Ground Is Broken"
        subcopy="Book an on-site site evaluation in Holly Springs, Fuquay-Varina, or Apex with our lead architectural hardscape team."
      />
    </>
  );
}
