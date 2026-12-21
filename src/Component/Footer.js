import { useState } from 'react';
import contact from '../assets/Contact_icon.svg'
import Email from '../assets/Email_icon.svg'
import Address from '../assets/Adress_icon.svg'
import logo from '../assets/Logo_footer.webp'
import cc from '../assets/cc_logo.svg'
import { Link } from 'react-router-dom';
import '../styles/Footer.css'

function Footer() {
    const [newsletterEmail, setNewsletterEmail] = useState('');
    const [subscribed, setSubscribed] = useState(false);

    const handleNewsletterSubmit = (e) => {
        e.preventDefault();
        if (!newsletterEmail.trim()) return;
        setSubscribed(true);
        setNewsletterEmail('');
    };

    return (
        <div className="footer-main">
            <div className="footer-card">
                <div className="footer-contact-box">
                    <div className="contact-item">
                        <img src={contact} alt="Phone" />
                        <div className="contact-details">
                            <span className="contact-label">Contact Us</span>
                            <a href="tel:091221326545" className="contact-value">0912-21326545</a>
                        </div>
                    </div>

                    <div className="contact-divider"></div>

                    <div className="contact-item">
                        <img src={Email} alt="Email" />
                        <div className="contact-details">
                            <span className="contact-label">Email</span>
                            <a href="mailto:autorent@info.com" className="contact-value">autorent@info.com</a>
                        </div>
                    </div>

                    <div className="contact-divider"></div>

                    <div className="contact-item">
                        <img src={Address} alt="Address" />
                        <div className="contact-details">
                            <span className="contact-label">Address</span>
                            <p className="contact-value">Tehran - Shadman St.</p>
                        </div>
                    </div>
                </div>


                <div className="footer-middle">
                    <div className="footer-brand">
                        <Link to="/">
                            <img src={logo} alt="AutoRent Logo" className="footer-logo" />
                        </Link>
                        <p className="footer-description">
                            AutoRent, with a customer-trust approach, by having the largest automotive fleet consisting of various zero-kilometer, economy to commercial cars across Iran, is ready to serve customers.
                        </p>
                    </div>

                    <div className="footer-links">
                        <h4>Quick Access</h4>
                        <div className='footer-style'>
                            <Link to="/#faq">Frequently Asked Questions</Link>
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
                                placeholder={subscribed ? "Subscribed! Thank you." : "Enter your email"}
                                value={newsletterEmail}
                                onChange={(e) => {
                                    setNewsletterEmail(e.target.value);
                                    if (subscribed) setSubscribed(false);
                                }}
                                required
                            />
                            <button type="submit">Submit</button>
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
    )
}

export default Footer;
