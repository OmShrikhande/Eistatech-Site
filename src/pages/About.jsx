import { useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import './About.css';

const journeyMilestones = [
  {
    id: '2024',
    chapter: 'Chapter 01',
    period: '2024',
    shortLabel: '2024 · Spark',
    tag: 'R&D & Prototypes',
    icon: '⚡',
    title: 'Beginning with Hardware & Automation Prototypes',
    description:
      'Started experimenting with embedded IoT systems, microcontroller automation, and small hardware–software prototypes — laying the engineering foundation for real-world problem solving.',
    highlights: ['IoT Prototypes', 'Embedded Hardware', 'Automation R&D'],
  },
  {
    id: '2025',
    chapter: 'Chapter 02',
    period: '2025',
    shortLabel: '2025 · Foundation',
    tag: 'Company Established',
    icon: '🚀',
    title: 'Foundation & Expansion into Enterprise Tech',
    description:
      'Eistatech was established in Nagpur to build scalable automation platforms — expanding into full-stack software engineering, IoT Bus Tracking systems, and AI/ML integration.',
    highlights: ['IoT Bus Tracking', 'AI/ML Integration', 'Full-Stack Systems'],
  },
  {
    id: 'early-2026',
    chapter: 'Chapter 03',
    period: 'Early 2026',
    shortLabel: 'Early 2026 · GeoPunch',
    tag: 'Flagship SaaS Launch',
    icon: '📍',
    title: 'GeoPunch Smart Workforce Software Launch',
    description:
      'Launched GeoPunch, our flagship geo-fencing SaaS product for location-verified employee attendance, live selfie verification, field task tracking, and workforce analytics.',
    highlights: ['Geo-Fencing Attendance', 'Android · iOS · Web', 'Workforce Analytics'],
    linkTo: '/product',
    linkLabel: 'Explore GeoPunch',
  },
  {
    id: 'june-2026',
    chapter: 'Chapter 04',
    period: 'June 2026',
    shortLabel: 'June 2026 · STEM Labs',
    tag: 'Education Impact',
    icon: '🎓',
    title: 'IoT & Robotics STEM Subject in Schools',
    description:
      'Introduced practical IoT and Robotics as a structured STEM subject inside school academic curriculums, setting up turnkey labs and empowering 500+ young innovators.',
    highlights: ['500+ Students Trained', 'Turnkey School Labs', 'Arduino & ESP32 Kits'],
    linkTo: '/services',
    linkLabel: 'View STEM Program',
  },
  {
    id: '2026-inc',
    chapter: 'Chapter 05',
    period: '2026',
    shortLabel: '2026 · Pvt. Ltd.',
    tag: 'Major Milestone',
    icon: '🏛️',
    title: 'Incorporated as Eistatech Private Limited',
    description:
      'Officially attained Private Limited corporate status as Eistatech Private Limited — scaling operations into healthcare ERP with Parikshan HMS (trusted by Rainbow Medinova Diagnostic Services) and enterprise AI automation.',
    highlights: ['Eistatech Private Limited', 'Parikshan HMS & LIMS', 'Enterprise Scale'],
    isMajor: true,
    linkTo: '/portfolio',
    linkLabel: 'See Case Studies',
  },
];

const coreValues = [
  {
    num: '01',
    title: 'Innovation',
    description: 'Practical AI, IoT, and cloud engineering built for real operational impact.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
      </svg>
    ),
  },
  {
    num: '02',
    title: 'Collaboration',
    description: 'Long-term partnerships with hospitals, schools, and growing enterprises.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    num: '03',
    title: 'Excellence',
    description: 'Clinical-grade LIMS precision and resilient, production-tested deployments.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    ),
  },
  {
    num: '04',
    title: 'Sustainability',
    description: 'Paperless digital workflows and future-ready STEM education programs.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
  },
];

