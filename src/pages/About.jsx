import { useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import birdLogo from '../assets/bird_logo.png';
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
    icon: '🚀',
    title: 'Innovation',
    description:
      'We constantly push boundaries and embrace emerging technologies in AI, IoT, and cloud engineering to deliver forward-thinking solutions.',
  },
  {
    num: '02',
    icon: '🤝',
    title: 'Collaboration',
    description:
      'We build lasting partnerships with hospitals, schools, and enterprises — working side-by-side to solve real operational bottlenecks.',
  },
  {
    num: '03',
    icon: '💡',
    title: 'Excellence',
    description:
      'From clinical-grade LIMS accuracy to resilient hardware deployments, we engineer every system for reliability and measurable impact.',
  },
  {
    num: '04',
    icon: '🌍',
    title: 'Sustainability',
    description:
      'We design paperless, resource-efficient digital workflows and future-ready STEM programs that create long-term value.',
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

      {/* Elevated Hero Identity Stage */}
      <section className="about-stage-hero">
        <div className="about-hero-backdrop" aria-hidden="true">
          <div className="about-hero-glow"></div>
          <div className="about-hero-grid"></div>
        </div>
        <div className="container about-hero-inner">
          <div className="about-hero-copy">
            <span className="about-kicker">EST. 2024 · NAGPUR, MAHARASHTRA</span>
            <h1>About Eistatech Pvt. Ltd.</h1>
            <p className="about-hero-subtitle">
              Pioneering Enterprise Software, Healthcare HMS, IoT, AI/ML &amp; School STEM Robotics from Nagpur, India — turning bold prototypes into production-grade technology.
            </p>
            <div className="about-hero-actions">
              <a href="#company-journey" className="btn btn-primary about-hero-btn">
                Explore Our Journey
              </a>
              <Link to="/product" className="btn btn-secondary about-hero-btn">
                Flagship Products
              </Link>
              <Link to="/contact" className="about-text-link">
                Talk to Our Team →
              </Link>
            </div>
          </div>

          <div className="about-identity-card">
            <div className="identity-card-header">
              <img src={birdLogo} alt="Eistatech Private Limited Mark" className="identity-logo" />
              <div>
                <div className="identity-title">Eistatech Private Limited</div>
                <div className="identity-status">
                  <span className="status-pulse"></span>
                  Incorporated Technology Enterprise
                </div>
              </div>
            </div>
            <div className="identity-divider"></div>
            <div className="identity-meta-grid">
              <div className="identity-meta-item">
                <span className="meta-label">Headquarters</span>
                <strong>Nagpur, India</strong>
              </div>
              <div className="identity-meta-item">
                <span className="meta-label">Flagship Platforms</span>
                <strong>Parikshan HMS · GeoPunch</strong>
              </div>
            </div>
            <div className="identity-fullform-box">
              <span className="meta-label">EISTATECH Full Form</span>
              <strong>Evolution Innovation in Smart Technology and Automation</strong>
            </div>
            <div className="identity-domain-chips">
              <span>Healthcare ERP</span>
              <span>Workforce SaaS</span>
              <span>IoT &amp; AI/ML</span>
              <span>School STEM Labs</span>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Bento */}
      <section className="about-mv-section section">
        <div className="container">
          <div className="about-section-heading fade-in-up">
            <span className="about-section-kicker">PURPOSE &amp; DIRECTION</span>
            <h2>Driven by Mission, Guided by Vision</h2>
          </div>
          <div className="about-mv-grid">
            <div className="about-mv-card mv-mission fade-in-up">
              <div className="mv-card-top">
                <div className="about-mv-icon">🎯</div>
                <span className="mv-tag">Our Mission</span>
              </div>
              <h3>Streamline Industries Through Intelligent Automation</h3>
              <p>
                To revolutionize healthcare, enterprises, and education through innovative software and automation technologies — streamlining operations, boosting accuracy, and driving sustainable growth.
              </p>
              <div className="mv-pillars">
                <span>Operational Precision</span>
                <span>Scalable Engineering</span>
              </div>
            </div>

            <div className="about-mv-card mv-vision fade-in-up">
              <div className="mv-card-top">
                <div className="about-mv-icon">🔮</div>
                <span className="mv-tag">Our Vision</span>
              </div>
              <h3>Empowering an Automated, Connected Future</h3>
              <p>
                To become a trusted global leader in enterprise software, AI/ML, IoT automation, and hands-on STEM education — empowering organizations and young innovators to achieve their full potential.
              </p>
              <div className="mv-pillars">
                <span>Future-Ready Tech</span>
                <span>Youth Innovation</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story & Impact Metrics */}
      <section className="about-story-section section">
        <div className="container">
          <div className="about-story-grid">
            <div className="about-story-card fade-in-up">
              <span className="about-section-kicker">OUR STORY &amp; MEANING</span>
              <h2>From Hardware Prototypes to Enterprise Scale</h2>
              <div className="eistatech-fullform-card">
                <span className="fullform-badge">What Does EISTATECH Stand For?</span>
                <p className="fullform-statement">
                  <strong>EISTATECH</strong> stands for{' '}
                  <strong>Evolution Innovation in Smart Technology and Automation</strong>.
                </p>
                <div className="fullform-breakdown" aria-label="EISTATECH Acronym Breakdown">
                  <span><em>E</em>volution</span>
                  <span><em>I</em>nnovation in</span>
                  <span><em>S</em>mart</span>
                  <span><em>T</em>echnology</span>
                  <span><em>A</em>nd Automation</span>
                </div>
              </div>
              <p>
                Founded in Nagpur, Maharashtra, <strong>Eistatech Private Limited</strong> (<em>Evolution Innovation in Smart Technology and Automation</em>) emerged from a vision to bridge the gap between traditional workflows and modern technology. From <Link to="/product">Parikshan Hospital &amp; Diagnostic Management ERP</Link> and <Link to="/product">GeoPunch workforce attendance software</Link> to <Link to="/services">IoT, AI automation, and School Robotics STEM labs</Link>, our solutions redefine how organizations operate.
              </p>
              <p>
                Starting with a focused team of engineers and builders, we have evolved into an enterprise-ready technology company combining deep software architecture, embedded hardware, and artificial intelligence with a commitment to measurable real-world outcomes.
              </p>
              <div className="story-highlight-note">
                <span className="note-dot"></span>
                Powering clinical diagnostics at Rainbow Medinova &amp; training 500+ students across partner schools.
              </div>
            </div>

            <div className="about-stats-grid fade-in-up">
              <div className="about-stat-tile">
                <div className="about-stat-number">4+</div>
                <div className="about-stat-label">Years R&amp;D Experience</div>
              </div>
              <div className="about-stat-tile">
                <div className="about-stat-number">50+</div>
                <div className="about-stat-label">Team &amp; Mentors</div>
              </div>
              <div className="about-stat-tile">
                <div className="about-stat-number">15+</div>
                <div className="about-stat-label">Custom Software Projects</div>
              </div>
              <div className="about-stat-tile accent-tile">
                <div className="about-stat-number">500+</div>
                <div className="about-stat-label">School STEM Students</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="about-values-section section">
        <div className="container">
          <div className="about-section-heading text-center fade-in-up">
            <span className="about-section-kicker">WHAT DEFINES US</span>
            <h2>Our Core Values</h2>
          </div>
          <div className="about-values-grid">
            {coreValues.map((val) => (
              <div key={val.num} className="about-value-card fade-in-up">
                <div className="value-card-head">
                  <div className="about-value-icon">{val.icon}</div>
                  <span className="value-num">{val.num}</span>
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
