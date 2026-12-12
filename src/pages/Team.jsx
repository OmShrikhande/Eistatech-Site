import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import './Team.css';
import kuldeepImg from '../assets/Kuldeep.png';
import atharvaImg from '../assets/Atharva.png';
import omImg from '../assets/om.png';

const Team = () => {
  const teamMembers = [
    {
      id: 1,
      name: 'K.D Tiwari',
      role: 'CEO & Founder',
      image: kuldeepImg,
      imgStyle: { objectPosition: 'center' },
      bio: 'Visionary leader with 2+ years in tech innovation. Expert in strategic planning and business development.',
      skills: ['Leadership', 'Strategy', 'Business Development'],
      website: 'https://www.linkedin.com/in/kuldeep-tiwari-959a3028a',
      websiteTitle: 'LinkedIn',
      email: 'kdkuldeeptiwari26@gmail.com'
    },
    {
      id: 2,
      name: 'Om Shrikhande',
      role: 'Chief Technology Officer (CTO)',
      image: omImg,
      bio: 'Leading technological innovation, product development, and digital transformation.',
      skills: ['React', 'Node.js', 'Python', 'AI/ML'],
      website: 'https://omshrikhande.netlify.app',
      websiteTitle: 'Portfolio',
      email: 'omshrikhande73@gmail.com'
    },
    {
      id: 3,
      name: 'Atharva',
      role: 'Chief Financial Officer (CFO)',
      image: atharvaImg,
      bio: 'Driving financial strategy, budgeting, and sustainable business growth.',
      skills: ['Content Creation', 'Digital Marketing', 'SEO', 'Branding'],
      website: 'https://carbona1.github.io/personalbranding/',
      websiteTitle: 'Profile',
      email: 'atharva.chavhan1@gmail.com'
    },
  ];

  return (
    <div className="team">
      <SEO pageKey="team" />
      <section className="team-hero parallax-bg">
        <div className="container">
          <div className="hero-content fade-in-up">
            <h1>Meet Our Leadership Team</h1>
            <p className="hero-subtitle">Passionate innovators driving enterprise software, IoT, AI, and STEM automation at Eistatech</p>
          </div>
        </div>
      </section>

      <section className="team-section section">
        <div className="container">
          <div className="section-intro fade-in-up">
            <h2>Our Expert Team</h2>
            <p>A diverse group of talented professionals united by a shared passion for innovation and excellence in software, IoT, and automation technology.</p>
          </div>

          <div className="team-grid">
            {teamMembers.map(member => (
              <div key={member.id} className="team-member-card fade-in-up">
                <div className="member-image">
                  <img src={member.image} alt={`${member.name} — ${member.role} at Eistatech`} style={member.imgStyle || {}} loading="lazy" />
                  <div className="member-overlay">
                    <div className="member-links">
                      {member.website && (
                        <a
                          href={member.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="social-link"
                          title={member.websiteTitle || 'Profile'}
                          aria-label={`${member.name} ${member.websiteTitle || 'Profile'}`}
                        >
                          <span>💼</span>
                        </a>
                      )}
                      <a
                        href={`mailto:${member.email}`}
                        className="social-link"
                        title="Email"
                        aria-label={`Email ${member.name}`}
                      >
                        <span>✉️</span>
                      </a>
                    </div>
                  </div>
                </div>
                <div className="member-content">
                  <h3>{member.name}</h3>
                  <p className="member-role">{member.role}</p>
                  <p className="member-bio">{member.bio}</p>
                  <div className="member-skills">
                    {member.skills.map((skill, index) => (
                      <span key={index} className="skill-tag">{skill}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="culture-section section">
        <div className="container">
          <h2 className="text-center">Our Culture</h2>
          <div className="culture-grid">
            <div className="culture-item fade-in-up">
              <div className="culture-icon">🚀</div>
              <h3>Innovation First</h3>
              <p>We encourage creative thinking and bold ideas that push the boundaries of what&apos;s possible in automation.</p>
            </div>
            <div className="culture-item fade-in-up">
              <div className="culture-icon">🤝</div>
              <h3>Collaboration</h3>
              <p>Teamwork is at our core. We believe that the best solutions come from diverse perspectives working together.</p>
            </div>
            <div className="culture-item fade-in-up">
              <div className="culture-icon">📈</div>
              <h3>Growth Mindset</h3>
              <p>Continuous learning and professional development are essential to our success and innovation.</p>
            </div>
            <div className="culture-item fade-in-up">
              <div className="culture-icon">🎯</div>
              <h3>Impact Driven</h3>
              <p>Every project we undertake aims to create meaningful, lasting positive impact for our clients and society.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="join-us section">
        <div className="container text-center">
          <h2>Join Our Team</h2>
          <p>Are you passionate about automation, AI, and software innovation? We&apos;d love to hear from you.</p>
          <Link to="/contact" className="btn btn-primary">Apply or Inquire</Link>
        </div>
      </section>
    </div>
  );
};

export default Team;
