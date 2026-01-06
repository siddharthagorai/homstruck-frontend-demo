import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';
import footer_logo from '../Assets/logo_big.png';
import instagram_icon from '../Assets/instagram_icon.png';
import maps_icon from '../Assets/maps_icon.png';
import whatsapp_icon from '../Assets/whatsapp_icon.png';

const Footer = () => {
  // This effect will trigger the scroll to the top behavior
  useEffect(() => {
    // This listens to the route changes and scrolls to the top
    const handleScrollToTop = () => {
      window.scrollTo(0, 0); // Scroll to the top
    };

    // This returns a cleanup function for when the component is unmounted
    window.addEventListener('hashchange', handleScrollToTop);
    return () => window.removeEventListener('hashchange', handleScrollToTop);
  }, []);

  return (
    <div className='footer'>
      <div className="footer-logo">
        <img src={footer_logo} alt="" />
        <p>Homstruck</p>
      </div>
      <ul className="footer-links">
        <li><Link to="/about" onClick={() => window.scrollTo(0, 0)}>About Us</Link></li>
        <li><Link to="/TermsCondition" onClick={() => window.scrollTo(0, 0)}>Terms & Conditions</Link></li>
      </ul>
      <div className="footer-social-icon">
        <div className="footer-icons-container">
          <a
            href="https://wa.me/918670121251?text=Hey%2C%20what%27s%20up%20Homstruck%21"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={whatsapp_icon} alt="WhatsApp Icon" />
          </a>
        </div>
        <div className="footer-icons-container">
          <a href="https://www.instagram.com/homstruck/" target="_blank" rel="noopener noreferrer">
            <img src={instagram_icon} alt="Instagram Icon" />
          </a>
        </div>
        <div className="footer-icons-container">
          <a href="mailto:support@homstruck.com?subject=Homstruck%20Support&body=Hey%20Homstruck!%20I've%20connect%20me%20with%20a%20Homstruck%20representative.%20I'm%20describing%20my%20message%20below:" target="_blank" rel="noopener noreferrer">
            <img src={maps_icon} alt="Google Maps Icon" />
          </a>
        </div>
      </div>
      <div className="footer-copyright">
        <hr />
        <p>© 2024 Homstruck. All Rights Reserved.</p>
      </div>
    </div>
  );
};

export default Footer;
