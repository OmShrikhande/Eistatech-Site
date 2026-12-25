import { Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import NewYearOfferModal from './NewYearOfferModal';
import { useScrollEffect } from '../hooks/useScrollEffect';

const Layout = () => {
  const location = useLocation();

  // initialize scroll animations for elements with .fade-in-up
  useScrollEffect();

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <div className="layout">
      <NewYearOfferModal />
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;