import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import './Team.css';
import kuldeepImg from '../assets/kuldeep-studio.png';
import omImg from '../assets/om-studio.jpg';
import atharvaImg from '../assets/atharva-studio.jpg';

const CULTURE_PILLARS = [
  {
    num: '01',
    title: 'Production Over Prototypes',
    image: '/projects/parikshan_hms.png',
    imageAlt: 'Parikshan HMS production enterprise healthcare dashboard built by Eistatech',
    description:
      'We do not stop at slide decks or lab demos. Every platform — from clinical LIMS to AI camera pipelines — is engineered for 99.9% uptime, data integrity, and real daily traffic.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
  },
  {
    num: '02',
    title: 'Hardware-to-Cloud Ownership',
    image: '/projects/NAZAR_%20Smart%20Visual%20Analytics%20for%20Cities.png',
    imageAlt: 'Embedded AI hardware enclosure and visual analytics architecture engineered in-house',
    description:
      'Embedded firmware, mobile apps, PostgreSQL backends, and cloud dashboards are built in-house under one team — eliminating multi-vendor handoffs and slow issue resolution.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <rect x="9" y="9" width="6" height="6" />
        <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3" />
      </svg>
    ),
  },
  {
    num: '03',
    title: 'Field-First Engineering',
    image: '/Gallery/image2.jpeg',
    imageAlt: 'Eistatech engineer testing live IoT sensors and software dashboards in the field',
    description:
      'Our engineers shadow pathology technicians, fleet coordinators, hotel front desks, and classroom teachers directly so software adapts to real operational speed.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 3" />
      </svg>
    ),
  },
  {
    num: '04',
    title: 'Building Builders Through STEM',
    image: '/Gallery/school_robotics.png',
    imageAlt: 'Students building IoT robotics projects in an Eistatech School STEM Lab',
    description:
      'We translate industrial IoT, microcontrollers, and robotics stacks into structured school curricula — equipping 500+ students with practical engineering habits early.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 10l-10-5L2 10l10 5 10-5z" />
        <path d="M6 12v5c3 3 9 3 12 0v-5" />
      </svg>
    ),
  },
];

const Team = () => {
  const teamMembers = [
    {
      id: 1,
      name: 'K.D Tiwari',
      role: 'CEO & Founder',
      companyTitle: 'Eistatech Private Limited',
      image: kuldeepImg,
      imageClass: 'member-image--cutout',
      website: 'https://portfolio-x5gb.vercel.app/',
      websiteTitle: 'Executive Profile',
      email: 'kdkuldeeptiwari26@gmail.com',
    },
    {
      id: 2,
      name: 'Om Shrikhande',
      role: 'Chief Technology Officer (CTO)',
      companyTitle: 'Eistatech Private Limited',
      image: omImg,
      website: 'https://omshrikhande.netlify.app',
      websiteTitle: 'Executive Profile',
      email: 'omshrikhande73@gmail.com',
    },
    {
      id: 3,
      name: 'Atharva',
      role: 'Chief Financial Officer (CFO)',
      companyTitle: 'Eistatech Private Limited',
      image: atharvaImg,
      website: 'https://carbona1.github.io/personalbranding/',
      websiteTitle: 'Executive Profile',
      email: 'atharva.chavhan1@gmail.com',
    },
  ];

  return (
    <div className="team">
      <SEO pageKey="team" />

      {/* Compact Consistent Top Bar */}
      <section className="team-compact-header">
        <div className="container">
          <div className="team-header-inner">
            <div>
              <h1>Leadership Team</h1>
              <p>The executive leadership guiding engineering, operations, and growth at Eistatech Private Limited.</p>
            </div>
            <Link to="/partners" className="btn btn-primary team-header-btn">
              Partner or Invest
            </Link>
          </div>
        </div>
      </section>

      {/* Executive Team Cards */}
      <section className="team-section">
        <div className="container">
          <div className="team-grid">
            {teamMembers.map((member) => (
              <article key={member.id} className="team-member-card fade-in-up animate">
                <div className={`member-image${member.imageClass ? ` ${member.imageClass}` : ''}`}>
                  <img
                    src={member.image}
                    alt={`${member.name} — ${member.role} at Eistatech`}
                    loading="lazy"
                  />
                </div>
                <div className="member-content">
                  <div className="member-identity">
                    <h3>{member.name}</h3>
                    <p className="member-role">{member.role}</p>
                    <span className="member-company">{member.companyTitle}</span>
                  </div>
                  <div className="member-actions">
                    {member.website && (
                      <a
                        href={member.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="member-action-btn"
                        title={member.websiteTitle}
                        aria-label={`${member.name} ${member.websiteTitle}`}
                      >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                          <polyline points="15 3 21 3 21 9" />
                          <line x1="10" y1="14" x2="21" y2="3" />
                        </svg>
                        <span>Profile</span>
                      </a>
                    )}
                    <a
                      href={`mailto:${member.email}`}
                      className="member-action-btn"
                      title={`Email ${member.name}`}
                      aria-label={`Email ${member.name}`}
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect x="2" y="4" width="20" height="16" rx="2" />
                        <polyline points="22 6 12 13 2 6" />
                      </svg>
                      <span>Email</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Operating Culture — Engineering & Execution Principles */}
      <section className="culture-section">
        <div className="container">
          <div className="culture-header fade-in-up animate">
            <span className="team-kicker">How We Operate</span>
            <h2>Engineering &amp; Operating Culture</h2>
            <p>Practical principles that govern every product release, client deployment, and lab partnership.</p>
          </div>

          <div className="culture-grid">
            {CULTURE_PILLARS.map((item) => (
              <div key={item.num} className="culture-item fade-in-up animate">
                <div className="culture-media">
                  <img src={item.image} alt={item.imageAlt} loading="lazy" />
                  <span className="culture-media-num">{item.num}</span>
                </div>
                <div className="culture-item-body">
                  <div className="culture-item-top">
                    <div className="culture-icon-box" aria-hidden="true">
                      {item.icon}
                    </div>
                    <h3>{item.title}</h3>
                  </div>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Compact Careers / Collaboration CTA */}
      <section className="join-us">
        <div className="container">
          <div className="team-cta-card fade-in-up animate">
            <div>
              <h2>Build With Eistatech</h2>
              <p>
                Interested in joining our engineering team, partnering on deployments, or backing our product roadmap?
              </p>
            </div>
            <div className="team-cta-actions">
              <Link to="/contact" className="btn btn-primary">
                Contact Leadership
              </Link>
              <Link to="/partners" className="btn btn-secondary">
                Partners &amp; Investors
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Team;
