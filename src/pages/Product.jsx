import { useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import './Product.css';

const ProductPreviewMockup = ({ id }) => {
  if (id === 'hotel-management') {
    return (
      <div className="ui-mockup-card mockup-amber">
        <div className="mockup-topbar">
          <span className="mockup-dots"><i></i><i></i><i></i></span>
          <span className="mockup-title">Hotel ERP · Front Desk &amp; Rooms</span>
          <span className="mockup-status-pill">Live</span>
        </div>
        <div className="mockup-kpi-row">
          <div className="mockup-kpi"><span>Occupancy</span><strong>86%</strong></div>
          <div className="mockup-kpi"><span>Check-Ins</span><strong>24</strong></div>
          <div className="mockup-kpi"><span>Dining POS</span><strong>₹68.4K</strong></div>
        </div>
        <div className="mockup-room-grid">
          <div className="room-tile occupied">101 · Booked</div>
          <div className="room-tile occupied">102 · Booked</div>
          <div className="room-tile free">103 · Ready</div>
          <div className="room-tile clean">104 · Clean</div>
          <div className="room-tile occupied">201 · Suite</div>
          <div className="room-tile free">202 · Ready</div>
        </div>
      </div>
    );
  }

  if (id === 'drishti-ai') {
    return (
      <div className="ui-mockup-card mockup-cyan">
        <div className="mockup-topbar">
          <span className="mockup-dots"><i></i><i></i><i></i></span>
          <span className="mockup-title">Drishti AI · Vision &amp; Cam HUD</span>
          <span className="mockup-status-pill live-red">AI Active</span>
        </div>
        <div className="mockup-cam-stage">
          <div className="cam-box cam-vehicle">
            <span className="cam-label">Vehicle #142 · Gate A</span>
          </div>
          <div className="cam-box cam-ad">
            <span className="cam-label">Ad Dwell: 8.4s · 31 Views</span>
          </div>
          <div className="cam-box cam-home">
            <span className="cam-label">Home Perimeter · Secure</span>
          </div>
        </div>
        <div className="mockup-kpi-row">
          <div className="mockup-kpi"><span>Vehicles</span><strong>1,284</strong></div>
          <div className="mockup-kpi"><span>Ad Reach</span><strong>4.6K</strong></div>
          <div className="mockup-kpi"><span>Alerts</span><strong>0 Breaches</strong></div>
        </div>
      </div>
    );
  }

  if (id === 'viscous') {
    return (
      <div className="ui-mockup-card mockup-emerald">
        <div className="mockup-topbar">
          <span className="mockup-dots"><i></i><i></i><i></i></span>
          <span className="mockup-title">Viscous · Fleet &amp; School Bus GPS</span>
          <span className="mockup-status-pill">Tracking</span>
        </div>
        <div className="mockup-map-stage">
          <svg viewBox="0 0 260 90" className="mockup-route-svg" aria-hidden="true">
            <path d="M18 70 Q 75 18, 130 52 T 242 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeDasharray="5 4" />
            <circle cx="18" cy="70" r="5" fill="#10b981" />
            <circle cx="130" cy="52" r="6" fill="#0a74ee" />
            <circle cx="242" cy="24" r="5" fill="#f59e0b" />
          </svg>
          <div className="map-alert-toast">Parent Alert: School Bus #04 arriving in 4 mins</div>
        </div>
        <div className="mockup-kpi-row">
          <div className="mockup-kpi"><span>Active Fleet</span><strong>38</strong></div>
          <div className="mockup-kpi"><span>On-Time</span><strong>99.2%</strong></div>
          <div className="mockup-kpi"><span>Speed Alerts</span><strong>Live</strong></div>
        </div>
      </div>
    );
  }

  if (id === 'master-inventory') {
    return (
      <div className="ui-mockup-card mockup-indigo">
        <div className="mockup-topbar">
          <span className="mockup-dots"><i></i><i></i><i></i></span>
          <span className="mockup-title">Master Inventory · Multi-Warehouse</span>
          <span className="mockup-status-pill">Synced</span>
        </div>
        <div className="mockup-inv-list">
          <div className="inv-row">
            <span>SKU-1042 · Barcode Batch</span>
            <div className="inv-bar"><i style={{ width: '84%' }}></i></div>
            <strong>420</strong>
          </div>
          <div className="inv-row">
            <span>SKU-2088 · Warehouse B</span>
            <div className="inv-bar"><i style={{ width: '58%' }}></i></div>
            <strong>195</strong>
          </div>
          <div className="inv-row low">
            <span>SKU-3015 · Reorder Soon</span>
            <div className="inv-bar warn"><i style={{ width: '22%' }}></i></div>
            <strong>14</strong>
          </div>
        </div>
        <div className="mockup-kpi-row">
          <div className="mockup-kpi"><span>SKUs</span><strong>3,450</strong></div>
          <div className="mockup-kpi"><span>Godowns</span><strong>6 Sites</strong></div>
          <div className="mockup-kpi"><span>GST Sync</span><strong>Auto</strong></div>
        </div>
      </div>
    );
  }

  return null;
};

const Product = () => {
  const [expandedProducts, setExpandedProducts] = useState({});
  const [showAllImages, setShowAllImages] = useState({});
  const [lightboxData, setLightboxData] = useState({ isOpen: false, productId: null, imageIndex: 0 });

  const toggleExpand = (id) => {
    setExpandedProducts((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const toggleShowAllImages = (id) => {
    setShowAllImages((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const products = [
    {
      id: 'parikshan',
      name: 'Parikshan — Hospital & Diagnostic Management ERP',
      tagline: 'Comprehensive Pathology, Radiology & Multi-Specialty Clinical ERP.',
      logo: '/Gallery/parikshan_logo.jpg',
      shortDesc:
        'Parikshan is an enterprise-grade Hospital and Diagnostic Management Software (HMS & LIS) engineered by Eistatech. It unifies clinical sample management, automated test reporting, patient billing, doctor referral analytics, and administrative governance in one robust platform.',
      fullDesc:
        'Built for high-volume diagnostic centers, laboratories, and multi-specialty hospitals, Parikshan eliminates manual paperwork and accelerates turnaround time for critical medical results. It features intelligent role-based access for reception staff, lab technicians, pathologists, and administrators, guaranteeing NABH-standard compliance, automated billing calculations, and reliable doctor commission tracking.',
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
      ],
      previewMedia: {
        type: 'image',
        src: '/Gallery/parikshan_dashboard.jpg',
        title: 'Parikshan Diagnostic Management Dashboard',
      },
      images: ['/Gallery/parikshan_dashboard.jpg'],
      actions: [
        { label: 'Request Live Demo', type: 'route', to: '/contact', isPrimary: true },
        { label: 'Healthcare Consultation', type: 'route', to: '/contact', isPrimary: false },
      ],
    },
    {
      id: 'geopunch',
      name: 'GeoPunch — Smart Geo-Fencing Attendance System',
      tagline: 'Accurate. Secure. Location-Verified Attendance for Modern Workforces.',
      logo: '/Gallery/GeoPunch.png',
      shortDesc:
        'GeoPunch is a SaaS-based attendance and workforce management system that uses advanced geo-fencing technology to ensure employees can mark attendance only from approved locations.',
      fullDesc:
        'Designed for organizations with field staff, remote teams, and multi-site operations, GeoPunch eliminates proxy attendance and provides real-time visibility into workforce activity. It gives managers total control over where and when work begins, ensuring accountability and streamlining payroll processing.',
      features: [
        'Geo-fencing based attendance (location-verified check-in)',
        'Live selfie verification to prevent proxy punching',
        'On-demand presence check (inside / outside workplace)',
        'Offline attendance with automatic sync',
        'Task assignment & field visit tracking',
        'Start / End visit monitoring with location capture',
        'Geo-tagged photo proof of work completion',
        'Fake GPS & proxy attendance prevention',
        'Daily, monthly & payroll-ready reports',
        'Multi-location workforce & powerful admin dashboard',
        'Works on Android, iOS & Web — no extra hardware required',
      ],
      previewMedia: {
        type: 'video',
        src: 'https://www.youtube.com/embed/JpO2kFFgqFQ',
        title: 'GeoPunch Demo Video',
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
        '/web4.jpeg',
      ],
      actions: [
        {
          label: 'Try Now',
          type: 'external',
          url: 'https://geopuncheistatech.netlify.app/',
          confirmMessage: 'You are being redirected to the GeoPunch website. Do you want to continue?',
          isPrimary: true,
        },
        {
          label: 'Install App',
          type: 'external',
          url: 'https://play.google.com/store/apps/details?id=in.geopunch.attendance',
          isPrimary: false,
        },
      ],
    },
    {
      id: 'hotel-management',
      name: 'Hotel Management Suite — Hospitality & Property ERP',
      tagline: 'Room Reservations, Front Desk, Housekeeping & POS Billing Unified.',
      iconSvg: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-4h6v4M9 10h.01M15 10h.01M9 14h.01M15 14h.01" />
        </svg>
      ),
      shortDesc:
        'An end-to-end Hotel & Resort Management platform engineered to automate front-desk bookings, room availability, housekeeping workflows, restaurant POS orders, and GST guest billing.',
      fullDesc:
        'Designed for boutique hotels, business resorts, and multi-property hospitality chains, our Hotel Management Suite replaces manual registers with a live visual room grid. Managers get real-time occupancy insights, automated check-in/check-out invoices, room-service KOT routing, and corporate/OTA rate management in one clean dashboard.',
      features: [
        'Visual Front-Desk Room Grid (Booked, Occupied, Housekeeping, Ready)',
        'Fast Guest Check-In / Check-Out with ID Verification & Digital Folios',
        'Restaurant & Room-Service POS with Kitchen Order Ticket (KOT) Sync',
        'Automated GST Tax Invoicing, Split Folios & Corporate Billing',
        'Housekeeping Task Assignment & Instant Room Status Updates',
        'Dynamic Seasonal Tariffs, Discount Approvals & Package Management',
        'Night Audit, Daily Cash/UPI/Card Settlement & Revenue Analytics',
        'Multi-Property Role-Based Admin & Staff Permissions',
      ],
      actions: [
        { label: 'Request Hotel Demo', type: 'route', to: '/contact', isPrimary: true },
        { label: 'Discuss Custom Setup', type: 'route', to: '/services', isPrimary: false },
      ],
    },
    {
      id: 'drishti-ai',
      name: 'Drishti AI — Smart Surveillance, Vehicle Counting & Ad Analytics',
      tagline: 'Computer-Vision Camera Intelligence for Security, Traffic & Advertising.',
      iconSvg: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      ),
      shortDesc:
        'Drishti AI transforms ordinary CCTV and edge cameras into intelligent vision sensors — powering Smart Home security alerts, real-time vehicle counting & gate monitoring, and billboard/retail advertising analytics.',
      fullDesc:
        'Built with deep-learning computer vision models tuned for Indian lighting and real-world environments, Drishti AI runs smoothly on edge hardware or cloud servers. Homeowners and gated communities get instant intrusion alerts, parking/campus admins get automated vehicle counts and entry logs, and advertising agencies measure exact viewer impressions and dwell time.',
      features: [
        'Smart Home & Perimeter Security: Instant human intrusion & zone-breach alerts',
        'Automated Vehicle Counting Camera: Two-wheeler, car & heavy-vehicle classification',
        'Advertising Analysis Camera: Audience gaze, dwell time & footfall impression metrics',
        'Entry/Exit Gate Monitoring & Peak-Hour Traffic Density Heatmaps',
        'Real-Time Live Multi-Camera Dashboard with Snapshot Event Logs',
        'Privacy-Conscious Edge Inference with Low-Bandwidth Cloud Alerts',
        'Automated Daily/Weekly CSV & PDF Analytics Reports for Ad Campaigns',
        'Seamless Integration with Existing IP / RTSP CCTV Cameras',
      ],
      actions: [
        { label: 'Request Drishti AI Demo', type: 'route', to: '/contact', isPrimary: true },
        { label: 'Explore AI Services', type: 'route', to: '/services', isPrimary: false },
      ],
    },
    {
      id: 'viscous',
      name: 'Viscous — Smart Vehicle & Fleet Tracker (Schools & Enterprises)',
      tagline: 'Live GPS Telemetry, Parent Bus Notifications & Fleet Intelligence.',
      iconSvg: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="6" width="15" height="10" rx="2" />
          <path d="M17 9h3l2 3v4h-5V9z" />
          <circle cx="6.5" cy="17.5" r="2" />
          <circle cx="18.5" cy="17.5" r="2" />
        </svg>
      ),
      shortDesc:
        'Viscous is an IoT-powered vehicle and fleet tracking platform built for schools and private companies — sending instant bus arrival notifications to parents while giving organizations complete vehicle, route, and safety insights.',
      fullDesc:
        'Combining GPS/IoT hardware trackers with dedicated mobile apps and an enterprise control center, Viscous bridges safety and operational visibility. Parents receive automated alerts when the school bus approaches their stop or reaches campus, while fleet managers track live speed, route adherence, idle time, and trip history across all company vehicles.',
      features: [
        'Live School Bus Tracking & Automated Parent Pickup / Drop Notifications',
        'Instant Route Delay, Stop-Arrival & Campus Gate Alerts for Parents',
        'Enterprise Fleet Map with Real-Time Speed, Ignition & Idle Monitoring',
        'Complete Trip Playback, Distance Logs & Route Deviation Alerts',
        'Geofenced Zones for Schools, Warehouses, Client Sites & Fuel Stops',
        'Driver Assignment, Maintenance Reminders & Document Expiry Tracking',
        'Dedicated Mobile App for Parents & Transport Admins + Web Portal',
        'Fuel Efficiency & Daily Utilization Reports for Organizations',
      ],
      actions: [
        { label: 'Request Fleet Demo', type: 'route', to: '/contact', isPrimary: true },
        { label: 'School Transport Setup', type: 'route', to: '/contact', isPrimary: false },
      ],
    },
    {
      id: 'master-inventory',
      name: 'Master Inventory Manager — Multi-Warehouse Stock Control',
      tagline: 'Real-Time Stock Tracking, Barcode Workflows & Automated Procurement.',
      iconSvg: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 8l-9-5-9 5v8l9 5 9-5V8z" />
          <path d="M3.3 7l8.7 5 8.7-5M12 22V12" />
        </svg>
      ),
      shortDesc:
        'Master Inventory Manager gives distributors, clinics, retailers, and manufacturers total control over stock across multiple warehouses — featuring barcode scanning, batch tracking, low-stock alerts, and GST-ready purchase workflows.',
      fullDesc:
        'Stop losing revenue to stockouts, expired batches, or mismatched spreadsheets. Master Inventory Manager synchronizes inward/outward stock movements across godowns and retail counters in real time, automates vendor purchase orders, and generates audit-ready valuation reports in one click.',
      features: [
        'Centralized Multi-Warehouse & Branch Stock Visibility in Real Time',
        'Barcode / QR Item Scanning for Rapid Inward & Dispatch Audits',
        'Automated Low-Stock, Reorder-Level & Batch Expiry Alerts',
        'Purchase Order (PO), GRN & Supplier Ledger Management',
        'Inter-Godown Stock Transfers with Approval & Transit Logs',
        'Serial / Batch-Number Traceability & Return/Damage Tracking',
        'GST-Ready Sales/Purchase Sync & Exportable Audit Reports (PDF/Excel)',
        'Role-Based Access for Storekeepers, Managers & Finance Teams',
      ],
      actions: [
        { label: 'Request Inventory Demo', type: 'route', to: '/contact', isPrimary: true },
        { label: 'Custom ERP Inquiry', type: 'route', to: '/services', isPrimary: false },
      ],
    },
  ];

  const handlePrevImage = (e) => {
    e.stopPropagation();
    const activeProduct = products.find((p) => p.id === lightboxData.productId);
    if (!activeProduct || !activeProduct.images || lightboxData.imageIndex === 0) return;
    setLightboxData((prev) => ({
      ...prev,
      imageIndex: prev.imageIndex - 1,
    }));
  };

  const handleNextImage = (e) => {
    e.stopPropagation();
    const activeProduct = products.find((p) => p.id === lightboxData.productId);
    if (!activeProduct || !activeProduct.images || lightboxData.imageIndex === activeProduct.images.length - 1) return;
    setLightboxData((prev) => ({
      ...prev,
      imageIndex: prev.imageIndex + 1,
    }));
  };

  return (
    <div className="product-page">
      <SEO pageKey="product" />

      {/* Compact Products Top Bar */}
      <section className="products-compact-header">
        <div className="container">
          <div className="products-header-inner">
            <div className="products-header-copy">
              <h1>Our Products</h1>
              <p>Parikshan HMS, GeoPunch, Hotel Management, Drishti AI, Viscous &amp; Master Inventory.</p>
            </div>
            <Link to="/contact" className="btn btn-primary products-demo-btn">
              Request Product Demo
            </Link>
          </div>
        </div>
      </section>

      <div className="products-quick-jump-wrap">
        <div className="products-quick-jump" aria-label="Jump to product">
          {products.map((prod, idx) => (
            <a key={prod.id} href={`#product-${prod.id}`} className="quick-jump-pill">
              <span>0{idx + 1}</span>
              {prod.name.split(' — ')[0]}
            </a>
          ))}
        </div>
      </div>

      {/* Clean Left-Rail Ladder Showcase */}
      <div className="products-container products-ladder">
        {products.map((product, index) => (
          <div
            key={product.id}
            id={`product-${product.id}`}
            className="ladder-step-row fade-in-up animate"
          >
            {/* Ladder Rail & Rung Marker */}
            <div className="ladder-rail-col" aria-hidden="true">
              <div className="ladder-step-badge">0{index + 1}</div>
              <div className="ladder-rung-line"></div>
            </div>

            <div className="product-card">
              <div className="product-card-content">
                <div className="product-summary-grid">
                  <div className="product-info-left">
                    <div className="product-item-header">
                      {product.logo ? (
                        <img src={product.logo} alt={`${product.name} Logo`} className="product-item-logo" />
                      ) : (
                        <div className="product-item-icon-box" aria-hidden="true">
                          {product.iconSvg}
                        </div>
                      )}
                      <div>
                        <h2 className="product-item-name">{product.name}</h2>
                        <p className="product-item-tagline">{product.tagline}</p>
                      </div>
                    </div>

                    <div className="product-short-description">
                      <p>{product.shortDesc}</p>
                    </div>

                    <div className="product-card-actions">
                      <button
                        type="button"
                        className="view-more-btn"
                        onClick={() => toggleExpand(product.id)}
                      >
                        {expandedProducts[product.id] ? 'View Less' : 'View More'}
                      </button>
                      <div className="action-links">
                        {product.actions.map((act, idx) =>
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
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Visual UI Preview Column */}
                  <div className="product-summary-media">
                    {product.id === 'parikshan' ? (
                      <div
                        className="summary-single-preview"
                        onClick={() => setLightboxData({ isOpen: true, productId: product.id, imageIndex: 0 })}
                        title="Click to zoom dashboard preview"
                      >
                        <img
                          src="/Gallery/parikshan_dashboard.jpg"
                          alt="Parikshan HMS & Diagnostic ERP Dashboard Preview"
                          loading="lazy"
                        />
                        <span className="summary-preview-tag">Dashboard Preview · Click to zoom</span>
                      </div>
                    ) : product.id === 'geopunch' ? (
                      <div className="summary-collage-preview">
                        <div
                          className="collage-main-shot"
                          onClick={() => setLightboxData({ isOpen: true, productId: product.id, imageIndex: 10 })}
                          title="Click to zoom GeoPunch Web Dashboard"
                        >
                          <img src="/web1.jpeg" alt="GeoPunch Admin Web Dashboard" loading="lazy" />
                          <span className="summary-preview-tag">Web &amp; Mobile Preview</span>
                        </div>
                        <div className="collage-mobile-row">
                          <div
                            className="collage-mobile-shot"
                            onClick={() => setLightboxData({ isOpen: true, productId: product.id, imageIndex: 0 })}
                            title="Click to zoom GeoPunch Mobile App"
                          >
                            <img src="/App1.jpeg" alt="GeoPunch Mobile App Screen 1" loading="lazy" />
                          </div>
                          <div
                            className="collage-mobile-shot"
                            onClick={() => setLightboxData({ isOpen: true, productId: product.id, imageIndex: 1 })}
                            title="Click to zoom GeoPunch Attendance Screen"
                          >
                            <img src="/App2.jpeg" alt="GeoPunch Mobile App Screen 2" loading="lazy" />
                          </div>
                        </div>
                      </div>
                    ) : (
                      <ProductPreviewMockup id={product.id} />
                    )}
                  </div>
                </div>

                {expandedProducts[product.id] && (
                  <div className="product-expanded-content">
                    <p className="product-full-description">{product.fullDesc}</p>
                    <div
                      className={`product-features-video-section ${
                        !product.previewMedia ? 'features-only-layout' : ''
                      }`}
                    >
                      <div className="product-features-box">
                        <h3>Key Modules &amp; Enterprise Capabilities</h3>
                        <ul className="product-features-list">
                          {product.features.map((feature, idx) => (
                            <li key={idx}>{feature}</li>
                          ))}
                        </ul>
                      </div>
                      {product.previewMedia && (
                        <div className="product-video-frame">
                          {product.previewMedia.type === 'video' ? (
                            <iframe
                              width="100%"
                              height="100%"
                              src={product.previewMedia.src}
                              title={product.previewMedia.title || 'Product Demo'}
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
                                src={product.previewMedia.src || product.images[0]}
                                alt={product.previewMedia.title || product.name}
                                className="product-preview-cover"
                              />
                              <div className="preview-overlay-tag">🔍 Click to Expand Live Preview</div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    {product.images && product.images.length > 0 && (
                      <div className="product-gallery-section">
                        <h3>System &amp; Dashboard Preview</h3>
                        <div className="product-gallery-grid">
                          {(showAllImages[product.id] ? product.images : product.images.slice(0, 4)).map(
                            (imgSrc, idx) => {
                              const isWeb =
                                imgSrc.toLowerCase().includes('web') ||
                                imgSrc.toLowerCase().includes('parikshan') ||
                                imgSrc.toLowerCase().includes('dashboard');
                              return (
                                <div
                                  key={idx}
                                  className={`gallery-img-wrapper ${isWeb ? 'web-frame' : 'mobile-frame'}`}
                                  onClick={() =>
                                    setLightboxData({ isOpen: true, productId: product.id, imageIndex: idx })
                                  }
                                  title="Click to view full image"
                                >
                                  <img
                                    src={imgSrc}
                                    alt={`${product.name} screenshot ${idx + 1}`}
                                    className="gallery-img"
                                    loading="lazy"
                                  />
                                </div>
                              );
                            }
                          )}
                        </div>
                        {product.images.length > 4 && (
                          <div className="gallery-show-more-container">
                            <button
                              className="gallery-show-more-arrow"
                              onClick={() => toggleShowAllImages(product.id)}
                              title={showAllImages[product.id] ? 'Show Less' : 'Show All'}
                            >
                              {showAllImages[product.id] ? (
                                <svg
                                  width="32"
                                  height="32"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="2.5"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                >
                                  <polyline points="18 15 12 9 6 15"></polyline>
                                </svg>
                              ) : (
                                <svg
                                  width="32"
                                  height="32"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="2.5"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                >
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
              </div>
            </div>
          </div>
        ))}
      </div>

      {lightboxData.isOpen &&
        (() => {
          const activeProduct = products.find((p) => p.id === lightboxData.productId);
          const currentImage = activeProduct?.images?.[lightboxData.imageIndex];
          if (!currentImage) return null;

          return (
            <div
              className="image-lightbox-overlay"
              onClick={() => setLightboxData({ isOpen: false, productId: null, imageIndex: 0 })}
            >
              <div className="image-lightbox-content" onClick={(e) => e.stopPropagation()}>
                <button
                  className="image-lightbox-close"
                  onClick={() => setLightboxData({ isOpen: false, productId: null, imageIndex: 0 })}
                >
                  ×
                </button>

                {lightboxData.imageIndex > 0 && (
                  <button className="image-lightbox-nav prev" onClick={handlePrevImage} aria-label="Previous Image">
                    <svg
                      width="40"
                      height="40"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="15 18 9 12 15 6"></polyline>
                    </svg>
                  </button>
                )}

                <img src={currentImage} alt="Expanded Screenshot" className="lightbox-img" />

                {lightboxData.imageIndex < activeProduct.images.length - 1 && (
                  <button className="image-lightbox-nav next" onClick={handleNextImage} aria-label="Next Image">
                    <svg
                      width="40"
                      height="40"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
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
