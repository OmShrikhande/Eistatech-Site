import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

const NotFound = () => {
  return (
    <div className="not-found" style={{ padding: '8rem 1.5rem 5rem', textAlign: 'center', maxWidth: '720px', margin: '0 auto' }}>
      <SEO pageKey="notFound" />
      <h1 style={{ fontSize: '3rem', color: '#001c3d', marginBottom: '1rem' }}>404 — Page Not Found</h1>
      <p style={{ color: '#555', fontSize: '1.1rem', marginBottom: '2rem' }}>
        The page you are looking for does not exist or has been moved. Explore Eistatech Private Limited&apos;s flagship products and technology services below.
      </p>
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
        <Link to="/" className="btn btn-primary">Go to Home</Link>
        <Link to="/product" className="btn btn-secondary">Explore Parikshan HMS &amp; GeoPunch</Link>
        <Link to="/services" className="btn btn-secondary">View Services</Link>
        <Link to="/contact" className="btn btn-secondary">Contact Us</Link>
      </div>
    </div>
  );
};

export default NotFound;
