import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  Calendar,
  CheckCircle2,
  MapPin,
  Phone,
  PlayCircle,
  Quote,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { GALLERY_CONTENT, SITE_INFO } from '../data/siteContent';

const FILTER_CATEGORIES = [
  'All Projects',
  'Patios & Hardscapes',
  'Retaining Walls & Turf',
  'Drainage Cure',
];

export function GalleryConsultationPage() {
  const location = useLocation();
  const { eyebrow, headline, subheadline, caseStudies, testimonials, formFields } =
    GALLERY_CONTENT;

  const [activeFilter, setActiveFilter] = useState('All Projects');
  const [showScriptOutline, setShowScriptOutline] = useState(false);

  const [formData, setFormData] = useState(() => ({
    fullName: '',
    propertyAddress: '',
    subdivisionName: '',
    projectType:
      location.state?.preselectedProjectType || formFields.projectTypes[0],
    budget: formFields.budgets[1],
    preferredDate: '',
    preferredTime: formFields.timeSlots[0],
  }));
  const [errors, setErrors] = useState({});
  const [submittedRecord, setSubmittedRecord] = useState(null);

  const filteredStudies =
    activeFilter === 'All Projects'
      ? caseStudies
      : caseStudies.filter((study) => study.category === activeFilter);

  const handleFieldChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!formData.fullName.trim()) nextErrors.fullName = 'Please enter your full name.';
    if (!formData.propertyAddress.trim())
      nextErrors.propertyAddress = 'Please provide your Holly Springs / Triangle property address.';
    if (!formData.subdivisionName.trim())
      nextErrors.subdivisionName = 'Please specify your subdivision or neighborhood.';
    if (!formData.preferredDate)
      nextErrors.preferredDate = 'Please select your preferred consultation date.';

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmittedRecord({ ...formData });
  };

  return (
    <>
      <section className="page-hero">
        <div className="container page-hero__inner">
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="page-hero__title">{headline}</h1>
          <p className="page-hero__lead">{subheadline}</p>
          <div className="hero__ctas">
            <a href="#consultation" className="btn btn--gold">
              <span>Jump to 3D Consultation Form</span>
            </a>
            <a href={SITE_INFO.phoneHref} className="btn btn--outline-light">
              <Phone size={16} />
              <span>Call {SITE_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Featured Neighborhood Case Studies (Interactive Matrix) */}
      <section className="section section--ivory">
        <div className="container">
          <header className="section-header">
            <span className="eyebrow">Portfolio Matrix</span>
            <h2 className="section-title">Featured Neighborhood Case Studies</h2>
            <p className="section-lead">
              Filter transformations across premier Holly Springs developments to explore how
              water-first engineering meets architectural stone craftsmanship.
            </p>
          </header>

          <div className="filter-bar" role="tablist" aria-label="Filter case studies">
            {FILTER_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeFilter === category}
                onClick={() => setActiveFilter(category)}
                className={`filter-pill ${
                  activeFilter === category ? 'filter-pill--active' : ''
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid-3">
            {filteredStudies.map((study) => (
              <article key={study.id} className="card">
                <div className="card__media">
                  <img src={study.image} alt={study.title} loading="lazy" />
                  <span className="card__badge">{study.label}</span>
                </div>
                <div className="card__body">
                  <span className="card__number">{study.location}</span>
                  <h3 className="card__title">{study.title}</h3>
                  <p className="card__text">{study.summary}</p>
                  <div className="metrics-grid">
                    {study.metrics.map((metric) => (
                      <div key={metric.label}>
                        <span className="metric-item__label">{metric.label}</span>
                        <span className="metric-item__value">{metric.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Client Video Testimonial Scripts / Outlines */}
      <section className="section section--white">
        <div className="container">
          <header className="section-header">
            <span className="eyebrow">Homeowner Proof</span>
            <h2 className="section-title">Client Video Testimonial Spotlight</h2>
          </header>

          {testimonials.map((item) => (
            <div key={item.id} className="testimonial-box">
              <div>
                <Quote
                  size={34}
                  style={{ color: 'var(--gold-bright)', marginBottom: '1rem', opacity: 0.9 }}
                />
                <blockquote
                  className="testimonial-box__quote"
                  style={{ margin: 0, marginBottom: '1.25rem' }}
                >
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <p className="testimonial-box__author">— {item.author}</p>
                <p className="testimonial-box__meta">{item.project}</p>
              </div>

              <div className="testimonial-video-card">
                <PlayCircle
                  size={44}
                  style={{ color: 'var(--gold-bright)', marginInline: 'auto', marginBottom: '0.85rem' }}
                />
                <h3 style={{ color: '#ffffff', fontSize: '1.35rem', marginBottom: '0.4rem' }}>
                  12 Oaks Case Video Outline
                </h3>
                <p
                  style={{
                    fontSize: '0.86rem',
                    color: 'rgba(255,255,255,0.78)',
                    marginBottom: '1rem',
                  }}
                >
                  {item.duration} • Clay Diagnosis to Multi-Tier Patio Reveal
                </p>
                <button
                  type="button"
                  onClick={() => setShowScriptOutline((prev) => !prev)}
                  className="btn btn--outline-light btn--sm"
                >
                  {showScriptOutline ? 'Hide Story Outline' : 'View Video Story Outline'}
                </button>
                {showScriptOutline && (
                  <ul
                    style={{
                      textAlign: 'left',
                      marginTop: '1rem',
                      paddingTop: '1rem',
                      borderTop: '1px solid rgba(255,255,255,0.16)',
                      fontSize: '0.82rem',
                      display: 'grid',
                      gap: '0.45rem',
                      color: 'rgba(255,255,255,0.88)',
                    }}
                  >
                    <li>• 00:00 — Saturated Piedmont clay lawn after light rain</li>
                    <li>• 00:30 — On-site 3D design &amp; Schedule-40 drain mapping</li>
                    <li>• 01:05 — 1,200 sq ft multi-tier Belgard patio &amp; fire pit reveal</li>
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* On-Site 3D Design Consultation Booking Form */}
      <section id="consultation" className="section section--stone">
        <div className="container">
          <header className="section-header">
            <span className="eyebrow">Reserve Your Site Visit</span>
            <h2 className="section-title">On-Site 3D Design Consultation</h2>
            <p className="section-lead">
              Complete the project profile below to lock in your on-site drainage evaluation
              and 3D outdoor living visualization date in Holly Springs or the Triangle.
            </p>
          </header>

          <div className="booking-layout">
            <aside className="booking-aside">
              <h3>What Happens On-Site</h3>
              <p className="booking-aside__lead">
                Our senior estimator walks your property with laser transit levels, evaluates
                Piedmont clay runoff patterns, and maps your 3D patio, retaining wall, or
                drainage scope.
              </p>

              <div className="booking-aside__details">
                <div className="booking-aside__row">
                  <Sparkles size={18} />
                  <span>True-to-scale 3D design visualization before excavation</span>
                </div>
                <div className="booking-aside__row">
                  <ShieldCheck size={18} />
                  <span>Full subsurface drainage &amp; foundation grade check</span>
                </div>
                <div className="booking-aside__row">
                  <MapPin size={18} />
                  <span>Serving Holly Springs, Fuquay-Varina, Apex &amp; 12 Oaks</span>
                </div>
                <div className="booking-aside__row">
                  <Phone size={18} />
                  <span>
                    Direct Line:{' '}
                    <a
                      href={SITE_INFO.phoneHref}
                      style={{ color: 'var(--gold-bright)', fontWeight: 700 }}
                    >
                      {SITE_INFO.phoneDisplay}
                    </a>
                  </span>
                </div>
              </div>
            </aside>

            <div className="booking-form-card">
              {submittedRecord ? (
                <div className="confirmation-banner" role="status">
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      color: 'var(--forest)',
                      fontWeight: 700,
                      marginBottom: '0.75rem',
                    }}
                  >
                    <CheckCircle2 size={22} />
                    <span>On-Site 3D Consultation Request Logged</span>
                  </div>
                  <h3>Thank You, {submittedRecord.fullName}.</h3>
                  <p style={{ color: 'var(--slate-muted)', marginBottom: '1.25rem' }}>
                    We have recorded your consultation details for{' '}
                    <strong>{submittedRecord.subdivisionName}</strong> ({submittedRecord.propertyAddress}).
                    To confirm your immediate arrival window or speak directly with our design lead,
                    call us at{' '}
                    <a
                      href={SITE_INFO.phoneHref}
                      style={{ color: 'var(--forest)', fontWeight: 700, textDecoration: 'underline' }}
                    >
                      {SITE_INFO.phoneDisplay}
                    </a>
                    .
                  </p>
                  <ul
                    style={{
                      display: 'grid',
                      gap: '0.4rem',
                      fontSize: '0.9rem',
                      marginBottom: '1.5rem',
                      color: 'var(--charcoal)',
                    }}
                  >
                    <li>
                      <strong>Project Type:</strong> {submittedRecord.projectType}
                    </li>
                    <li>
                      <strong>Target Budget:</strong> {submittedRecord.budget}
                    </li>
                    <li>
                      <strong>Preferred Date &amp; Window:</strong> {submittedRecord.preferredDate} •{' '}
                      {submittedRecord.preferredTime}
                    </li>
                  </ul>
                  <button
                    type="button"
                    onClick={() => setSubmittedRecord(null)}
                    className="btn btn--outline-dark btn--sm"
                  >
                    Modify Consultation Details
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="form-grid">
                    {/* Field 1: Full Name */}
                    <div className="form-field">
                      <label htmlFor="fullName" className="form-label">
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        className="form-control"
                        placeholder="e.g., Jordan Vance"
                        value={formData.fullName}
                        onChange={handleFieldChange('fullName')}
                      />
                      {errors.fullName && <span className="form-error">{errors.fullName}</span>}
                    </div>

                    {/* Field 3: Subdivision Name */}
                    <div className="form-field">
                      <label htmlFor="subdivisionName" className="form-label">
                        Subdivision Name *
                      </label>
                      <input
                        id="subdivisionName"
                        type="text"
                        className="form-control"
                        placeholder="e.g., 12 Oaks, Woodcreek"
                        value={formData.subdivisionName}
                        onChange={handleFieldChange('subdivisionName')}
                      />
                      {errors.subdivisionName && (
                        <span className="form-error">{errors.subdivisionName}</span>
                      )}
                    </div>

                    {/* Field 2: Property Address */}
                    <div className="form-field form-field--full">
                      <label htmlFor="propertyAddress" className="form-label">
                        Property Address (Holly Springs / Local Triangle) *
                      </label>
                      <input
                        id="propertyAddress"
                        type="text"
                        className="form-control"
                        placeholder="Street Address, Holly Springs, NC 27540"
                        value={formData.propertyAddress}
                        onChange={handleFieldChange('propertyAddress')}
                      />
                      {errors.propertyAddress && (
                        <span className="form-error">{errors.propertyAddress}</span>
                      )}
                    </div>

                    {/* Field 4: Project Type */}
                    <div className="form-field">
                      <label htmlFor="projectType" className="form-label">
                        Project Type *
                      </label>
                      <select
                        id="projectType"
                        className="form-control"
                        value={formData.projectType}
                        onChange={handleFieldChange('projectType')}
                      >
                        {formFields.projectTypes.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Field 5: Target Investment Budget */}
                    <div className="form-field">
                      <label htmlFor="budget" className="form-label">
                        Target Investment Budget *
                      </label>
                      <select
                        id="budget"
                        className="form-control"
                        value={formData.budget}
                        onChange={handleFieldChange('budget')}
                      >
                        {formFields.budgets.map((tier) => (
                          <option key={tier} value={tier}>
                            {tier}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Field 6: Preferred Date & Time Selection */}
                    <div className="form-field">
                      <label htmlFor="preferredDate" className="form-label">
                        Preferred Date *
                      </label>
                      <input
                        id="preferredDate"
                        type="date"
                        className="form-control"
                        value={formData.preferredDate}
                        onChange={handleFieldChange('preferredDate')}
                      />
                      {errors.preferredDate && (
                        <span className="form-error">{errors.preferredDate}</span>
                      )}
                    </div>

                    <div className="form-field">
                      <label htmlFor="preferredTime" className="form-label">
                        Preferred Time Window *
                      </label>
                      <select
                        id="preferredTime"
                        className="form-control"
                        value={formData.preferredTime}
                        onChange={handleFieldChange('preferredTime')}
                      >
                        {formFields.timeSlots.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="form-field form-field--full" style={{ marginTop: '0.5rem' }}>
                      <button type="submit" className="btn btn--gold" style={{ width: '100%' }}>
                        <Calendar size={17} />
                        <span>Schedule Your On-Site 3D Design Consultation</span>
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