const About = () => {
  const [activeChapterId, setActiveChapterId] = useState('2026-inc');

  const handleSelectChapter = (id, shouldScroll = false) => {
    setActiveChapterId(id);
    if (shouldScroll) {
      const target = document.getElementById(`journey-step-${id}`);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  };

  return (
    <div className="about-page">
      <SEO pageKey="about" />

      {/* Minimal Animated Hero Stage */}
      <section className="about-stage-hero">
        <div className="about-hero-backdrop" aria-hidden="true">
          <div className="about-hero-glow about-hero-glow-left"></div>
          <div className="about-hero-glow about-hero-glow-right"></div>
          <div className="about-hero-grid"></div>
        </div>
        <div className="container about-hero-minimal">
          <span className="about-kicker about-anim-kicker">ABOUT US · EST. 2024 · NAGPUR, INDIA</span>
          <h1 className="about-brand-display about-anim-title">EISTATECH</h1>
          <div className="about-brand-divider about-anim-divider" aria-hidden="true"></div>
          <p className="about-brand-fullform about-anim-fullform" aria-label="Evolution. Innovation. Smart. Transformation. Automation">
            <span><em>E</em>volution</span>
            <span className="ff-dot" aria-hidden="true">.</span>
            <span><em>I</em>nnovation</span>
            <span className="ff-dot" aria-hidden="true">.</span>
            <span><em>S</em>mart</span>
            <span className="ff-dot" aria-hidden="true">.</span>
            <span><em>T</em>ransformation</span>
            <span className="ff-dot" aria-hidden="true">.</span>
            <span><em>A</em>utomation</span>
          </p>
          <a href="#company-journey" className="about-scroll-cue about-anim-cue">
            <span>Explore Our Journey</span>
            <span className="cue-arrow" aria-hidden="true">↓</span>
          </a>
        </div>
      </section>

      {/* Compact Corporate Overview: Mission, Vision, Story & Values */}
      <section className="about-overview-section">
        <div className="container">
          {/* Architectural Mission & Vision Split */}
          <div className="about-mv-split fade-in-up">
            <div className="mv-split-col">
              <div className="mv-split-eyebrow">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <circle cx="12" cy="12" r="4" />
                </svg>
                <span>01 · OUR MISSION</span>
              </div>
              <h2>Intelligent Automation at Scale</h2>
              <p>
                Streamlining healthcare, enterprise operations, and education through reliable software, IoT, and AI systems built for measurable accuracy.
              </p>
            </div>

            <div className="mv-split-col">
              <div className="mv-split-eyebrow">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
                <span>02 · OUR VISION</span>
              </div>
              <h2>Connected, Future-Ready Industries</h2>
              <p>
                Becoming a trusted technology partner in enterprise ERP, workforce automation, and practical school STEM labs across India and beyond.
              </p>
            </div>
          </div>

          {/* Compact Company Story + Inline Metrics Strip */}
          <div className="about-story-compact fade-in-up">
            <div className="story-compact-main">
              <span className="story-compact-label">WHO WE ARE</span>
              <h2>Built in Nagpur. Engineered for Real-World Scale.</h2>
              <p>
                <strong>Eistatech Private Limited</strong> (<em>Evolution . Innovation . Smart . Transformation . Automation</em>) bridges traditional workflows and modern engineering — delivering <Link to="/product">Parikshan HMS</Link>, <Link to="/product">GeoPunch</Link>, and <Link to="/services">IoT, AI &amp; School Robotics labs</Link> with measurable outcomes.
              </p>
            </div>

            <div className="story-kpi-strip" aria-label="Company Metrics">
              <div className="kpi-cell">
                <strong>4+</strong>
                <span>Years R&amp;D</span>
              </div>
              <div className="kpi-cell">
                <strong>50+</strong>
                <span>Team &amp; Mentors</span>
              </div>
              <div className="kpi-cell">
                <strong>15+</strong>
                <span>Software Systems</span>
              </div>
              <div className="kpi-cell">
                <strong>500+</strong>
                <span>STEM Students</span>
              </div>
            </div>
          </div>

          {/* Minimal 4-Column Core Values Strip */}
          <div className="about-values-compact fade-in-up">
            {coreValues.map((val) => (
              <div key={val.num} className="value-compact-item">
                <div className="value-compact-top">
                  <span className="value-compact-icon" aria-hidden="true">{val.icon}</span>
                  <span className="value-compact-num">{val.num}</span>
                </div>
                <h3>{val.title}</h3>
                <p>{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Aesthetic Company Journey */}
      <section id="company-journey" className="about-journey-section section">
        <div className="container">
          <div className="journey-header text-center fade-in-up">
            <span className="about-section-kicker">COMPANY EVOLUTION</span>
            <h2>Our Journey</h2>
            <p>
              Every milestone reflects our progression from early embedded R&amp;D to an incorporated enterprise technology firm.
            </p>
          </div>

          {/* Interactive Chapter Stepper */}
          <div className="journey-stepper fade-in-up" role="tablist" aria-label="Company Journey Chapters">
            <div className="journey-stepper-line" aria-hidden="true"></div>
            {journeyMilestones.map((item, idx) => {
              const isActive = activeChapterId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`stepper-node ${isActive ? 'active' : ''} ${item.isMajor ? 'major' : ''}`}
                  onClick={() => handleSelectChapter(item.id, true)}
                >
                  <span className="stepper-dot">{idx + 1}</span>
                  <span className="stepper-label">{item.shortLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Glowing Alternating Company Roadmap */}
          <div className="journey-roadmap">
            <div className="journey-spine" aria-hidden="true"></div>

            {journeyMilestones.map((item, index) => {
              const isActive = activeChapterId === item.id;
              const sideClass = index % 2 === 0 ? 'left' : 'right';

              return (
                <article
                  key={item.id}
                  id={`journey-step-${item.id}`}
                  className={`journey-step ${sideClass} ${isActive ? 'is-active' : ''} ${item.isMajor ? 'is-major' : ''} fade-in-up`}
                  onClick={() => handleSelectChapter(item.id, false)}
                >
                  <div className="journey-node" aria-hidden="true">
                    <span className="journey-node-icon">{item.icon}</span>
                  </div>

                  <div className="journey-connector" aria-hidden="true"></div>

                  <div className="journey-card">
                    <div className="journey-card-meta">
                      <span className="journey-chapter">{item.chapter}</span>
                      <span className="journey-period">{item.period}</span>
                      <span className={`journey-tag ${item.isMajor ? 'major-tag' : ''}`}>
                        {item.isMajor ? '🎉 ' : ''}
                        {item.tag}
                      </span>
                    </div>

                    <h3>{item.title}</h3>
                    <p>{item.description}</p>

                    <div className="journey-chips">
                      {item.highlights.map((chip) => (
                        <span key={chip} className="journey-chip">
                          {chip}
                        </span>
                      ))}
                    </div>

                    {item.linkTo && (
                      <div className="journey-card-footer">
                        <Link
                          to={item.linkTo}
                          className="journey-link"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {item.linkLabel} →
                        </Link>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="about-cta-section section">
        <div className="container">
          <div className="about-cta-box fade-in-up">
            <div>
              <span className="about-section-kicker">BUILD WITH US</span>
              <h2>Ready to Partner with Eistatech?</h2>
              <p>
                Whether you need Parikshan HMS for your diagnostic center, GeoPunch for your workforce, or an IoT &amp; Robotics lab for your school — let&apos;s build together.
              </p>
            </div>
            <div className="about-cta-buttons">
              <Link to="/contact" className="btn btn-primary">
                Schedule a Consultation
              </Link>
              <Link to="/portfolio" className="btn btn-secondary">
                View Case Studies
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
