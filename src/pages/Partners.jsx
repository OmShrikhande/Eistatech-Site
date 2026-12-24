import { useEffect, useState } from 'react';
import emailjs from 'emailjs-com';
import SEO from '../components/SEO';
import './Partners.css';

const PARTNER_TRACKS = [
  {
    num: '01',
    type: 'SaaS & ERP Channel Partner',
    title: 'Software & Enterprise Distribution',
    desc: 'Resell and deploy Parikshan HMS, GeoPunch, Hotel Management Suite, and Master Inventory Manager in your city or industry network with recurring margins and full engineering onboarding.',
    points: ['Dedicated partner margins & demo support', 'Zero-maintenance cloud & desktop updates', 'Co-branded deployment & local training'],
  },
  {
    num: '02',
    type: 'School & Institutional STEM Partner',
    title: 'Academic Robotics & IoT Labs',
    desc: 'Collaborate with us to introduce turnkey IoT & Robotics labs, custom hardware kits, and structured STEM curricula across K-12 schools, trusts, and engineering academies.',
    points: ['Turnkey lab setup & component kits', 'Graded syllabus & teacher enablement', 'Shared regional expansion across school networks'],
  },
  {
    num: '03',
    type: 'IoT, Fleet & AI Integration Partner',
    title: 'Viscous & Drishti AI Deployments',
    desc: 'System integrators, transport operators, and security installers can bundle Viscous GPS fleet tracking and Drishti AI camera analytics for commercial campuses, fleets, and ad networks.',
    points: ['RTSP / CCTV compatible AI edge analytics', 'School bus & enterprise fleet telemetry APIs', 'Dedicated hardware-to-cloud technical backing'],
  },
];

const INVESTOR_HIGHLIGHTS = [
  {
    label: 'Multi-Engine Revenue',
    value: '6 Products + Custom + STEM',
    detail: 'Diversified SaaS subscriptions, clinical ERP licenses, custom builds, and recurring academic lab contracts.',
  },
  {
    label: 'Proven Traction',
    value: '15+ Systems · 500+ Students',
    detail: 'Active enterprise deployments in healthcare, workforce management, and school STEM education from Nagpur HQ.',
  },
  {
    label: 'Full In-House IP',
    value: 'Hardware to Cloud',
    detail: 'Proprietary mobile, desktop, AI vision, and embedded IoT firmware built without third-party licensing dependency.',
  },
  {
    label: 'Capital Efficiency',
    value: 'Lean Execution',
    detail: 'High-ownership engineering team shipping production platforms with low overhead and strong unit economics.',
  },
];

