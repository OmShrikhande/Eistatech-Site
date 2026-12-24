import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import emailjs from 'emailjs-com';
import SEO from '../components/SEO';
import './Services.css';

const CATEGORIES = [
  { id: 'all', label: 'All Services (9)' },
  { id: 'software', label: 'Software & Healthcare' },
  { id: 'ai-iot', label: 'AI, IoT & Drones' },
  { id: 'education', label: 'STEM & Training' },
];

const SERVICES_DATA = [
  {
    id: 'healthcare-it',
    number: '01',
    category: 'software',
    domainTag: 'Healthcare ERP',
    accent: 'emerald',
    featuredBadge: 'Flagship',
    title: 'Healthcare IT & Hospital ERP (HMS / LIMS)',
    summary:
      'Clinical software for hospitals & pathology labs — creators of Parikshan HMS powering Rainbow Medinova.',
    tags: ['Parikshan HMS', 'Pathology LIMS', 'NABH PDFs'],
    deliverables: [
      'Pathology LIMS with sample barcodes & verification',
      'Radiology reporting templates & instant NABH PDFs',
      'OPD/IPD billing, token queues & GST invoicing',
      'Doctor referral commission & cash register audits',
    ],
    proof: 'Flutter Desktop · PostgreSQL · Live at Rainbow Medinova',
    learnMoreTo: '/product',
    learnMoreLabel: 'Explore Parikshan',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="4" />
        <path d="M12 7v10M7 12h10" />
      </svg>
    ),
  },
  {
    id: 'custom-software',
    number: '02',
    category: 'software',
    domainTag: 'Product Engineering',
    accent: 'blue',
    title: 'Custom Software & SaaS Apps',
    summary:
      'Web portals, mobile apps, and cloud SaaS — including GeoPunch, our GPS geo-fencing attendance platform.',
    tags: ['Web & Mobile', 'GeoPunch SaaS', 'REST APIs'],
    deliverables: [
      'Android & iOS apps with offline sync & geo-fencing',
      'Custom business ERPs & multi-branch admin portals',
      'Secure REST APIs, payments & WhatsApp/SMS alerts',
      'Multi-tenant cloud SaaS built for fast rollout',
    ],
    proof: 'React · Flutter · Node.js · PostgreSQL · 15+ Projects',
    learnMoreTo: '/product',
    learnMoreLabel: 'View Products',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
        <line x1="14" y1="4" x2="10" y2="20" />
      </svg>
    ),
  },
  {
    id: 'iot-integration',
    number: '03',
    category: 'ai-iot',
    domainTag: 'Connected Systems',
    accent: 'cyan',
    title: 'IoT Integration & Smart Automation',
    summary:
      'Connected sensors, PLC controllers, and cloud telemetry to monitor assets and automate operations.',
    tags: ['ESP32 & PLC', 'Live Telemetry', 'Smart Buildings'],
    deliverables: [
      'Custom ESP32 & industrial sensor hardware nodes',
      'Factory PLC automation & smart HVAC/energy controls',
      'Real-time MQTT dashboards & automated alerts',
      'Predictive maintenance to cut machine downtime',
    ],
    proof: 'ESP32 · PLC · MQTT · Industrial & Building IoT',
    learnMoreTo: '/product',
    learnMoreLabel: 'Explore Viscous & IoT',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a8 8 0 0 0 0-6M4.6 9a8 8 0 0 0 0 6" />
        <path d="M16.5 17.5a5 5 0 0 0 0-11M7.5 6.5a5 5 0 0 0 0 11" />
      </svg>
    ),
  },
  {
    id: 'machine-learning',
    number: '04',
    category: 'ai-iot',
    domainTag: 'AI & Vision',
    accent: 'indigo',
    title: 'Machine Learning & Computer Vision',
    summary:
      'Custom AI models for visual inspection, forecasting, anomaly detection, and workflow automation.',
    tags: ['Computer Vision', 'Predictive ML', 'RPA Bots'],
    deliverables: [
      'Camera vision for defect & object detection',
      'Demand forecasting & failure-prediction models',
      'Document OCR & RPA bots eliminating manual entry',
      'Cloud & edge MLOps deployment pipelines',
    ],
    proof: 'Python · TensorFlow · OpenCV · Edge Inference',
    learnMoreTo: '/product',
    learnMoreLabel: 'Explore Drishti AI',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <rect x="9" y="9" width="6" height="6" />
        <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3" />
      </svg>
    ),
  },
  {
    id: 'data-analytics',
    number: '05',
    category: 'ai-iot',
    domainTag: 'Business Intelligence',
    accent: 'violet',
    title: 'Data Analytics & BI Dashboards',
    summary:
      'Turn operational, clinical, and sales data into live executive dashboards and automated reports.',
    tags: ['Live BI', 'ETL Pipelines', 'KPI Alerts'],
    deliverables: [
      'Real-time KPI dashboards for revenue & inventory',
      'Automated SQL & IoT data consolidation pipelines',
      'Anomaly alerts for stockouts or revenue leakage',
      'One-click scheduled PDF & Excel audit exports',
    ],
    proof: 'Power BI · Python · SQL Warehousing',
    learnMoreTo: '/product',
    learnMoreLabel: 'See Analytics Suite',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 3v18h18" />
        <path d="M7 15l4-4 4 3 5-6" />
      </svg>
    ),
  },
  {
    id: 'drone-development',
    number: '06',
    category: 'ai-iot',
    domainTag: 'Aerial Robotics',
    accent: 'amber',
    title: 'Autonomous Drone Development',
    summary:
      'Intelligent drones combining flight controllers, IoT sensors, and AI vision for inspection & mapping.',
    tags: ['Autonomous Flight', 'AI Vision', 'Prototyping'],
    deliverables: [
      'Custom drone prototyping & payload integration',
      'GPS waypoint navigation for automated inspection',
      'Onboard AI object & anomaly detection',
      'Long-range telemetry & ground-control dashboards',
    ],
    proof: 'Flight Systems · Embedded AI · IoT Telemetry',
    learnMoreTo: '/contact',
    learnMoreLabel: 'Discuss Drone Tech',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="5" cy="6" r="2.5" />
        <circle cx="19" cy="6" r="2.5" />
        <circle cx="5" cy="18" r="2.5" />
        <circle cx="19" cy="18" r="2.5" />
        <path d="M7 8l3.5 3.5M17 8l-3.5 3.5M7 16l3.5-3.5M17 16l-3.5-3.5" />
        <rect x="10" y="10" width="4" height="4" rx="1" />
      </svg>
    ),
  },
  {
    id: 'cybersecurity',
    number: '07',
    category: 'software',
    domainTag: 'Security & Compliance',
    accent: 'rose',
    title: 'Cybersecurity & Cloud Protection',
    summary:
      'Defense-in-depth protection for web apps, clinical databases, and connected IoT device networks.',
    tags: ['App Hardening', 'RBAC Audits', 'IoT Security'],
    deliverables: [
      'Web, API & cloud vulnerability audits (OWASP)',
      'Role-based access control & tamper-proof audit logs',
      'Secure IoT firmware & encrypted TLS/VPN tunnels',
      'Automated backups & disaster recovery planning',
    ],
    proof: 'Zero-Trust Auth · Audit Trails · Encrypted Cloud',
    learnMoreTo: '/contact',
    learnMoreLabel: 'Security Review',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
  {
    id: 'school-stem',
    number: '08',
    category: 'education',
    domainTag: 'STEM Education',
    accent: 'gold',
    featuredBadge: 'In Schools',
    title: 'School IoT & Robotics STEM Curriculum',
    summary:
      'Embedding IoT & Robotics into school timetables with turnkey labs, hardware kits, and mentors.',
    tags: ['Turnkey Labs', 'Arduino & ESP32', '500+ Students'],
    deliverables: [
      'Grade-wise academic syllabus & practical workbooks',
      'Plug-and-play Arduino, ESP32 & robotics student kits',
      'Complete school Innovation Lab setup & tooling',
      'Year-round trainers & STEM competition mentoring',
    ],
    proof: '500+ Students Trained · Turnkey School Labs',
    learnMoreTo: '#stem-spotlight',
    learnMoreLabel: 'See Lab Program',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 10l-10-5L2 10l10 5 10-5z" />
        <path d="M6 12v5c3 3 9 3 12 0v-5" />
      </svg>
    ),
  },
  {
    id: 'workshops-training',
    number: '09',
    category: 'education',
    domainTag: 'Talent & Bootcamps',
    accent: 'teal',
    title: 'Workshops & Industry Training',
    summary:
      'Practical engineering bootcamps, college workshops, and live internships in software, AI & IoT.',
    tags: ['Internships', 'IoT Bootcamps', 'Mentorship'],
    deliverables: [
      'Hands-on Web, Flutter, IoT, AI/ML & Robotics bootcamps',
      'Capstone builds shipping working prototypes & code',
      'Live engineering internships at Eistatech Nagpur',
      'Faculty enablement for modern engineering labs',
    ],
    proof: 'Nagpur Innovation Center · Practical Mentorship',
    learnMoreTo: '/contact',
    learnMoreLabel: 'Book Workshop',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 18h6M10 22h4" />
        <path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.1V18h6v-1.2c0-.8.4-1.6 1-2.1A7 7 0 0 0 12 2z" />
      </svg>
    ),
  },
];

