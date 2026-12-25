import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  getOfferTimeRemaining,
  MEDICAL_FIELDS,
  OFFER_GALLERY,
  OFFER_HIGHLIGHTS,
  OFFER_PHONE_DISPLAY,
  triggerMedicalOfferCall,
} from '../data/medicalOfferData';
import './NewYearOfferModal.css';

const SESSION_KEY = 'eistatech_ny_medical_offer_seen';

const NewYearOfferModal = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [launcherHidden, setLauncherHidden] = useState(false);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [countdown, setCountdown] = useState(() => getOfferTimeRemaining());

  useEffect(() => {
    const id = setInterval(() => {
      setCountdown(getOfferTimeRemaining());
    }, 1000);
    return () => clearInterval(id);
  }, []);

  // Reset dismissed session flag when the user triggers a hard reload shortcut
  useEffect(() => {
    const handleHardReloadShortcut = (e) => {
      const key = e.key?.toLowerCase();
      const isHardReloadKey =
        ((e.ctrlKey || e.metaKey) && e.shiftKey && key === 'r') ||
        ((e.ctrlKey || e.metaKey) && e.key === 'F5') ||
        (e.shiftKey && e.key === 'F5');
      if (isHardReloadKey) {
        sessionStorage.removeItem(SESSION_KEY);
      }
    };
    window.addEventListener('keydown', handleHardReloadShortcut);
    return () => window.removeEventListener('keydown', handleHardReloadShortcut);
  }, []);

  useEffect(() => {
    if (location.pathname === '/medical-website-offer') {
      return undefined;
    }
    const alreadySeen = sessionStorage.getItem(SESSION_KEY);
    if (alreadySeen) {
      return undefined;
    }
    const timer = setTimeout(() => {
      setIsOpen(true);
      sessionStorage.setItem(SESSION_KEY, '1');
    }, 900);
    return () => clearTimeout(timer);
  }, [location.pathname]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen]);

  const openModal = () => {
    setIsOpen(true);
    sessionStorage.setItem(SESSION_KEY, '1');
  };

  const handleClose = () => {
    setIsOpen(false);
    sessionStorage.setItem(SESSION_KEY, '1');
  };

  const handleEnquireNow = () => {
    handleClose();
    navigate('/contact?offer=medical-2999');
  };

  const currentMedia = OFFER_GALLERY[activeImageIdx] || OFFER_GALLERY[0];

  return (
    <>
      {/* Top Urgent Announcement Strip */}
      <div className="ny-promo-ribbon" role="region" aria-label="New Year Medical Website Sale">
        <div className="container ny-promo-ribbon-inner">
          <div className="ny-promo-text">
            <span className="ny-ribbon-pill">HURRY · ENDS 2 JAN</span>
            <span>
              Limited Medical Slots: Website in <strong>₹2,999</strong> (<code>.in</code> Domain, Hosting, SEO/GEO, GBP &amp; 1 Yr Free Maintenance)
            </span>
          </div>
          <div className="ny-ribbon-actions">
            <button type="button" className="ny-ribbon-btn" onClick={openModal}>
              Grab Deal ₹2,999!
            </button>
            <Link to="/medical-website-offer" className="ny-ribbon-link">
              Full Details →
            </Link>
          </div>
        </div>
      </div>

      {/* Persistent Compact Re-open Pill when Modal is Closed */}
      {!isOpen && !launcherHidden && location.pathname !== '/medical-website-offer' && (
        <div className="ny-floating-pill-wrap">
          <button
            type="button"
            className="ny-floating-pill"
            onClick={openModal}
            aria-label="Hurry! Limited New Year Medical Website Sale ₹2,999 — Ends 2 January"
          >
            <span className="ny-pill-dot" aria-hidden="true"></span>
            <span className="ny-pill-label">Hurry! Medical Site ₹2,999</span>
            <span className="ny-pill-tag">Ends 2 Jan</span>
          </button>
          <button
            type="button"
            className="ny-pill-dismiss"
            onClick={() => setLauncherHidden(true)}
            aria-label="Hide offer badge"
            title="Hide offer badge"
          >
            ✕
          </button>
        </div>
      )}

      {/* New Year Sale Medical Website Popup Modal */}
      {isOpen && (
        <div
          className="ny-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ny-medical-modal-title"
          onClick={handleClose}
        >
          <div className="ny-modal-dialog" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="ny-modal-close"
              onClick={handleClose}
              aria-label="Close New Year medical website offer popup"
            >
              ✕
            </button>

            <div className="ny-modal-layout">
              {/* Left Panel — Compact Visuals & Medical Eligibility */}
              <div className="ny-modal-showcase">
                <div className="ny-offer-badges">
                  <span className="ny-badge-gold">HURRY! LIMITED TILL 2 JAN</span>
                  <span className="ny-badge-med">MEDICAL FIELD ONLY</span>
                </div>

                <div className="ny-showcase-head">
                  <h2 id="ny-medical-modal-title">
                    Medical Website in <span className="ny-price-inline">₹2,999</span>
                  </h2>
                  <p className="ny-showcase-sub">
                    Very limited New Year slots for Doctors, Pharmacies, Clinics, Hospitals &amp; Diagnostic Labs.
                  </p>
                </div>

                {/* Live Urgency Countdown */}
                <div className="ny-countdown-box" aria-label="Offer countdown ending 2 January">
                  <span className="ny-countdown-label">Offer Closes 2 Jan · Ends In:</span>
                  <div className="ny-countdown-grid">
                    <div className="ny-cd-cell"><strong>{countdown.days}</strong><span>Days</span></div>
                    <span className="ny-cd-sep">:</span>
                    <div className="ny-cd-cell"><strong>{countdown.hours}</strong><span>Hrs</span></div>
                    <span className="ny-cd-sep">:</span>
                    <div className="ny-cd-cell"><strong>{countdown.minutes}</strong><span>Min</span></div>
                    <span className="ny-cd-sep">:</span>
                    <div className="ny-cd-cell"><strong>{countdown.seconds}</strong><span>Sec</span></div>
                  </div>
                </div>

                {/* Switchable Showcase Image */}
                <div className="ny-gallery-stage">
                  <img src={currentMedia.src} alt={currentMedia.alt} />
                  <span className="ny-gallery-caption">{currentMedia.caption}</span>
                </div>

                <div className="ny-gallery-thumbs" role="tablist" aria-label="Medical website previews">
                  {OFFER_GALLERY.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={activeImageIdx === idx}
                      className={`ny-thumb-btn ${activeImageIdx === idx ? 'active' : ''}`}
                      onClick={() => setActiveImageIdx(idx)}
                    >
                      <img src={item.src} alt="" aria-hidden="true" />
                    </button>
                  ))}
                </div>

                <div className="ny-fields-strip">
                  {MEDICAL_FIELDS.map((field) => (
                    <span key={field}>{field}</span>
                  ))}
                </div>
              </div>

              {/* Right Panel — Short Perks & Instant 1-Click Actions */}
              <div className="ny-modal-details">
                <div className="ny-features-wrap">
                  <div className="ny-features-head">
                    <div className="ny-urgency-line">
                      <span className="ny-pulse-dot" aria-hidden="true"></span>
                      <span>HURRY UP! VERY LIMITED SLOTS LEFT</span>
                    </div>
                    <h3>What You Get for ₹2,999</h3>
                  </div>

                  <div className="ny-checklist">
                    {OFFER_HIGHLIGHTS.map((item) => (
                      <div key={item.id} className="ny-check-row">
                        <span className="ny-check-icon" aria-hidden="true">✓</span>
                        <div className="ny-check-title-row">
                          <strong>{item.shortLabel || item.title}</strong>
                          <span className="ny-mini-tag">{item.badge}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Direct 1-Click Action Buttons for Maximum Clicks */}
                  <div className="ny-oneclick-box">
                    <button
                      type="button"
                      className="btn ny-exciting-cta ny-oneclick-primary"
                      onClick={triggerMedicalOfferCall}
                    >
                      <span className="ny-cta-main">Grab ₹2,999 Deal · Call Now!</span>
                      <span className="ny-cta-sub">{OFFER_PHONE_DISPLAY} · Direct Call / Desktop WhatsApp</span>
                    </button>

                    <div className="ny-secondary-row">
                      <button
                        type="button"
                        className="btn btn-primary ny-enquire-btn"
                        onClick={handleEnquireNow}
                      >
                        Enquire Now →
                      </button>
                      <Link
                        to="/medical-website-offer"
                        className="btn btn-secondary ny-details-link-btn"
                        onClick={handleClose}
                      >
                        Offer Details
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default NewYearOfferModal;
