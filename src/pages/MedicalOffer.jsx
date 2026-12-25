import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import {
  getOfferTimeRemaining,
  MEDICAL_FIELDS,
  OFFER_FAQS,
  OFFER_GALLERY,
  OFFER_HIGHLIGHTS,
  OFFER_PHONE_DISPLAY,
  triggerMedicalOfferCall,
} from '../data/medicalOfferData';
import './MedicalOffer.css';

const MedicalOffer = () => {
  const [openFaqIndex, setOpenFaqIndex] = useState(null);
  const [countdown, setCountdown] = useState(() => getOfferTimeRemaining());

  useEffect(() => {
    const id = setInterval(() => {
      setCountdown(getOfferTimeRemaining());
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="medical-offer-page">
      <SEO pageKey="medicalOffer" />

      {/* Compact Single-Row Header */}
      <section className="med-offer-compact-header">
        <div className="container">
          <div className="med-offer-header-inner">
            <div className="med-header-copy">
              <div className="med-header-badges">
                <span className="med-badge-gold">HURRY! LIMITED TILL 2 JAN</span>
                <span className="med-badge-only">MEDICAL FIELD ONLY</span>
              </div>
              <h1>Medical Website Package — ₹2,999</h1>
              <p>Doctors, Pharmacies, Clinics, Hospitals &amp; Diagnostic Labs</p>
            </div>
            <div className="med-header-right">
              <div className="med-mini-countdown" aria-label="Offer ends 2 January">
                <span>Ends 2 Jan:</span>
                <strong>
                  {countdown.days}d : {countdown.hours}h : {countdown.minutes}m : {countdown.seconds}s
                </strong>
              </div>
              <button
                type="button"
                className="btn med-exciting-btn med-header-cta"
                onClick={triggerMedicalOfferCall}
              >
                Grab ₹2,999 Deal! →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Space-Optimized Hero: Highlighted ₹2,999 Offer + Big Buttons + Mockups */}
      <section className="med-offer-hero-grid-section">
        <div className="container">
          <div className="med-hero-grid">
            <div className="med-hero-copy">
              {/* Highlighted Big Offer Card */}
              <div className="med-offer-spotlight">
                <div className="med-spotlight-top">
                  <div className="med-price-hero">
                    <span className="med-rupee">₹</span>
                    <strong>2,999</strong>
                    <span className="med-period">/ 1st Year All-Inclusive</span>
                  </div>
                  <div className="med-cd-strip" aria-label="Countdown to 2 January">
                    <span>{countdown.days}d</span>
                    <span>{countdown.hours}h</span>
                    <span>{countdown.minutes}m</span>
                    <span>{countdown.seconds}s</span>
                  </div>
                </div>

                <h2>Get Your Custom Clinic, Pharmacy, or Lab Online in 5 Days</h2>

                <div className="med-highlight-tags">
                  <span>✓ Free .in Domain (1 Yr)</span>
                  <span>✓ Free Hosting &amp; SSL</span>
                  <span>✓ Google Business Profile</span>
                  <span>✓ SEO + Local GEO</span>
                  <span>✓ Multi-Language (EN/HI/MR)</span>
                  <span>✓ 1 Yr Free Maintenance</span>
                </div>

                {/* Big 1-Click Action Buttons */}
                <div className="med-hero-actions">
                  <button
                    type="button"
                    className="btn med-exciting-btn med-cta-xl"
                    onClick={triggerMedicalOfferCall}
                  >
                    <strong>Grab ₹2,999 Deal · Call Now!</strong>
                    <span>{OFFER_PHONE_DISPLAY} · Direct Call / Desktop WhatsApp</span>
                  </button>
                  <Link
                    to="/contact?offer=medical-2999"
                    className="btn med-enquire-xl"
                  >
                    Enquire Now →
                  </Link>
                </div>
              </div>

              <div className="med-eligible-box">
                <span className="med-eligible-label">Medical-Related Fields Only:</span>
                <div className="med-eligible-chips">
                  {MEDICAL_FIELDS.map((item) => (
                    <span key={item} className="med-field-chip">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="med-hero-visuals">
              <div className="med-primary-shot">
                <img src={OFFER_GALLERY[0].src} alt={OFFER_GALLERY[0].alt} />
                <span className="med-shot-badge">Desktop + Mobile + Multi-Language UI</span>
              </div>
              <div className="med-secondary-shots">
                <figure className="med-sub-shot">
                  <img src={OFFER_GALLERY[1].src} alt={OFFER_GALLERY[1].alt} loading="lazy" />
                  <figcaption>Doctors &amp; Pharmacies Ready</figcaption>
                </figure>
                <figure className="med-sub-shot">
                  <img src={OFFER_GALLERY[2].src} alt={OFFER_GALLERY[2].alt} loading="lazy" />
                  <figcaption>By Parikshan HMS Engineers</figcaption>
                </figure>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Compact Highlighted Perks Grid */}
      <section className="med-features-section">
        <div className="container">
          <div className="med-section-head med-head-inline">
            <div>
              <span className="med-kicker">All-Inclusive Perks</span>
              <h2>What Is Highlighted in ₹2,999</h2>
            </div>
            <p className="med-head-note">Limited New Year Offer · Valid Till 2 Jan 2027</p>
          </div>

          <div className="med-features-grid">
            {OFFER_HIGHLIGHTS.map((item, idx) => (
              <article key={item.id} className="med-feature-card">
                <div className="med-feature-top">
                  <span className="med-feature-num">0{idx + 1}</span>
                  <span className="med-feature-badge">{item.badge}</span>
                </div>
                <h3>{item.shortLabel || item.title}</h3>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Urgent Bottom Callout + Space-Conscious Dropdown FAQs */}
      <section className="med-faq-section">
        <div className="container">
          <div className="med-urgent-bar">
            <div>
              <strong>Hurry Up! Limited Medical Website Slots Close 2 January</strong>
              <span>1 Year Free .in Domain, Hosting, Google Business Profile &amp; Maintenance @ ₹2,999</span>
            </div>
            <div className="med-urgent-bar-actions">
              <button
                type="button"
                className="btn med-exciting-btn med-bar-btn"
                onClick={triggerMedicalOfferCall}
              >
                Call {OFFER_PHONE_DISPLAY}
              </button>
              <Link to="/contact?offer=medical-2999" className="btn med-bar-enquire">
                Enquire Now →
              </Link>
            </div>
          </div>

          <div className="med-section-head">
            <span className="med-kicker">Quick Answers</span>
            <h2>Medical Offer FAQs</h2>
          </div>

          <div className="med-faq-grid">
            {OFFER_FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={faq.question} className={`med-faq-item ${isOpen ? 'is-open' : ''}`}>
                  <button
                    type="button"
                    className="med-faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  >
                    <span>{faq.question}</span>
                    <span className="med-faq-arrow" aria-hidden="true">▾</span>
                  </button>
                  {isOpen && (
                    <div className="med-faq-answer">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default MedicalOffer;
