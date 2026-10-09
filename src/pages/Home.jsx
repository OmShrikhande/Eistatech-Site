import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [activeStemMedia, setActiveStemMedia] = useState('video');

  const videos = [
    '/Gallery/fish2.mp4',
    '/Gallery/fish.mp4',
    // '/Gallery/animal.mp4'
  ];

  useEffect(() => {
    document.title = 'Eistatech Pvt Ltd - Innovative IoT, AI & Automation Solutions';
  }, []);

  const handleVideoEnd = () => {
    setCurrentVideoIndex((prevIndex) => (prevIndex + 1) % videos.length);
  };

  return (
    <div className="home">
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
              <div className="new-launch-badge healthcare-badge" onClick={() => navigate('/product')}>
                <span className="badge-pulse pulse-emerald"></span>
                🏥 Strategic Partnership: Rainbow Medinova Diagnostic Center Powered by Parikshan HMS!
              </div>
              <div className="new-launch-badge school-badge" onClick={() => navigate('/services')}>
                <span className="badge-pulse pulse-gold"></span>
                🎓 Achievement: IoT & Robotics STEM Subject in Schools!
              </div>
              <div className="new-launch-badge" onClick={() => navigate('/product')}>
                <span className="badge-pulse"></span>
                ✨ New: Geopunch is Live!
              </div>
            </div>
            <h1>EISTATECH PVT. LTD. <br /> IoT, Automation & AI Solutions</h1>
            <p>Eistatech Private Limited delivers enterprise software like Parikshan HMS & Geopunch, smart home automation,
IoT systems, AI-based solutions, and hands-on IoT & Robotics education in schools across India.</p>
            <div className="hero-buttons">
              <button className="btn btn-primary" onClick={() => navigate('/services')}>Get Started</button>
              <button className="btn btn-secondary" onClick={() => navigate('/about')}>Learn More</button>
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
              <div className="partner-item active-partner" onClick={() => navigate('/product')}>
                <span className="partner-icon">🏥</span>
                <div className="partner-details">
                  <strong>Rainbow Medinova Diagnostic Services</strong>
                  <small>Official Healthcare IT Partner · Parikshan HMS</small>
                </div>
              </div>
              <div className="partner-item" onClick={() => navigate('/services')}>
                <span className="partner-icon">🎓</span>
                <div className="partner-details">
                  <strong>Partner Schools & STEM Academies</strong>
                  <small>Academic IoT & Robotics Curriculum</small>
                </div>
              </div>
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
                  <img src="/Gallery/school_robotics.png" alt="School Students Learning IoT & Robotics" className="stem-image" />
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
                <button className="btn btn-primary" onClick={() => navigate('/services')}>
                  <strong>View Training Program</strong>
                </button>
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
                 <button className="btn btn-primary pulse-btn" onClick={() => navigate('/product')}>
                   Explore Parikshan HMS
                 </button>
                 <button className="btn btn-secondary-dark" onClick={() => navigate('/contact')}>
                   Request System Demo
                 </button>
               </div>
             </div>
             <div className="product-visual">
               <div className="enterprise-preview-wrapper" onClick={() => navigate('/product')}>
                 <div className="enterprise-preview-frame">
                   <img src="/Gallery/parikshan_dashboard.jpg" alt="Parikshan Diagnostic Management Dashboard" className="enterprise-preview-image" />
                 </div>
                 <div className="enterprise-partner-tag">
                   <span className="live-dot"></span> Live at Rainbow Medinova Diagnostic Center
                 </div>
               </div>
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
               <button className="btn btn-primary pulse-btn" onClick={() => navigate('/product')}>
                 Discover Geopunch
               </button>
             </div>
             <div className="product-visual">
               <div className="floating-mockup">
                 <div className="mockup-frame">
                   <div className="mockup-screen">
                     <img src="/App1.jpeg" alt="Geopunch App Interface" className="mockup-image" />
                   </div>
                 </div>
               </div>
             </div>
          </div>
        </div>
      </section>

      <section className="features section">
        <div className="container">
          <h2 className="text-center">Why Choose EISTATECH?</h2>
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
          <p>Join hundreds of businesses and institutions that have transformed with EISTATECH.</p>
          <button className="btn btn-primary" onClick={() => navigate('/contact')}>Contact Us Today</button>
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