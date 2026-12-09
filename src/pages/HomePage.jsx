import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Droplets,
  Layers,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { CtaBand } from '../components/CtaBand';
import { HOME_CONTENT, SITE_INFO } from '../data/siteContent';

const PILLAR_ICONS = [Droplets, Layers, Compass];

export function HomePage() {
  const { hero, problemSolution, coreServices, subdivisionSpotlight } = HOME_CONTENT;

  return (
    <>
      {/* Hero Section (Above the Fold) */}
      <section className="hero" aria-label="Hero">
        <div className="hero__media">
          <img
            src={hero.image}
            alt={hero.imageAlt}
            className="hero__img"
            loading="eager"
          />
          <div className="hero__scrim" />
        </div>

        <div className="container hero__inner">
          <div className="hero__content">
            <span className="eyebrow">{hero.eyebrow}</span>
            <h1 className="hero__title">{hero.headline}</h1>
            <p className="hero__subtitle">{hero.subheadline}</p>
            <div className="hero__ctas">
              <Link to="/gallery#consultation" className="btn btn--gold">
                <span>{hero.primaryCta}</span>
                <ArrowRight size={17} />
              </Link>
              <a href={SITE_INFO.phoneHref} className="btn btn--outline-light">
                <Phone size={17} />
                <span>{hero.secondaryCta}</span>
              </a>
            </div>
          </div>

          <aside className="hero__panel" aria-label="GEM Landscaping Engineering Standards">
            <p className="hero__panel-label">GEM Engineering Standard</p>
            <ul className="hero__panel-list">
              <li className="hero__panel-item">
                <CheckCircle2 size={17} />
                <span>Belgard &amp; Techo-Bloc architectural paver systems</span>
              </li>
              <li className="hero__panel-item">
                <CheckCircle2 size={17} />
                <span>Schedule-40 PVC French drains &amp; geotextile filtration</span>
              </li>
              <li className="hero__panel-item">
                <CheckCircle2 size={17} />
                <span>True-to-life on-site 3D design visualization before excavation</span>
              </li>
              <li className="hero__panel-item">
                <CheckCircle2 size={17} />
                <span>Calibrated for 12 Oaks, Sunset Ridge &amp; Woodcreek clay lots</span>
              </li>
            </ul>
          </aside>
        </div>
      </section>

      {/* Trust Ribbon */}
      <div className="trust-strip">
        <div className="container trust-strip__grid">
          <div className="trust-strip__item">
            <MapPin size={17} />
            <span>Holly Springs, Fuquay-Varina &amp; Apex</span>
          </div>
          <div className="trust-strip__item">
            <ShieldCheck size={17} />
            <span>Water-First Clay Soil Engineering</span>
          </div>
          <div className="trust-strip__item">
            <Layers size={17} />
            <span>Dual-Compacted Aggregate Bases</span>
          </div>
          <div className="trust-strip__item">
            <Compass size={17} />
            <span>3D Architectural Design Preview</span>
          </div>
        </div>
      </div>

      {/* The Problem & The Solution (Addressing Piedmont Clay) */}
      <section className="section section--ivory">
        <div className="container split-feature">
          <div>
            <span className="eyebrow">{problemSolution.eyebrow}</span>
            <h2 className="section-title">{problemSolution.heading}</h2>
            <p className="section-lead" style={{ marginBottom: '1.75rem' }}>
              {problemSolution.body}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
              <Link to="/drainage" className="btn btn--forest">
                <span>Run the Piedmont Clay Diagnostic</span>
                <ArrowRight size={16} />
              </Link>
              <Link to="/hardscaping" className="btn btn--outline-dark">
                <span>See Our 5-Step Process</span>
              </Link>
            </div>
          </div>

          <div className="pillar-stack">
            {problemSolution.pillars.map((pillar, index) => {
              const Icon = PILLAR_ICONS[index];
              return (
                <article key={pillar.title} className="pillar-card">
                  <div className="pillar-card__icon" aria-hidden="true">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 className="pillar-card__title">{pillar.title}</h3>
                    <p className="pillar-card__desc">{pillar.detail}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Core Services Grid */}
      <section className="section section--white">
        <div className="container">
          <header className="section-header section-header--center">
            <span className="eyebrow">Core Services</span>
            <h2 className="section-title">
              Integrated Craftsmanship Built for Triangle Estates
            </h2>
            <p className="section-lead">
              Every outdoor living transformation combines structural drainage engineering,
              master-artisan masonry, and pristine architectural turf finishing.
            </p>
          </header>

          <div className="grid-3">
            {coreServices.map((service) => (
              <article key={service.number} className="card">
                <div className="card__media">
                  <img src={service.image} alt={service.title} loading="lazy" />
                  <span className="card__badge">Service {service.number}</span>
                </div>
                <div className="card__body">
                  <span className="card__number">Core Discipline {service.number}</span>
                  <h3 className="card__title">{service.title}</h3>
                  <p className="card__text">{service.description}</p>
                  <div className="card__footer">
                    <Link to={service.to} className="text-link">
                      <span>{service.ctaLabel}</span>
                      <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Subdivision Spotlight */}
      <section className="section section--forest">
        <div className="container">
          <header className="section-header">
            <span className="eyebrow">{subdivisionSpotlight.eyebrow}</span>
            <h2 className="section-title">{subdivisionSpotlight.heading}</h2>
            <p className="section-lead">
              Target Market: {SITE_INFO.targetMarket}
            </p>
          </header>

          <div className="grid-3">
            {subdivisionSpotlight.subdivisions.map((item) => (
              <article key={item.name} className="spotlight-card">
                <span className="spotlight-card__badge">{item.badge}</span>
                <h3 className="spotlight-card__title">{item.name}</h3>
                <p className="spotlight-card__desc">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
