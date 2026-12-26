import { useEffect, useState } from 'react';
import contact from '../assets/Contact_icon.svg';
import Email from '../assets/Email_icon.svg';
import Address from '../assets/Adress_icon.svg';
import logo from '../assets/Logo_footer.webp';
import cc from '../assets/cc_logo.svg';
import { Link } from 'react-router-dom';
import { getSiteContent, subscribeNewsletter } from '../services/api';
import '../styles/Footer.css';

const defaultContactInfo = {
  phone: '0912-21326545',
  email: 'autorent@info.com',
  address: 'Tehran - Shadman St.',
};

function Footer() {
  const [contactInfo, setContactInfo] = useState(defaultContactInfo);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');

  useEffect(function () {
    let isMounted = true;
    getSiteContent()
      .then(function (data) {
        if (!isMounted || !data || !data.contactInfo) return;
        setContactInfo({
          phone: data.contactInfo.phone || defaultContactInfo.phone,
          email: data.contactInfo.email || defaultContactInfo.email,
          address: data.contactInfo.address || defaultContactInfo.address,
        });
      })
      .catch(function () {
        // Keep fallback contact details silently if backend is unreachable
      });

    return function () {
      isMounted = false;
    };
  }, []);

  async function handleNewsletterSubmit(e) {
    e.preventDefault();
    const trimmed = newsletterEmail.trim();
    if (!trimmed) return;

    try {
      setSubmitting(true);
      setStatusMsg('');
      const result = await subscribeNewsletter(trimmed);
      setStatusMsg(result.message || 'Subscribed! Thank you.');
      setNewsletterEmail('');
    } catch (err) {
      console.error('Newsletter subscription failed:', err);
      setStatusMsg(err.message || 'Could not subscribe right now.');
    } finally {
      setSubmitting(false);
    }
  }

  const telHref = `tel:${String(contactInfo.phone || '').replace(/[^\d+]/g, '')}`;

  return (
    <div className="footer-main">
      <div className="footer-card">
        <div className="footer-contact-box">
          <div className="contact-item">
            <img src={contact} alt="Phone" />
            <div className="contact-details">
              <span className="contact-label">Contact Us</span>
              <a href={telHref} className="contact-value">{contactInfo.phone}</a>
            </div>
          </div>

          <div className="contact-divider"></div>

          <div className="contact-item">
            <img src={Email} alt="Email" />
            <div className="contact-details">
              <span className="contact-label">Email</span>
              <a href={`mailto:${contactInfo.email}`} className="contact-value">{contactInfo.email}</a>
            </div>
          </div>

          <div className="contact-divider"></div>

          <div className="contact-item">
            <img src={Address} alt="Address" />
            <div className="contact-details">
              <span className="contact-label">Address</span>
              <p className="contact-value">{contactInfo.address}</p>
            </div>
          </div>
        </div>

        <div className="footer-middle">
          <div className="footer-brand">
            <Link to="/home">
              <img src={logo} alt="AutoRent Logo" className="footer-logo" />
            </Link>
            <p className="footer-description">
              AutoRent, with a customer-trust approach, by having the largest automotive fleet consisting of various zero-kilometer, economy to commercial cars across Iran, is ready to serve customers.
            </p>
          </div>

          <div className="footer-links">
            <h4>Quick Access</h4>
            <div className="footer-style">
              <Link to="/home#faq">Frequently Asked Questions</Link>
              <Link to="/contact">Contact Us</Link>
              <Link to="/about">About Us</Link>
            </div>
          </div>

          <div className="footer-newsletter">
            <h4>Newsletter</h4>
            <form className="newsletter-form" onSubmit={handleNewsletterSubmit}>
              <input
                id="footer-newsletter-email"
                name="newsletterEmail"
                type="email"
                aria-label="Newsletter email address"
                placeholder={statusMsg || 'Enter your email'}
                value={newsletterEmail}
                onChange={function (e) {
                  setNewsletterEmail(e.target.value);
                  if (statusMsg) setStatusMsg('');
                }}
                required
              />
              <button type="submit" disabled={submitting}>
                {submitting ? '...' : 'Submit'}
              </button>
            </form>
          </div>
        </div>

        <hr className="footer-line" />

        <div className="footer-bottom">
          <img src={cc} alt="CC" className="cc-icon" />
          <span>All rights of this website belong to AutoRent</span>
        </div>
      </div>
    </div>
  );
}

export default Footer;