const Partners = () => {
  const [inquiryRole, setInquiryRole] = useState('Channel / Reseller Partner');
  const [formData, setFormData] = useState({
    name: '',
    organization: '',
    email: '',
    phone: '',
    city: '',
    message: '',
  });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    emailjs.init('Im_R2DL7YUIGuXvfb');
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleSelectTrack = (trackType) => {
    setInquiryRole(trackType);
    const formEl = document.getElementById('partner-inquiry-form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim()) return setError('Please enter your full name.');
    if (!formData.organization.trim()) return setError('Please enter your company, fund, or institution name.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) return setError('Please enter a valid email address.');
    if (!/^\d{10,}$/.test(formData.phone.replace(/\D/g, ''))) return setError('Please enter a valid 10+ digit phone number.');
    if (!formData.message.trim()) return setError('Please share brief details about your partnership or investment interest.');

    setSending(true);
    setError('');

    try {
      await emailjs.send('service_uosijpr', 'template_wcwmnel', {
        to_email: 'eistatechofficial@gmail.com',
        from_name: formData.name,
        from_email: formData.email,
        organization: `${formData.organization}${formData.city ? ` (${formData.city})` : ''}`,
        phone: formData.phone,
        service_type: `Partner / Investor: ${inquiryRole}`,
        message: `[${inquiryRole}]\nCity/Region: ${formData.city || 'Not specified'}\n\n${formData.message}`,
      });

      setSent(true);
      setSending(false);
      setFormData({ name: '', organization: '', email: '', phone: '', city: '', message: '' });
    } catch (err) {
      console.error('EmailJS Error:', err);
      setSending(false);
      setError('Unable to submit right now. Please email us directly at eistatechofficial@gmail.com.');
    }
  };

  return (
    <div className="partners-page">
      <SEO pageKey="partners" />

      {/* Compact Consistent Header */}
      <section className="partners-compact-header">
        <div className="container">
          <div className="partners-header-inner">
            <div>
              <h1>Partners &amp; Investors</h1>
              <p>Become a distribution partner, institutional collaborator, or strategic investor with Eistatech Private Limited.</p>
            </div>
            <a href="#partner-inquiry-form" className="btn btn-primary partners-header-btn">
              Connect With Leadership
            </a>
          </div>
        </div>
      </section>

      {/* Partnership Tracks */}
      <section className="partners-section">
        <div className="container">
          <div className="partners-section-head">
            <span className="partners-kicker">Partnership Programs</span>
            <h2>Become an Eistatech Partner</h2>
            <p>Choose a collaboration model aligned with your network, region, or industry domain.</p>
          </div>

          <div className="partners-tracks-grid">
            {PARTNER_TRACKS.map((track) => (
              <article key={track.num} className="partner-track-card">
                <div className="track-top">
                  <span className="track-num">{track.num}</span>
                  <span className="track-badge">{track.type}</span>
                </div>
                <h3>{track.title}</h3>
                <p>{track.desc}</p>
                <ul className="track-points">
                  {track.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                <button
                  type="button"
                  className="btn btn-secondary track-cta-btn"
                  onClick={() => handleSelectTrack(track.type)}
                >
                  Apply as {track.type.split(' ')[0]} Partner →
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Investor Relations Section */}
      <section className="investors-section">
        <div className="container">
          <div className="investor-panel">
            <div className="investor-copy">
              <span className="partners-kicker">Investor Relations</span>
              <h2>Invest in Multi-Domain Tech Built for Real Markets</h2>
              <p>
                Eistatech Private Limited combines recurring enterprise SaaS, hospital ERP, AI camera analytics, GPS fleet telemetry, and high-retention school STEM programs under one unified engineering team.
              </p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => handleSelectTrack('Angel / Strategic Investor')}
              >
                Request Investor Deck &amp; Discussion
              </button>
            </div>

            <div className="investor-highlights-grid">
              {INVESTOR_HIGHLIGHTS.map((item) => (
                <div key={item.label} className="investor-highlight-card">
                  <span className="inv-label">{item.label}</span>
                  <strong>{item.value}</strong>
                  <p>{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Direct Partner & Investor Form */}
      <section id="partner-inquiry-form" className="partner-form-section">
        <div className="container">
          <div className="partner-form-card">
            <div className="partner-form-head">
              <div>
                <span className="partners-kicker">Direct Leadership Desk</span>
                <h2>Submit a Partnership or Investment Inquiry</h2>
                <p>Sent directly to our founders at <strong>eistatechofficial@gmail.com</strong>.</p>
              </div>
              <div className="partner-role-chips" role="group" aria-label="Select inquiry type">
                {[
                  'Channel / Reseller Partner',
                  'School & Institutional STEM Partner',
                  'IoT, Fleet & AI Integration Partner',
                  'Angel / Strategic Investor',
                ].map((role) => (
                  <button
                    key={role}
                    type="button"
                    className={`partner-role-chip ${inquiryRole === role ? 'active' : ''}`}
                    onClick={() => setInquiryRole(role)}
                  >
                    {role}
                  </button>
                ))}
              </div>
            </div>

            {sent ? (
              <div className="partner-success-box">
                <div className="partner-success-icon">✓</div>
                <h3>Inquiry Sent to Eistatech Leadership</h3>
                <p>
                  Thank you! Your <strong>{inquiryRole}</strong> inquiry has been delivered to{' '}
                  <strong>eistatechofficial@gmail.com</strong>. Our founders will respond within 24–48 business hours.
                </p>
                <button type="button" className="btn btn-primary" onClick={() => setSent(false)}>
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form className="partner-form" onSubmit={handleSubmit}>
                {error && <div className="partner-error-box">✗ {error}</div>}
                <div className="partner-form-grid">
                  <div className="partner-field">
                    <label htmlFor="p-name">Full Name *</label>
                    <input
                      id="p-name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      required
                    />
                  </div>
                  <div className="partner-field">
                    <label htmlFor="p-org">Company / Fund / Institution *</label>
                    <input
                      id="p-org"
                      name="organization"
                      type="text"
                      value={formData.organization}
                      onChange={handleChange}
                      placeholder="Organization or firm name"
                      required
                    />
                  </div>
                  <div className="partner-field">
                    <label htmlFor="p-email">Email Address *</label>
                    <input
                      id="p-email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@company.com"
                      required
                    />
                  </div>
                  <div className="partner-field">
                    <label htmlFor="p-phone">Phone / WhatsApp *</label>
                    <input
                      id="p-phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      required
                    />
                  </div>
                </div>
                <div className="partner-field">
                  <label htmlFor="p-city">City / Region (Optional)</label>
                  <input
                    id="p-city"
                    name="city"
                    type="text"
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="e.g., Nagpur, Pune, Mumbai, Pan-India"
                  />
                </div>
                <div className="partner-field">
                  <label htmlFor="p-msg">Partnership Proposal or Investment Interest *</label>
                  <textarea
                    id="p-msg"
                    name="message"
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder={`Share your goals or questions regarding ${inquiryRole}...`}
                    required
                  ></textarea>
                </div>
                <div className="partner-submit-bar">
                  <span>Direct channel to K.D Tiwari, Om Shrikhande &amp; Atharva</span>
                  <button type="submit" className="btn btn-primary" disabled={sending}>
                    {sending ? 'Sending...' : 'Submit Inquiry'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Partners;
