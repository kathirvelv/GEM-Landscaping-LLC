import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Droplets,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { CtaBand } from '../components/CtaBand';
import { DRAINAGE_CONTENT, SITE_INFO } from '../data/siteContent';

export function DrainagePage() {
  const { eyebrow, headline, subheadline, diagnosticIntro, symptoms, solutions } =
    DRAINAGE_CONTENT;

  const [selectedSymptoms, setSelectedSymptoms] = useState([0]);

  const toggleSymptom = (idx) => {
    setSelectedSymptoms((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx]
    );
  };

  const selectedCount = selectedSymptoms.length;

  return (
    <>
      <section className="page-hero">
        <div className="container page-hero__inner">
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="page-hero__title">{headline}</h1>
          <p className="page-hero__lead">{subheadline}</p>
          <div className="hero__ctas">
            <Link to="/gallery#consultation" className="btn btn--gold">
              <span>Schedule Your On-Site Drainage Evaluation</span>
              <ArrowRight size={16} />
            </Link>
            <a href={SITE_INFO.phoneHref} className="btn btn--outline-light">
              <Phone size={16} />
              <span>Call {SITE_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      {/* The Holly Springs Piedmont Clay Diagnostic Guide */}
      <section className="section section--ivory">
        <div className="container">
          <header className="section-header">
            <span className="eyebrow">The Holly Springs Piedmont Clay Diagnostic Guide</span>
            <h2 className="section-title">{diagnosticIntro}</h2>
            <p className="section-lead">
              Select any symptoms present on your property below to generate a tailored
              engineering recommendation for your lot.
            </p>
          </header>

          <div className="grid-3">
            {symptoms.map((symptom, index) => {
              const isSelected = selectedSymptoms.includes(index);
              return (
                <button
                  key={symptom.code}
                  type="button"
                  onClick={() => toggleSymptom(index)}
                  className={`symptom-card ${isSelected ? 'symptom-card--selected' : ''}`}
                  aria-pressed={isSelected}
                >
                  <div className="symptom-card__header">
                    <span className="symptom-card__code">{symptom.code}</span>
                    <span className="symptom-card__check">
                      {isSelected ? (
                        <>
                          <CheckCircle2 size={15} />
                          <span>Selected</span>
                        </>
                      ) : (
                        <>
                          <AlertTriangle size={15} />
                          <span>Check Symptom</span>
                        </>
                      )}
                    </span>
                  </div>
                  <h3 className="symptom-card__title">{symptom.title}</h3>
                  <p className="symptom-card__desc">{symptom.description}</p>
                  <p className="symptom-card__risk">
                    <strong>Structural Risk:</strong> {symptom.risk}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="diagnostic-summary" role="status">
            <div className="diagnostic-summary__text">
              <strong style={{ color: 'var(--gold-bright)', display: 'block', marginBottom: '0.25rem' }}>
                {selectedCount === 0
                  ? 'Select one or more symptoms above for an engineering recommendation'
                  : `${selectedCount} Piedmont Clay Symptom${selectedCount > 1 ? 's' : ''} Flagged`}
              </strong>
              {selectedCount > 0 ? (
                <span>
                  Recommended Engineering Scope:{' '}
                  {selectedSymptoms.includes(0) && 'Schedule-40 French Drain Grid'}
                  {selectedSymptoms.includes(0) &&
                    (selectedSymptoms.includes(1) || selectedSymptoms.includes(2)) &&
                    ' + '}
                  {selectedSymptoms.includes(1) && 'Smooth-Wall Downspout Burial'}
                  {selectedSymptoms.includes(1) && selectedSymptoms.includes(2) && ' + '}
                  {selectedSymptoms.includes(2) && 'Laser Surface Re-Grading & Swales'}
                  .
                </span>
              ) : (
                <span>
                  Click any symptom card to evaluate foundation pooling, saturated turf, or slope
                  erosion on your property.
                </span>
              )}
            </div>
            <Link
              to="/gallery#consultation"
              state={{ preselectedProjectType: 'Drainage Overhaul' }}
              className="btn btn--gold btn--sm"
            >
              <span>Book Soil &amp; Drainage Consult</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* Visual Engineering Proof Split */}
      <section className="section section--stone">
        <div className="container split-feature">
          <div>
            <span className="eyebrow">Built to Outlast Heavy Carolina Storms</span>
            <h2 className="section-title">
              Commercial-Grade Schedule-40 Piping — Never Cheap Corrugated Tubing
            </h2>
            <p className="section-lead" style={{ marginBottom: '1.25rem' }}>
              Thin corrugated black pipe collapses under Piedmont clay weight and clogs with
              silt within seasons. GEM Landscaping exclusively engineers rigid Schedule-40 PVC
              systems wrapped in non-woven geotextile filtration fabric and clean washed #57
              river stone.
            </p>
            <ul className="card__list">
              <li className="card__list-item">
                <ShieldCheck size={17} />
                <span>Protects home foundations, crawlspaces, and multi-tier patio bases</span>
              </li>
              <li className="card__list-item">
                <Droplets size={17} />
                <span>Laser-calibrated slopes guarantee immediate storm runoff velocity</span>
              </li>
              <li className="card__list-item">
                <CheckCircle2 size={17} />
                <span>Seamlessly concealed under Zeon Zoysia turf or architectural stone beds</span>
              </li>
            </ul>
          </div>
          <div className="card" style={{ border: '1px solid var(--border-gold)' }}>
            <div className="card__media" style={{ aspectRatio: '16 / 11' }}>
              <img
                src="/images/drainage-yard.jpg"
                alt="Impeccably drained North Carolina backyard with river-stone French drain border and dry sod lawn"
                loading="lazy"
              />
              <span className="card__badge">Post-Storm Dry Footprint</span>
            </div>
          </div>
        </div>
      </section>

      {/* Our Engineered Solutions */}
      <section className="section section--white">
        <div className="container">
          <header className="section-header section-header--center">
            <span className="eyebrow">Commercial-Grade Engineering</span>
            <h2 className="section-title">Our Engineered Solutions</h2>
            <p className="section-lead">
              Every drainage overhaul is custom-mapped to your lot&rsquo;s topography, roof
              catchment area, and storm easement elevation.
            </p>
          </header>

          <div className="grid-3">
            {solutions.map((solution) => (
              <article key={solution.title} className="card">
                <div className="card__body">
                  <span className="card__number">{solution.specBadge}</span>
                  <h3 className="card__title">{solution.title}</h3>
                  <p className="card__text">{solution.description}</p>
                  <ul className="card__list">
                    {solution.highlights.map((bullet) => (
                      <li key={bullet} className="card__list-item">
                        <CheckCircle2 size={15} />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="card__footer">
                    <Link
                      to="/gallery#consultation"
                      state={{ preselectedProjectType: 'Drainage Overhaul' }}
                      className="text-link"
                    >
                      <span>Schedule Drainage Evaluation</span>
                      <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        heading="Eliminate Standing Water in Your Yard Permanently"
        subcopy="Schedule an on-site Piedmont clay and grade inspection across Holly Springs, 12 Oaks, Sunset Ridge, and Woodcreek."
      />
    </>
  );
}
