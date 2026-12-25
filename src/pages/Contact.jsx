import { useEffect, useState, useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import emailjs from 'emailjs-com';
import SEO from '../components/SEO';
import './Contact.css';

const FAQ_ITEMS = [
  {
    question: 'What is the typical response time for inquiries?',
    answer:
      'We respond to software, product demo, IoT, school robotics lab, and partnership inquiries within 24–48 business hours. For urgent support, mention it in your message or call +91 70589 72300.',
  },
  {
    question: 'Do you provide free consultations and live product demos?',
    answer:
      'Yes. We offer a free 30-minute consultation and live walkthroughs for Parikshan HMS, GeoPunch, Hotel Management Suite, Drishti AI, Viscous Fleet Tracker, and Master Inventory Manager.',
  },
  {
    question: 'How does your custom software development process work?',
    answer:
      'Every project begins with a technical discussion to map workflows and user roles, followed by UI wireframes and database design, agile sprint demos, QA/security testing, and production rollout with staff training.',
  },
  {
    question: 'Can Drishti AI work with existing CCTV or IP cameras?',
    answer:
      'Yes. Drishti AI connects directly to standard IP / RTSP CCTV camera feeds to deliver smart home intrusion alerts, automated vehicle counting, and billboard/retail advertising dwell-time analytics.',
  },
  {
    question: 'How does Viscous help schools and private transport fleets?',
    answer:
      'Viscous tracks buses and company vehicles in real time via GPS/IoT telemetry, sending automated stop-arrival and pickup/drop notifications to parents while giving transport admins route, speed, and utilization logs.',
  },
  {
    question: 'What is included in a School IoT & Robotics STEM Lab setup?',
    answer:
      'We provide turnkey lab workbenches, plug-and-play Arduino, ESP32, sensor and robotics kits, a graded academic syllabus, practical manuals, certified trainers, and mentoring for STEM competitions.',
  },
  {
    question: 'Can organizations or investors partner with Eistatech?',
    answer:
      'Yes. Businesses, school networks, system integrators, and investors can collaborate with us through our dedicated Partners & Investors program for regional software distribution, STEM labs, or strategic investment.',
  },
  {
    question: 'Do you provide ongoing maintenance and on-site support?',
    answer:
      'Yes. All enterprise deployments include SLA monitoring, regular cloud/software updates, backups, and dedicated technical support from our Nagpur engineering team.',
  },
];

const Contact = () => {
  useEffect(() => {
    emailjs.init('Im_R2DL7YUIGuXvfb');
  }, []);

  const [searchParams] = useSearchParams();
  const isMedicalOfferQuery = searchParams.get('offer') === 'medical-2999';

  const formRef = useRef();
  const [openFaqIndex, setOpenFaqIndex] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    organization: '',
    email: '',
    phone: '',
    serviceType: isMedicalOfferQuery ? 'medical_website_2999' : 'custom_software',
    message: isMedicalOfferQuery
      ? 'Interested in the New Year ₹2,999 Medical Website package (.in domain, hosting, SEO/GEO, Google Business Profile, multi-language & 1-yr free maintenance).'
      : '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError('');
  };

  const validateForm = () => {
    if (!formData.name.trim()) {
      setError('Name is required');
      return false;
    }
    if (!formData.organization.trim()) {
      setError('Organization name is required');
      return false;
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setError('Please enter a valid email');
      return false;
    }
    if (!formData.phone.trim() || !/^\d{10,}$/.test(formData.phone.replace(/\D/g, ''))) {
      setError('Please enter a valid phone number');
      return false;
    }
    if (!formData.message.trim()) {
      setError('Message is required');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);
    setError('');

    try {
      const templateParams = {
        to_email: 'eistatechofficial@gmail.com',
        from_name: formData.name,
        from_email: formData.email,
        organization: formData.organization,
        phone: formData.phone,
        service_type: formData.serviceType,
        message: formData.message,
      };

      await emailjs.send('service_uosijpr', 'template_wcwmnel', templateParams);

      setSubmitted(true);
      setLoading(false);
      setFormData({
        name: '',
        organization: '',
        email: '',
        phone: '',
        serviceType: 'custom_software',
        message: '',
      });

      setTimeout(() => setSubmitted(false), 8000);
    } catch (err) {
      console.error('EmailJS Error Details:', err);
      setError(
        `Failed to send message: ${
          err.text || err.message || 'Please try again or contact us directly at eistatechofficial@gmail.com'
        }`
      );
      setLoading(false);
    }
  };

  return (
    <div className="contact">
      <SEO pageKey="contact" />

      {/* Compact Consistent Top Bar */}
      <section className="contact-compact-header">
        <div className="container">
          <div className="contact-header-inner">
            <div className="contact-header-copy">
              <h1>Contact Eistatech Pvt. Ltd.</h1>
              <p>
                Connect with our Nagpur team for custom software discussions, product demos, School Robotics Labs, or partnership inquiries.
              </p>
            </div>
            <Link to="/partners" className="btn btn-primary contact-header-btn">
              Partners &amp; Investors
            </Link>
          </div>
        </div>
      </section>

      <section className="contact-section section">
        <div className="container">
          <div className="contact-wrapper">
            <div className="contact-info fade-in-up animate">
              <h2>Contact Information</h2>
              <div className="info-item">
                <div className="info-icon-box" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <polyline points="22 6 12 13 2 6" />
                  </svg>
                </div>
                <div className="info-content">
                  <h3>Email</h3>
                  <p>
                    <a href="mailto:eistatechofficial@gmail.com">eistatechofficial@gmail.com</a>
                  </p>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon-box" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>
                <div className="info-content">
                  <h3>Phone</h3>
                  <p>
                    <a href="tel:+917058972300">+91 70589 72300</a>
                  </p>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon-box" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div className="info-content">
                  <h3>Registered Location</h3>
                  <p>
                    52HQ+PQ4, Katol Rd, Vrindavan Colony,
                    <br />
                    Nagpur, Maharashtra, India 440013
                  </p>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon-box" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </div>
                <div className="info-content">
                  <h3>Business Hours</h3>
                  <p>
                    Monday - Friday: 10:00 AM - 6:00 PM
                    <br />
                    Saturday: 10:00 AM - 4:00 PM
                  </p>
                </div>
              </div>
            </div>

            <div className="contact-form-wrapper fade-in-up animate">
              <h2>Send us a Message</h2>

              {submitted && (
                <div className="success-message">
                  ✓ Thank you! Your message has been sent successfully. We&apos;ll get back to you soon.
                </div>
              )}

              {error && <div className="error-message">✗ {error}</div>}

              <form ref={formRef} onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="organization">Organization Name *</label>
                  <input
                    type="text"
                    id="organization"
                    name="organization"
                    value={formData.organization}
                    onChange={handleChange}
                    placeholder="Company, Hospital, Hotel, or School"
                    required
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="email">Email Address *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@organization.com"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="phone">Contact Number *</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="serviceType">Service or Product *</label>
                  <select
                    id="serviceType"
                    name="serviceType"
                    value={formData.serviceType}
                    onChange={handleChange}
                    required
                  >
                    <option value="custom_software">Custom Software Development</option>
                    <option value="medical_website_2999">New Year ₹2,999 Medical Website Offer</option>
                    <option value="parikshan_hms">Parikshan HMS &amp; LIMS</option>
                    <option value="geopunch">GeoPunch Attendance SaaS</option>
                    <option value="hotel_management">Hotel Management Suite</option>
                    <option value="drishti_ai">Drishti AI (Surveillance / Vehicle / Ad Cam)</option>
                    <option value="viscous_fleet">Viscous Vehicle &amp; Fleet Tracker</option>
                    <option value="master_inventory">Master Inventory Manager</option>
                    <option value="robotics_lab_setup">School IoT &amp; Robotics STEM Lab</option>
                    <option value="partner_investor">Partnership / Investor Inquiry</option>
                    <option value="consultancy">Technical Consultancy</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project, demo request, or requirements..."
                    rows="5"
                    required
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary submit-btn" disabled={loading}>
                  {loading ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="faq-section">
        <div className="container">
          <div className="faq-header">
            <div>
              <span className="faq-kicker">Quick Answers</span>
              <h2>Frequently Asked Questions</h2>
            </div>
            <p className="faq-sub">Click any question to view the answer.</p>
          </div>
          <div className="faq-accordion-grid">
            {FAQ_ITEMS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={faq.question} className={`faq-dropdown ${isOpen ? 'is-open' : ''}`}>
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  >
                    <span className="faq-q-text">{faq.question}</span>
                    <span className="faq-chevron" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </span>
                  </button>
                  {isOpen && (
                    <div className="faq-answer">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