const SOFTWARE_WORKFLOW = [
  {
    step: '01',
    title: 'Idea & Scope Call',
    desc: 'Free 30-min technical discussion to map workflows, user roles, and realistic timelines.',
  },
  {
    step: '02',
    title: 'UI Wireframes & Schema',
    desc: 'Clear screen flows and PostgreSQL/API architecture reviewed before development begins.',
  },
  {
    step: '03',
    title: 'Agile Build & QA',
    desc: 'Iterative builds with weekly demos, role-based security checks, and automated testing.',
  },
  {
    step: '04',
    title: 'Deploy & Support',
    desc: 'Cloud or on-premise rollout, team onboarding, and ongoing updates as you scale.',
  },
];

const Services = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeCardId, setActiveCardId] = useState(null);

  // Service Request Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('Custom Software & SaaS Apps');
  const [requestForm, setRequestForm] = useState({
    name: '',
    organization: '',
    email: '',
    phone: '',
    message: '',
  });
  const [sending, setSending] = useState(false);
  const [sendSuccess, setSendSuccess] = useState(false);
  const [sendError, setSendError] = useState('');

  useEffect(() => {
    emailjs.init('Im_R2DL7YUIGuXvfb');
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && modalOpen) {
        setModalOpen(false);
      }
    };
    if (modalOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [modalOpen]);

  const openRequestModal = (serviceTitle = 'Custom Software & SaaS Apps') => {
    setSelectedService(serviceTitle);
    setSendSuccess(false);
    setSendError('');
    setModalOpen(true);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setRequestForm((prev) => ({ ...prev, [name]: value }));
    setSendError('');
  };

  const handleRequestSubmit = async (e) => {
    e.preventDefault();
    if (!requestForm.name.trim()) return setSendError('Please enter your full name.');
    if (!requestForm.organization.trim()) return setSendError('Please enter your company, hospital, or school name.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(requestForm.email)) return setSendError('Please enter a valid email address.');
    if (!/^\d{10,}$/.test(requestForm.phone.replace(/\D/g, ''))) return setSendError('Please enter a valid 10+ digit phone number.');
    if (!requestForm.message.trim()) return setSendError('Please describe your requirement or question.');

    setSending(true);
    setSendError('');

    try {
      await emailjs.send('service_uosijpr', 'template_wcwmnel', {
        to_email: 'eistatechofficial@gmail.com',
        from_name: requestForm.name,
        from_email: requestForm.email,
        organization: requestForm.organization,
        phone: requestForm.phone,
        service_type: selectedService,
        message: `[Service Request: ${selectedService}]\n\n${requestForm.message}`,
      });

      setSendSuccess(true);
      setSending(false);
      setRequestForm({
        name: '',
        organization: '',
        email: '',
        phone: '',
        message: '',
      });
    } catch (err) {
      console.error('EmailJS Error:', err);
      setSending(false);
      setSendError(
        `Could not send right now (${err?.text || err?.message || 'network issue'}). Please email us directly at eistatechofficial@gmail.com.`
      );
    }
  };

  const filteredServices =
    activeCategory === 'all'
      ? SERVICES_DATA
      : SERVICES_DATA.filter((service) => service.category === activeCategory);

  const handleCardToggle = (id) => {
    setActiveCardId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="services">
      <SEO pageKey="services" />

      {/* Compact Direct Services Top Bar */}
      <section className="services-top-bar">
        <div className="container">
          <div className="top-bar-inner">
            <div className="top-bar-copy">
              <h1>Our Services</h1>
              <p>Custom Software, Healthcare ERPs, IoT Automation, AI/Drones &amp; School Robotics Labs.</p>
            </div>
            <button
              type="button"
              className="btn btn-primary request-service-btn"
              onClick={() => openRequestModal('Custom Software & SaaS Apps')}
            >
              Request a Service
            </button>
          </div>
        </div>
      </section>

      {/* Compact Services Explorer with Hover Reveal */}
      <section id="services-explorer" className="services-main">
        <div className="container">
          <div className="services-toolbar">
            <div className="category-tabs" role="tablist" aria-label="Filter services by domain">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat.id}
                  className={`category-tab ${activeCategory === cat.id ? 'active' : ''}`}
                  onClick={() => {
                    setActiveCategory(cat.id);
                    setActiveCardId(null);
                  }}
                >
                  {cat.label}
                </button>
              ))}
            </div>
            <div className="hover-hint-pill">
              <span className="hint-dot"></span>
              Hover any service to see what we do &amp; request it
            </div>
          </div>

          <div className="services-grid">
            {filteredServices.map((service) => {
              const isActive = activeCardId === service.id;
              return (
                <article
                  key={service.id}
                  tabIndex={0}
                  className={`service-card accent-${service.accent} ${isActive ? 'is-active' : ''}`}
                  onClick={() => handleCardToggle(service.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleCardToggle(service.id);
                    }
                  }}
                >
                  <div className="service-card-top">
                    <div className="service-icon-box" aria-hidden="true">
                      {service.icon}
                    </div>
                    <div className="service-meta-right">
                      {service.featuredBadge && (
                        <span className="service-featured-pill">{service.featuredBadge}</span>
                      )}
                      <span className="service-index">{service.number}</span>
                    </div>
                  </div>

                  <div className="service-domain-label">{service.domainTag}</div>
                  <h2 className="service-title">{service.title}</h2>
                  <p className="service-summary">{service.summary}</p>

                  <div className="service-tags">
                    {service.tags.map((tag) => (
                      <span key={tag} className="service-tag">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="service-front-footer">
                    <span className="hover-cue">Hover for deliverables</span>
                    <button
                      type="button"
                      className="inline-request-link"
                      onClick={(e) => {
                        e.stopPropagation();
                        openRequestModal(service.title);
                      }}
                    >
                      Request →
                    </button>
                  </div>

                  {/* Elevated Hover Overlay — takes zero height at rest so cards stay compact */}
                  <div className="service-hover-panel">
                    <div className="hover-panel-top">
                      <span className="hover-panel-kicker">What We Do · {service.domainTag}</span>
                      <span className="hover-panel-num">{service.number}</span>
                    </div>
                    <h3 className="hover-panel-title">{service.title}</h3>
                    <ul className="hover-deliverables">
                      {service.deliverables.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    <div className="hover-proof">{service.proof}</div>
                    <div className="hover-panel-actions">
                      <button
                        type="button"
                        className="hover-request-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          openRequestModal(service.title);
                        }}
                      >
                        Request This Service
                      </button>
                      {service.learnMoreTo.startsWith('#') ? (
                        <a
                          href={service.learnMoreTo}
                          className="hover-cta-link"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {service.learnMoreLabel} →
                        </a>
                      ) : (
                        <Link
                          to={service.learnMoreTo}
                          className="hover-cta-link"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {service.learnMoreLabel} →
                        </Link>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Custom Software Engineering & Discussion Section */}
          <div id="custom-software-discussion" className="software-discussion-showcase fade-in-up">
            <div className="software-discussion-grid">
              <div className="software-discussion-info">
                <span className="section-kicker">Custom Software · 15+ Projects Delivered</span>
                <h2>Custom Software Discussion &amp; What We Build</h2>
                <p>
                  Have a business workflow, SaaS idea, or legacy process that needs custom software? Start with a direct technical discussion with our Nagpur engineering team — we turn requirements into production web, mobile, and desktop systems.
                </p>
                <ul className="software-whatwedo-list">
                  <li>
                    <strong>Requirement &amp; Architecture Discussion:</strong> We break down your user roles, data flows, integrations, and budget before writing code.
                  </li>
                  <li>
                    <strong>Web, Mobile &amp; Desktop Apps:</strong> React portals, Flutter Android/iOS/Desktop suites, and Node.js or Python backends.
                  </li>
                  <li>
                    <strong>APIs, Devices &amp; Automation:</strong> Payment gateways, WhatsApp/email alerts, biometric/IoT sync, and instant PDF/Excel reporting.
                  </li>
                  <li>
                    <strong>Security &amp; Long-Term Support:</strong> Role-based access, encrypted cloud/on-premise hosting, staff training, and feature upgrades.
                  </li>
                </ul>
                <div className="software-discussion-actions">
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => openRequestModal('Custom Software & SaaS Apps')}
                  >
                    Book Software Discussion
                  </button>
                  <Link to="/product" className="btn cta-secondary-btn">
                    See Live Software Products
                  </Link>
                </div>
              </div>

              <div className="software-workflow-cards">
                {SOFTWARE_WORKFLOW.map((item) => (
                  <div key={item.step} className="software-step-card">
                    <span className="software-step-num">{item.step}</span>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Detailed STEM Curriculum Breakdown */}
          <div id="stem-spotlight" className="stem-curriculum-showcase fade-in-up">
            <div className="stem-curriculum-header">
              <span className="section-kicker">School Partnership Spotlight</span>
              <h2>Bringing Robotics &amp; IoT into School Classrooms</h2>
              <p>Our structured curriculum equips school students with future-ready tech skills early in their academic journey.</p>
            </div>
            <div className="stem-grid">
              <div className="stem-pillar">
                <div className="pillar-num">01</div>
                <h4>Curriculum Alignment</h4>
                <p>Grade-appropriate syllabus, practical manuals, and interactive projects for middle and high schools.</p>
              </div>
              <div className="stem-pillar">
                <div className="pillar-num">02</div>
                <h4>Hands-on Hardware Kits</h4>
                <p>Plug-and-play microcontrollers, sensors, motors, and robotics chassis for every student team.</p>
              </div>
              <div className="stem-pillar">
                <div className="pillar-num">03</div>
                <h4>Robotics &amp; IoT Labs</h4>
                <p>Dedicated IoT &amp; Innovation Labs in partner schools with complete hardware &amp; software support.</p>
              </div>
              <div className="stem-pillar">
                <div className="pillar-num">04</div>
                <h4>Expos &amp; Competitions</h4>
                <p>Mentoring students to build working prototypes for state and national level STEM competitions.</p>
              </div>
            </div>

            <div className="stem-video-spotlight">
              <div className="spotlight-visual">
                <div className="spotlight-phone-frame">
                  <div className="spotlight-notch">
                    <span className="notch-speaker"></span>
                    <span className="notch-camera"></span>
                  </div>
                  <iframe
                    className="spotlight-iframe"
                    src="https://www.youtube.com/embed/e63d2O7oPJ0?rel=0&modestbranding=1"
                    title="Eistatech School Robotics & STEM Promotion"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  ></iframe>
                </div>
                <div className="spotlight-live-tag">
                  <span className="live-dot"></span> Live School Workshop
                </div>
              </div>
              <div className="spotlight-info">
                <span className="spotlight-badge">Video Demonstration</span>
                <h3>See How We Set Up Labs &amp; Train Students</h3>
                <p>
                  Watch our mentors and young innovators in action — from assembling circuits to coding microcontrollers and competing in robotics expos.
                </p>
                <div className="spotlight-checkmarks">
                  <div className="check-item">
                    <span className="check-icon">✓</span>
                    <div>
                      <strong>Turnkey Lab Setup:</strong> Dedicated hardware workbenches, component racks, and testing tools.
                    </div>
                  </div>
                  <div className="check-item">
                    <span className="check-icon">✓</span>
                    <div>
                      <strong>Dedicated Trainers:</strong> Certified robotics instructors providing year-round guidance.
                    </div>
                  </div>
                  <div className="check-item">
                    <span className="check-icon">✓</span>
                    <div>
                      <strong>Standard STEM Curriculum:</strong> Graded books, project manuals, and video resources.
                    </div>
                  </div>
                </div>
                <div className="spotlight-actions">
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => openRequestModal('School IoT & Robotics STEM Curriculum')}
                  >
                    Schedule School Demo &amp; Lab Setup
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Delivery Process */}
      <section className="process">
        <div className="container">
          <div className="process-header text-center fade-in-up">
            <span className="section-kicker">How We Deliver</span>
            <h2>From Discovery to Production</h2>
          </div>
          <div className="process-steps">
            <div className="process-step fade-in-up">
              <div className="step-number">01</div>
              <h3>Discovery</h3>
              <p>We map your workflows, hardware environment, and requirements before building.</p>
            </div>
            <div className="process-step fade-in-up">
              <div className="step-number">02</div>
              <h3>Architecture</h3>
              <p>Clear system design, UI prototypes, and hardware schematics with fixed milestones.</p>
            </div>
            <div className="process-step fade-in-up">
              <div className="step-number">03</div>
              <h3>Engineering</h3>
              <p>Full-stack software, embedded testing, and role-based security validation.</p>
            </div>
            <div className="process-step fade-in-up">
              <div className="step-number">04</div>
              <h3>Deployment</h3>
              <p>Smooth rollout, staff training, and ongoing support as your team scales.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Light CTA Bar */}
      <section className="services-cta">
        <div className="container">
          <div className="cta-clean-box">
            <div>
              <h2>Need a Custom Solution or Live Demo?</h2>
              <p>Select your domain and send your requirements directly to our Nagpur engineering team.</p>
            </div>
            <div className="cta-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => openRequestModal('Custom Software & SaaS Apps')}
              >
                Send Service Request
              </button>
              <Link to="/product" className="btn cta-secondary-btn">
                Explore Products
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Service Request Popup Modal (EmailJS -> eistatechofficial@gmail.com) */}
      {modalOpen && (
        <div
          className="service-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          onClick={() => setModalOpen(false)}
        >
          <div className="service-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="service-modal-header">
              <div>
                <span className="modal-kicker">Direct Inquiry · eistatechofficial@gmail.com</span>
                <h2 id="service-modal-title">Request a Service or Ask a Question</h2>
              </div>
              <button
                type="button"
                className="modal-close-btn"
                aria-label="Close modal"
                onClick={() => setModalOpen(false)}
              >
                ✕
              </button>
            </div>

            {sendSuccess ? (
              <div className="modal-success-state">
                <div className="success-badge-icon">✓</div>
                <h3>Request Sent Successfully!</h3>
                <p>
                  Thank you! Your inquiry for <strong>{selectedService}</strong> has been sent to{' '}
                  <strong>eistatechofficial@gmail.com</strong>. Our team will get back to you within 24–48 business hours.
                </p>
                <div className="modal-success-actions">
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => setModalOpen(false)}
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form className="service-modal-form" onSubmit={handleRequestSubmit}>
                <div className="modal-service-picker">
                  <label htmlFor="modal-service-select">Select Service Domain *</label>
                  <div className="modal-service-chips">
                    {SERVICES_DATA.map((svc) => (
                      <button
                        key={svc.id}
                        type="button"
                        className={`modal-chip ${selectedService === svc.title ? 'selected' : ''}`}
                        onClick={() => setSelectedService(svc.title)}
                      >
                        {svc.domainTag}
                      </button>
                    ))}
                    <button
                      type="button"
                      className={`modal-chip ${selectedService === 'Other / General Inquiry' ? 'selected' : ''}`}
                      onClick={() => setSelectedService('Other / General Inquiry')}
                    >
                      Other Inquiry
                    </button>
                  </div>
                  <select
                    id="modal-service-select"
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                  >
                    {SERVICES_DATA.map((svc) => (
                      <option key={svc.id} value={svc.title}>
                        {svc.title}
                      </option>
                    ))}
                    <option value="Other / General Inquiry">Other / General Inquiry</option>
                  </select>
                </div>

                {sendError && <div className="modal-error-banner">✗ {sendError}</div>}

                <div className="modal-form-grid">
                  <div className="modal-field">
                    <label htmlFor="req-name">Full Name *</label>
                    <input
                      id="req-name"
                      name="name"
                      type="text"
                      value={requestForm.name}
                      onChange={handleFormChange}
                      placeholder="Your name"
                      required
                    />
                  </div>
                  <div className="modal-field">
                    <label htmlFor="req-org">Organization / School / Hospital *</label>
                    <input
                      id="req-org"
                      name="organization"
                      type="text"
                      value={requestForm.organization}
                      onChange={handleFormChange}
                      placeholder="Company or institution name"
                      required
                    />
                  </div>
                  <div className="modal-field">
                    <label htmlFor="req-email">Email Address *</label>
                    <input
                      id="req-email"
                      name="email"
                      type="email"
                      value={requestForm.email}
                      onChange={handleFormChange}
                      placeholder="you@organization.com"
                      required
                    />
                  </div>
                  <div className="modal-field">
                    <label htmlFor="req-phone">Phone / WhatsApp *</label>
                    <input
                      id="req-phone"
                      name="phone"
                      type="tel"
                      value={requestForm.phone}
                      onChange={handleFormChange}
                      placeholder="+91 98765 43210"
                      required
                    />
                  </div>
                </div>

                <div className="modal-field">
                  <label htmlFor="req-message">Project Details / Questions *</label>
                  <textarea
                    id="req-message"
                    name="message"
                    rows="4"
                    value={requestForm.message}
                    onChange={handleFormChange}
                    placeholder={`Tell us what you want to build or ask about ${selectedService}...`}
                    required
                  ></textarea>
                </div>

                <div className="modal-submit-row">
                  <span className="modal-mail-note">
                    Sends directly to <strong>eistatechofficial@gmail.com</strong>
                  </span>
                  <div className="modal-btn-group">
                    <button
                      type="button"
                      className="btn modal-cancel-btn"
                      onClick={() => setModalOpen(false)}
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="btn btn-primary"
                      disabled={sending}
                    >
                      {sending ? 'Sending...' : 'Send Request'}
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Services;
