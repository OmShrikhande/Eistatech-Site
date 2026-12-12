import { useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import './Product.css';

const Product = () => {
  const [expandedProducts, setExpandedProducts] = useState({ parikshan: true, geopunch: true });
  const [showAllImages, setShowAllImages] = useState({});
  const [lightboxData, setLightboxData] = useState({ isOpen: false, productId: null, imageIndex: 0 });

  const toggleExpand = (id) => {
    setExpandedProducts(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const toggleShowAllImages = (id) => {
    setShowAllImages(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const products = [
    {
      id: 'parikshan',
      name: 'Parikshan — Hospital & Diagnostic Management ERP',
      partnerBadge: '🏥 Strategic Healthcare Partnership · Rainbow Medinova Diagnostic',
      tagline: 'Comprehensive Pathology, Radiology & Multi-Specialty Clinical ERP.',
      logo: '/Gallery/parikshan_logo.jpg',
      shortDesc: 'Parikshan is an enterprise-grade Hospital and Diagnostic Management Software (HMS & LIS) engineered by Eistatech. Deployed and trusted by Rainbow Medinova Diagnostic Services, it unifies clinical sample management, automated test reporting, patient billing, doctor referral analytics, and administrative governance in one robust platform.',
      fullDesc: 'Built for high-volume diagnostic centers, laboratories, and multi-specialty hospitals, Parikshan eliminates manual paperwork and accelerates turnaround time for critical medical results. It features intelligent role-based access for reception staff, lab technicians, pathologists, and administrators, guaranteeing NABH-standard compliance, automated billing calculations, and reliable doctor commission tracking.',
      stats: [
        { label: 'Client Partner', value: 'Rainbow Medinova' },
        { label: 'Key Modules', value: 'Pathology, Radiology & Billing' },
        { label: 'Reporting', value: 'Instant NABH-Compliant PDF' },
        { label: 'System Uptime', value: '99.9% Enterprise SLA' }
      ],
      features: [
        'Complete Pathology & Lab Information Management System (LIMS)',
        'Sample collection barcodes, tracking & multi-stage technician verification',
        'Radiology & Clinical findings report templating with instant PDF generation',
        'Rapid OPD/IPD Patient Registration & smart token queue handling',
        'Automated Billing, advance receipts, concession approvals & GST invoicing',
        'Doctor Business Share, referral commission ledgers & automated calculations',
        'Multi-tier role-based access control (Reception, Lab, Doctor, Admin)',
        'Standardized clinical reference ranges with abnormal value alerts',
        'Daily cash register, collection audits & department revenue reports',
        'High-performance desktop architecture engineered with Flutter & PostgreSQL',
        'Comprehensive patient visit histories & archival for clinical continuity',
        'Official Healthcare Technology Partner: Rainbow Medinova Diagnostic Services'
      ],
      previewMedia: {
        type: 'image',
        src: '/Gallery/parikshan_dashboard.jpg',
        title: 'Parikshan Diagnostic Management Dashboard'
      },
      images: [
        '/Gallery/parikshan_dashboard.jpg'
      ],
      actions: [
        {
          label: 'Request Live Demo',
          type: 'route',
          to: '/contact',
          isPrimary: true
        },
        {
          label: 'Healthcare Consultation',
          type: 'route',
          to: '/contact',
          isPrimary: false
        }
      ]
    },
    {
      id: 'geopunch',
      name: 'GeoPunch — Smart Geo-Fencing Attendance System',
      partnerBadge: '⚡ SaaS Workforce Automation',
      tagline: 'Accurate. Secure. Location-Verified Attendance for Modern Workforces.',
      logo: '/Gallery/GeoPunch.png',
      shortDesc: 'GeoPunch is a SaaS-based attendance and workforce management system that uses advanced geo-fencing technology to ensure employees can mark attendance only from approved locations.',
      fullDesc: 'Designed for organizations with field staff, remote teams, and multi-site operations, GeoPunch eliminates proxy attendance and provides real-time visibility into workforce activity. It gives managers total control over where and when work begins, ensuring accountability and streamlining payroll processing.',
      features: [
        'Geo-fencing based attendance (location-verified check-in)',
        'Live selfie verification to prevent proxy punching',
        'On-demand presence check (inside / outside workplace)',
        'Offline attendance with automatic sync',
        'Task assignment & field visit tracking',
        'Start / End visit monitoring with location capture',
        'Geo-tagged photo proof of work completion',
        'Privacy-friendly live workforce tracking (optional)',
        'Fake GPS & proxy attendance prevention',
        'Smart employee management system',
        'Daily, monthly & payroll-ready reports',
        'Advanced productivity analytics & insights',
        'Powerful admin control dashboard',
        'Multi-location workforce support',
        'Cloud-based secure SaaS platform',
        'Real-time alerts & notifications',
        'Works on Android, iOS & Web',
        'Easy deployment — no extra hardware required'
      ],
      previewMedia: {
        type: 'video',
        src: 'https://www.youtube.com/embed/JpO2kFFgqFQ',
        title: 'GeoPunch Demo Video'
      },
      images: [
        '/App1.jpeg',
        '/App2.jpeg',
        '/App3.jpeg',
        '/App4.jpeg',
        '/App5.jpeg',
        '/app6.jpeg',
        '/App7.jpeg',
        '/App8.jpeg',
        '/App9.jpeg',
        '/App11.jpeg',
        '/web1.jpeg',
        '/web2.jpeg',
        '/web4.jpeg'
      ],
      actions: [
        {
          label: 'Try Now',
          type: 'external',
          url: 'https://geopuncheistatech.netlify.app/',
          confirmMessage: 'You are being redirected to the GeoPunch website. Do you want to continue?',
          isPrimary: true
        },
        {
          label: 'Install App',
          type: 'external',
          url: 'https://play.google.com/store/apps/details?id=com.eistatech.geopunch',
          isPrimary: false
        }
      ]
    }
  ];

  const handlePrevImage = (e) => {
    e.stopPropagation();
    const activeProduct = products.find(p => p.id === lightboxData.productId);
    if (!activeProduct || !activeProduct.images || lightboxData.imageIndex === 0) return;
    setLightboxData(prev => ({
      ...prev,
      imageIndex: prev.imageIndex - 1
    }));
  };

  const handleNextImage = (e) => {
    e.stopPropagation();
    const activeProduct = products.find(p => p.id === lightboxData.productId);
    if (!activeProduct || !activeProduct.images || lightboxData.imageIndex === activeProduct.images.length - 1) return;
    setLightboxData(prev => ({
      ...prev,
      imageIndex: prev.imageIndex + 1
    }));
  };

  return (
    <div className="product-page">
      <SEO pageKey="product" />
      <section className="product-hero hero-gradient">
        <div className="container">
          <div className="hero-content fade-in-up animate">
            <h1 className="hero-product-title">Enterprise Software Products — Parikshan HMS &amp; GeoPunch</h1>
            <p className="hero-product-subtitle">Scalable Healthcare ERP (Pathology LIMS &amp; Radiology HMS) and Geo-Fencing Workforce Attendance SaaS engineered by Eistatech</p>
          </div>
        </div>
      </section>

      <div className="products-container">
        {products.map((product) => (
          <div key={product.id} className="product-card fade-in-up animate">
            <div className="product-card-content">
              <div className="product-info-left">
                {product.partnerBadge && (
                  <div className="product-partner-pill">
                    <span className="partner-pulse-dot"></span>
                    <span>{product.partnerBadge}</span>
                  </div>
                )}
                <div className="product-item-header">
                  <img src={product.logo} alt={`${product.name} Logo`} className="product-item-logo" />
                  <h2 className="product-item-name">{product.name}</h2>
                </div>
                <p className="product-item-tagline">{product.tagline}</p>

                {product.stats && (
                  <div className="product-quick-stats">
                    {product.stats.map((st, idx) => (
                      <div key={idx} className="product-stat-chip">
                        <span className="stat-chip-label">{st.label}:</span>
                        <strong className="stat-chip-val">{st.value}</strong>
                      </div>
                    ))}
                  </div>
                )}

                <div className="product-short-description">
                  <p>{product.shortDesc}</p>
                </div>

                {expandedProducts[product.id] && (
                  <div className="product-expanded-content">
                    <p className="product-full-description">{product.fullDesc}</p>
                    <div className="product-features-video-section">
                      <div className="product-features-box">
                        <h3>Key Modules & Enterprise Capabilities</h3>
                        <ul className="product-features-list">
                          {product.features.map((feature, index) => (
                            <li key={index}>{feature}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="product-video-frame">
                        {product.previewMedia?.type === 'video' ? (
                          <iframe
                            width="100%"
                            height="100%"
                            src={product.previewMedia.src}
                            title={product.previewMedia.title || "Product Demo"}
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            allowFullScreen
                          ></iframe>
                        ) : (
                          <div 
                            className="product-preview-image-wrapper"
                            onClick={() => setLightboxData({ isOpen: true, productId: product.id, imageIndex: 0 })}
                            title="Click to zoom preview"
                          >
                            <img 
                              src={product.previewMedia?.src || product.images[0]} 
                              alt={product.previewMedia?.title || product.name} 
                              className="product-preview-cover" 
                            />
                            <div className="preview-overlay-tag">🔍 Click to Expand Live Preview</div>
                          </div>
                        )}
                      </div>
                    </div>
                    {/* App Screenshots Gallery */}
                    {product.images && product.images.length > 0 && (
                      <div className="product-gallery-section">
                        <h3>System & Dashboard Preview</h3>
                        <div className="product-gallery-grid">
                          {(showAllImages[product.id] ? product.images : product.images.slice(0, 4)).map((imgSrc, index) => {
                            const isWeb = imgSrc.toLowerCase().includes('web') || imgSrc.toLowerCase().includes('parikshan') || imgSrc.toLowerCase().includes('dashboard');
                            return (
                              <div
                                key={index}
                                className={`gallery-img-wrapper ${isWeb ? 'web-frame' : 'mobile-frame'}`}
                                onClick={() => setLightboxData({ isOpen: true, productId: product.id, imageIndex: index })}
                                title="Click to view full image"
                              >
                                <img src={imgSrc} alt={`${product.name} screenshot ${index + 1}`} className="gallery-img" loading="lazy" />
                              </div>
                            );
                          })}
                        </div>
                        {product.images.length > 4 && (
                          <div className="gallery-show-more-container">
                            <button
                              className="gallery-show-more-arrow"
                              onClick={() => toggleShowAllImages(product.id)}
                              title={showAllImages[product.id] ? 'Show Less' : 'Show All'}
                            >
                              {showAllImages[product.id] ? (
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                  <polyline points="18 15 12 9 6 15"></polyline>
                                </svg>
                              ) : (
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                  <polyline points="6 9 12 15 18 9"></polyline>
                                </svg>
                              )}
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}

                <div className="product-card-actions">
                  <button
                    className="view-more-btn"
                    onClick={() => toggleExpand(product.id)}
                  >
                    {expandedProducts[product.id] ? 'View Less' : 'View Full Specifications'}
                  </button>
                  <div className="action-links">
                    {product.actions.map((act, idx) => (
                      act.type === 'route' ? (
                        <Link
                          key={idx}
                          to={act.to}
                          className={`btn ${act.isPrimary ? 'btn-primary' : 'btn-secondary'}`}
                        >
                          {act.label}
                        </Link>
                      ) : (
                        <a
                          key={idx}
                          href={act.url}
                          className={`btn ${act.isPrimary ? 'btn-primary' : 'btn-secondary'}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => {
                            if (act.confirmMessage && !window.confirm(act.confirmMessage)) {
                              e.preventDefault();
                            }
                          }}
                        >
                          {act.label}
                        </a>
                      )
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>




      {lightboxData.isOpen && (() => {
        const activeProduct = products.find(p => p.id === lightboxData.productId);
        const currentImage = activeProduct?.images[lightboxData.imageIndex];
        if (!currentImage) return null;

        return (
          <div className="image-lightbox-overlay" onClick={() => setLightboxData({ isOpen: false, productId: null, imageIndex: 0 })}>
            <div className="image-lightbox-content" onClick={(e) => e.stopPropagation()}>
              <button className="image-lightbox-close" onClick={() => setLightboxData({ isOpen: false, productId: null, imageIndex: 0 })}>×</button>

              {lightboxData.imageIndex > 0 && (
                <button className="image-lightbox-nav prev" onClick={handlePrevImage} aria-label="Previous Image">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="15 18 9 12 15 6"></polyline>
                  </svg>
                </button>
              )}

              <img src={currentImage} alt="Expanded Screenshot" className="lightbox-img" />

              {lightboxData.imageIndex < activeProduct.images.length - 1 && (
                <button className="image-lightbox-nav next" onClick={handleNextImage} aria-label="Next Image">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="9 18 15 12 9 6"></polyline>
                  </svg>
                </button>
              )}

              <div className="lightbox-counter">
                {lightboxData.imageIndex + 1} / {activeProduct.images.length}
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
};

export default Product;
