import { useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import './Home.css';

const Home = () => {
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [activeStemMedia, setActiveStemMedia] = useState('video');

  const videos = [
    '/Gallery/fish2.mp4',
    '/Gallery/fish.mp4',
    // '/Gallery/animal.mp4'
  ];

  const handleVideoEnd = () => {
    setCurrentVideoIndex((prevIndex) => (prevIndex + 1) % videos.length);
  };

  return (
    <div className="home">
      <SEO pageKey="home" />
      <section className="hero">
        <video 
          key={videos[currentVideoIndex]}
          autoPlay 
          muted 
          playsInline
          onEnded={handleVideoEnd}
          className="hero-video"
        >
          <source src={videos[currentVideoIndex]} type="video/mp4" />
        </video>
        <div className="container">
          <div className="hero-content fade-in-up">
            <div className="badge-wrapper">
              <Link to="/product" className="new-launch-badge healthcare-badge">
                <span className="badge-pulse pulse-emerald"></span>
                🏥 Strategic Partnership: Rainbow Medinova Diagnostic Center Powered by Parikshan HMS!
              </Link>
              <Link to="/services" className="new-launch-badge school-badge">
                <span className="badge-pulse pulse-gold"></span>
                🎓 Achievement: IoT & Robotics STEM Subject in Schools!
              </Link>
              <Link to="/product" className="new-launch-badge">
                <span className="badge-pulse"></span>
                ✨ New: Geopunch is Live!
              </Link>
            </div>
            <h1>Eistatech Pvt. Ltd. <br /> Enterprise Software, IoT, AI &amp; Automation Solutions</h1>
            <p>Eistatech Private Limited builds enterprise software including Parikshan Hospital &amp; Diagnostic Management ERP (HMS &amp; LIMS), GeoPunch geo-fencing attendance SaaS, smart IoT automation, AI/ML solutions, and hands-on School IoT &amp; Robotics STEM education across India.</p>
            <div className="hero-buttons">
              <Link to="/services" className="btn btn-primary">Explore Services</Link>
              <Link to="/product" className="btn btn-secondary">View Products</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Strategic Partners & Trusted Clients Ribbon */}
      <section className="partners-strip-section">
        <div className="container">
          <div className="partners-strip-wrapper fade-in-up">
            <span className="partners-strip-label">STRATEGIC PARTNERS & CLIENTS:</span>
            <div className="partners-list">
              <Link to="/product" className="partner-item active-partner">
                <span className="partner-icon">🏥</span>
                <div className="partner-details">
                  <strong>Rainbow Medinova Diagnostic Services</strong>
                  <small>Official Healthcare IT Partner · Parikshan HMS</small>
                </div>
              </Link>
              <Link to="/services" className="partner-item">
                <span className="partner-icon">🎓</span>
                <div className="partner-details">
                  <strong>Partner Schools & STEM Academies</strong>
                  <small>Academic IoT & Robotics Curriculum</small>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* School IoT & Robotics Achievement Section */}
      <section className="school-stem-section section">
        <div className="container">
          <div className="school-stem-card fade-in-up">
            <div className="school-stem-visual">
              <div className="stem-media-tabs">
                <button
                  type="button"
                  className={`stem-media-tab ${activeStemMedia === 'video' ? 'active' : ''}`}
                  onClick={() => setActiveStemMedia('video')}
                >
                  ▶ Watch Promo Video
                </button>
                <button
                  type="button"
                  className={`stem-media-tab ${activeStemMedia === 'photo' ? 'active' : ''}`}
                  onClick={() => setActiveStemMedia('photo')}
                >
                  📸 Classroom Photo
                </button>
              </div>

              {activeStemMedia === 'video' ? (
                <div className="stem-phone-wrapper">
                  <div className="stem-phone-frame">
                    <div className="stem-phone-notch">
                      <span className="notch-speaker"></span>
                      <span className="notch-camera"></span>
                    </div>
                    <iframe
                      className="stem-youtube-iframe"
                      src="https://www.youtube.com/embed/e63d2O7oPJ0?rel=0&modestbranding=1"
                      title="Eistatech School Robotics & STEM Promotion"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    ></iframe>
                  </div>
                  <div className="stem-phone-badge">
                    <span className="live-dot"></span> Live School Session
                  </div>
                </div>
              ) : (
                <div className="stem-image-frame">
                  <img src="/Gallery/school_robotics.png" alt="School students building IoT and robotics STEM projects with Eistatech kits" className="stem-image" loading="lazy" />
                  <div className="stem-floating-badge">
                    <span className="stem-icon">⚡</span> In-School Practical Curriculum
                  </div>
                </div>
              )}
            </div>
            <div className="school-stem-info">
              <div className="school-label">Major Achievement</div>
              <h2>Building the Next Generation of Tech Innovators</h2>
              <p>
               We help schools bring <strong>IoT, microcontrollers, electronics, coding, and robotics</strong> into their classrooms through structured curriculum, hands-on hardware kits, and practical project-based learning.
              </p>
              <ul className="school-highlights">
                <li>🤖 <strong>Hands-on Hardware Kits:</strong> Arduino, ESP32, sensors & motors tailored for school grade levels.</li>
                <li>📚 <strong>Structured School Syllabus:</strong> Interactive lessons integrated right into the academic curriculum.</li>
                <li>🏆 <strong>Future Tech Leaders:</strong> Preparing school students for national STEM and innovation expos.</li>
              </ul>
              <div className="school-actions">
                <Link to="/services" className="btn btn-primary">
                  <strong>View Training Program</strong>
                </Link>
                <button
                  className="btn btn-secondary-dark"
                  onClick={() => setActiveStemMedia(activeStemMedia === 'video' ? 'photo' : 'video')}
                >
                  {activeStemMedia === 'video' ? '📸 View Photo' : '▶ Watch Video'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Healthcare Enterprise Solution - Parikshan */}
      <section className="featured-product parikshan-featured-section section">
        <div className="container">
          <div className="product-showcase-card parikshan-showcase-card">
             <div className="product-info">
               <div className="product-label healthcare-badge-label">
                 🏥 Healthcare Enterprise Suite
               </div>
               <h2>Parikshan: Hospital & Diagnostic Management ERP</h2>
               <p>
                 Engineered to power <strong>Rainbow Medinova Diagnostic Services</strong>. An all-in-one clinical ERP unifying high-volume pathology testing, barcode sample workflows, radiology reporting, automated billing, and referral accounting with zero errors.
               </p>
               <ul className="product-highlights">
                 <li>✓ End-to-end Pathology LIMS & Sample Barcode Tracking</li>
                 <li>✓ Radiology & Multi-Modality Findings Reporting</li>
                 <li>✓ Instant NABH-Standard PDF Reports & Patient Histories</li>
                 <li>✓ Automated Billing, Concessions & Doctor Share Accounting</li>
               </ul>
               <div className="dual-action-buttons">
                 <Link to="/product" className="btn btn-primary pulse-btn">
                   Explore Parikshan HMS
                 </Link>
                 <Link to="/contact" className="btn btn-secondary-dark">
                   Request System Demo
                 </Link>
               </div>
             </div>
             <div className="product-visual">
               <Link to="/product" className="enterprise-preview-wrapper">
                 <div className="enterprise-preview-frame">
                   <img src="/Gallery/parikshan_dashboard.jpg" alt="Parikshan Hospital and Diagnostic Management ERP Dashboard for Rainbow Medinova" className="enterprise-preview-image" loading="lazy" />
                 </div>
                 <div className="enterprise-partner-tag">
                   <span className="live-dot"></span> Live at Rainbow Medinova Diagnostic Center
                 </div>
               </Link>
             </div>
          </div>
        </div>
      </section>

      {/* Featured Product Section - Geopunch */}
      <section className="featured-product section">
        <div className="container">
          <div className="product-showcase-card">
             <div className="product-info">
               <div className="product-label">Just Launched</div>
               <h2>Geopunch: The Ultimate Employee Management App</h2>
               <p>Elevate your workforce efficiency with Geopunch. Track attendance, manage tasks, and streamline operations with our cutting-edge AI-powered software.</p>
               <ul className="product-highlights">
                 <li>✓ Real-time Location Tracking</li>
                 <li>✓ Automated Attendance Records</li>
                 <li>✓ Performance Analytics</li>
               </ul>
               <Link to="/product" className="btn btn-primary pulse-btn">
                 Discover Geopunch
               </Link>
             </div>
             <div className="product-visual">
               <div className="floating-mockup">
                 <div className="mockup-frame">
                   <div className="mockup-screen">
                     <img src="/App1.jpeg" alt="GeoPunch Geo-Fencing Employee Attendance Mobile App Interface" className="mockup-image" loading="lazy" />
                   </div>
                 </div>
               </div>
             </div>
          </div>
        </div>
      </section>

      <section className="features section">
        <div className="container">
          <h2 className="text-center">Why Choose Eistatech?</h2>
          <div className="features-grid">
            <div className="feature fade-in-up">
              <div className="feature-icon">🚀</div>
              <h3>Automation Expertise</h3>
              <p>Years of experience in designing and implementing sophisticated automation systems that reduce costs and increase productivity.</p>
            </div>
            <div className="feature fade-in-up">
              <div className="feature-icon">🎓</div>
              <h3>STEM Education Leadership</h3>
              <p>Empowering the next generation with practical IoT and robotics training embedded directly inside school academic curriculums.</p>
            </div>
            <div className="feature fade-in-up">
              <div className="feature-icon">💡</div>
              <h3>Innovative Solutions</h3>
              <p>We leverage the latest technologies including AI, IoT, and machine learning to create custom solutions tailored to your unique needs.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section section">
          <div className="container text-center">
          <h2>Ready to Automate Your Future?</h2>
          <p>Join hundreds of businesses, diagnostic centers, and schools that have transformed with Eistatech Private Limited.</p>
          <Link to="/contact" className="btn btn-primary">Contact Us Today</Link>
        </div>
      </section>

      <section className="stats section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat">
              <div className="stat-number">100+</div>
              <div className="stat-label">Projects Completed</div>
            </div>
            <div className="stat">
              <div className="stat-number">500+</div>
              <div className="stat-label">School Students Trained</div>
            </div>
            <div className="stat">
              <div className="stat-number">98%</div>
              <div className="stat-label">Client Satisfaction</div>
            </div>
            <div className="stat">
              <div className="stat-number">20+</div>
              <div className="stat-label">Team Experts</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;