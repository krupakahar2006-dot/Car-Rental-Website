import { useState } from 'react';
import { Link } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import { Button } from 'react-bootstrap';

import Navbar from '../Component/Navbar';
import Footer from '../Component/Footer';

import contactBanner from '../assets/Contact_banner.webp';
import phone from '../assets/phone_icon.svg';
import email from '../assets/email_icon_blue.svg';
import location from '../assets/Location-icon.svg';
import { submitContact } from '../services/api';

import '../styles/Contact.css';

export function Contactus() {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        location: '',
        subject: 'Booking question',
        message: '',
    });
    const [status, setStatus] = useState({ type: '', message: '' });
    const [submitting, setSubmitting] = useState(false);

    const handleChange = (field) => (e) => {
        setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
            if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
                setStatus({
                    type: 'error',
                    message: 'Please fill in your name, email, and message.',
                });
                return;
            }

            try {
                setSubmitting(true);
                setStatus({ type: '', message: 'Sending your message...' });
                const result = await submitContact({
                    ...formData,
                    name: formData.name.trim(),
                    email: formData.email.trim(),
                    phone: formData.phone.trim(),
                    location: formData.location.trim(),
                    message: formData.message.trim(),
                });
                setStatus({
                    type: 'success',
                    message: `${result.message || 'Message sent!'} (Ref: ${result.referenceId})`,
                });
                setFormData({
                    name: '',
                    phone: '',
                    email: '',
                    location: '',
                    subject: 'Booking question',
                    message: '',
                });
            } catch (err) {
                setStatus({
                    type: 'error',
                    message: err.message || 'Failed to send message. Please try again.',
                });
            } finally {
                setSubmitting(false);
            }
        };

        return (
            <>
                <section className="Contact-hero-section">
                    <div className="Contact-hero-bg">
                        <img
                            src={contactBanner}
                            alt="Contact AutoRent banner"
                            className="Contact-hero-img"
                        />
                    </div>
                    <Navbar />

                    <div className="Contact-hero-content">
                        <p>
                            <Link to="/" className="home-link">Home</Link><span> / Contact Us</span>
                        </p>
                        <h1>Contact <span>AutoRent</span></h1>
                        <h6>Have a question, a suggestion, or need help booking a car? Our team
                            is always ready to listen and will get back to you as quickly as possible.</h6>
                    </div>
                </section>

                <section className="Contact-row-wrapper">
                    <div className='cards Contact-row'>
                        <div className='Contact-col'>
                            <img src={phone} alt='phone_icon' className='col-icon' />
                            <p>Phone</p>
                            <h6>Saturday to Thursday, 8 AM - 8 PM</h6>
                            <a href="tel:091221326545" className='Contact-Link'>0912-21326545</a>
                        </div>

                        <div className='Contact-col'>
                            <img src={email} alt='email_icon' className='col-icon' />
                            <p>Email</p>
                            <h6>Reply within 24 hours</h6>
                            <a href="mailto:autorent@info.com" className='Contact-Link'>autorent@info.com</a>
                        </div>

                        <div className='Contact-col'>
                            <img src={location} alt='location_icon' className='col-icon' />
                            <p>Address</p>
                            <h6>Visits by appointment only</h6>
                            <p className='Contact-Link'>Tehran - Shadman St.</p>
                        </div>
                    </div>
                </section>

                <div className='message-section'>
                    <p className='viewcar-subtitle'>Send us a message</p>
                    <h2 className="viewcar-title">Get in<span> touch </span>with us</h2>
                </div>

                {/* Location Section */}
                <Container className="location-container-wrap">
                    <div className='location-main-contaner'>
                        <div className='location-from-contaner'>
                                <Form onSubmit={handleSubmit} className="location-form" noValidate>
                                    <div className='from-grid'>
                                        <Form.Group className="mb-3" controlId="formFullName">
                                            <Form.Label>Full name</Form.Label>
                                            <Form.Control
                                                name="name"
                                                type="text"
                                                placeholder="e.g. Ali Rezaei"
                                                value={formData.name}
                                                onChange={handleChange('name')}
                                                required
                                            />
                                        </Form.Group>

                                        <Form.Group className="mb-3" controlId="formPhoneNumber">
                                            <Form.Label>Phone number</Form.Label>
                                            <Form.Control
                                                name="phone"
                                                type="tel"
                                                placeholder="09xx xxx xxxx"
                                                value={formData.phone}
                                                onChange={handleChange('phone')}
                                            />
                                        </Form.Group>
                                    </div>

                                    <div className='from-grid'>
                                        <Form.Group className="mb-3" controlId="formEmail">
                                            <Form.Label>Email</Form.Label>
                                            <Form.Control
                                                name="email"
                                                type="email"
                                                placeholder="name@example.com"
                                                value={formData.email}
                                                onChange={handleChange('email')}
                                                required
                                            />
                                        </Form.Group>

                                        <Form.Group className="mb-3" controlId="formSubject">
                                            <Form.Label>Subject</Form.Label>
                                            <Form.Select
                                                name="subject"
                                                value={formData.subject}
                                                onChange={handleChange('subject')}
                                            >
                                                <option>Booking question</option>
                                                <option>Support</option>
                                                <option>Feedback & suggestions</option>
                                                <option>Partnership</option>
                                            </Form.Select>
                                        </Form.Group>
                                    </div>

                                    <Form.Group className="mb-3" controlId="formLocation">
                                        <Form.Label>Location / City</Form.Label>
                                        <Form.Control
                                            name="location"
                                            type="text"
                                            placeholder="e.g. Tehran - Shadman St. / Surat / Ahmedabad"
                                            value={formData.location}
                                            onChange={handleChange('location')}
                                        />
                                    </Form.Group>

                                    <Form.Group className="mb-3" controlId="formMessage">
                                        <Form.Label>Message</Form.Label>
                                        <Form.Control
                                            name="message"
                                            as="textarea"
                                            placeholder="Write Your Message Here...."
                                            style={{ height: '120px' }}
                                            value={formData.message}
                                            onChange={handleChange('message')}
                                            required
                                        />
                                    </Form.Group>

                                    <div className='from-info-row mt-4'>
                                        <h6 className={status.type === 'error' ? 'text-danger' : status.type === 'success' ? 'text-success' : ''}>
                                            {status.message || 'Your information is kept private.'}
                                        </h6>
                                        <Button type="submit" disabled={submitting}>
                                            {submitting ? 'Sending...' : 'Send message'}
                                        </Button>
                                    </div>
                                </Form>
                        </div>

                        <div className='location-map-col'>
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d29759.057293952264!2d72.77584050952026!3d21.196839601642715!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04c351ceae251%3A0x1d35b30f855a2c36!2sAdajan%2C%20Surat%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1797503738083!5m2!1sen!2sin"
                                title="AutoRent Location Map"
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="strict-origin-when-cross-origin"
                            ></iframe>
                        </div>
                    </div>
                </Container>

                <div className="yellow-main-contaner">
                    <Row className="yellow-contaner g-0">
                        <Col className="yellow-text-col">
                            <p className="yellow-text">Want a faster answer?</p>
                            <p className="yellow-text-subtitle">
                                Find answers to our customers' most common questions in the FAQ.
                            </p>
                        </Col>

                        <Col xs="auto" className="yellow-btn-col">
                            <Link to="/#faq" className="btn view-Button">View-FAQ</Link>
                        </Col>
                    </Row>
                </div>

                <Footer />
            </>
        );
    }
