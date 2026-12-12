import { Link } from 'react-router-dom';
import birdLogo from '../assets/bird_logo.png';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-brand-wrap">
            <Link to="/" className="footer-logo-link" title="Eistatech Private Limited">
              <img src={birdLogo} alt="Eistatech Bird Logomark" className="footer-bird-logo" />
            </Link>
            <div className="footer-brand-text">
              <p className="footer-brand">Eistatech Pvt. Ltd.</p>
              <p className="footer-tagline">Parikshan HMS, GeoPunch, IoT, AI/ML &amp; Automation Solutions.</p>
            </div>
          </div>
          <div className="contact-info">
            <p>Email: <a href="mailto:eistatechofficial@gmail.com">eistatechofficial@gmail.com</a></p>
            <p>Phone: <a href="tel:+917058972300">+91 70589 72300</a></p>
            <p className="footer-address">Katol Rd, Vrindavan Colony, Nagpur, Maharashtra 440013, India</p>
          </div>
        </div>

        <nav className="footer-nav" aria-label="Footer Navigation">
          <div className="footer-nav-col">
            <h4>Solutions</h4>
            <ul>
              <li><Link to="/product">Parikshan HMS &amp; LIMS</Link></li>
              <li><Link to="/product">GeoPunch Attendance App</Link></li>
              <li><Link to="/services">School IoT &amp; Robotics Labs</Link></li>
              <li><Link to="/services">AI, ML &amp; Drone Systems</Link></li>
            </ul>
          </div>
          <div className="footer-nav-col">
            <h4>Company</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Eistatech</Link></li>
              <li><Link to="/portfolio">Portfolio &amp; Case Studies</Link></li>
              <li><Link to="/team">Leadership Team</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>
        </nav>

        <div className="footer-links">
          <h4>Follow Us</h4>
          <div className="social-links">
            <a href="https://www.instagram.com/eista_tech" target="_blank" rel="noopener noreferrer">
              <img src="/insta.ico" alt="Eistatech on Instagram" className="social-icon" />
              Instagram
            </a>
            <a href="https://www.linkedin.com/company/eistatech" target="_blank" rel="noopener noreferrer">
              <img src="/linkedin.ico" alt="Eistatech on LinkedIn" className="social-icon" />
              LinkedIn
            </a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Eistatech Private Limited. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
