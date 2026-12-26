import { useEffect, useState } from 'react';
import Navbar from '../Component/Navbar';
import Footer from '../Component/Footer';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { Link } from 'react-router-dom';

import Support from '../assets/Support.svg';
import Delivery from '../assets/Delivery.svg';
import Fair_Pricing from '../assets/Fair_Pricing.svg';
import Contact_banner from '../assets/Contact_banner.webp';
import img_Compny from '../assets/img_Compny.webp';
import { getAboutInfo, getSiteContent } from '../services/api';

import '../styles/Aboutus.css';

const defaultAbout = {
  heading: 'Car rental, made easy',
  story: 'AutoRent is a car rental service for travelers, families and businesses. Whether you need a car for an important meeting, a family trip or a weekend away, we help you find the right vehicle at a fair price.',
  stats: [
    { id: 1, value: '154+', label: 'Cars available' },
    { id: 2, value: '200+', label: 'Happy customers' },
    { id: 3, value: '12+', label: 'Cities covered' },
    { id: 4, value: '24/7', label: 'Customer support' },
  ],
  mission: 'To give everyone fast, reliable and affordable access to a car, with a simple online booking experience and honest service.',
  vision: 'To become the most trusted car rental platform in Iran, known for quality vehicles and customer care.',
};

const defaultFeatures = [
  {
    id: 1,
    title: 'Fair Pricing',
    description: 'Our goal is to provide the best services at the most affordable price possible.',
  },
  {
    id: 2,
    title: '24/7 Support',
    description: 'Our experts will be answering your questions at any time and place.',
  },
  {
    id: 3,
    title: 'Delivery on Site',
    description: 'Car delivery will be at your specified time and location.',
  },
];

const featureIcons = [Fair_Pricing, Support, Delivery];

export function Aboutus() {
  const [about, setAbout] = useState(defaultAbout);
  const [features, setFeatures] = useState(defaultFeatures);

  useEffect(function () {
    let isMounted = true;
    getSiteContent()
      .then(function (data) {
        if (!isMounted || !data) return;
        if (data.aboutUs) {
          setAbout({
            heading: data.aboutUs.heading || defaultAbout.heading,
            story: data.aboutUs.story || defaultAbout.story,
            stats: Array.isArray(data.aboutUs.stats) && data.aboutUs.stats.length > 0 ? data.aboutUs.stats : defaultAbout.stats,
            mission: data.aboutUs.mission || defaultAbout.mission,
            vision: data.aboutUs.vision || defaultAbout.vision,
          });
        }
        if (data.whyChooseUs && Array.isArray(data.whyChooseUs.features) && data.whyChooseUs.features.length > 0) {
          setFeatures(data.whyChooseUs.features.slice(0, 3));
        }
      })
      .catch(function () {
        getAboutInfo()
          .then(function (data) {
            if (!isMounted || !data) return;
            setAbout(function (prev) {
              return {
                ...prev,
                stats: Array.isArray(data.stats) && data.stats.length > 0 ? data.stats : prev.stats,
                mission: data.mission || prev.mission,
                vision: data.vision || prev.vision,
              };
            });
          })
          .catch(function () {
            // Keep fallback about info silently
          });
      });

    return function () {
      isMounted = false;
    };
  }, []);

  return (
    <>
      <section className="About-hero-section">
        <div className="About-hero-bg">
          <img src={Contact_banner} alt="About AutoRent Banner" className="About-hero-img" />
          <div className="About-hero-overlay"></div>
        </div>
        <Navbar />
        <div className="Contact-hero-content">
          <p>
            <Link to="/home" className="home-link">Home</Link><span> / About Us</span>
          </p>
          <h1>About<span> AutoRent</span></h1>
          <h6>We make renting a car in Iran simple, fast and affordable, so every trip starts without stress.</h6>
        </div>
      </section>

      <div className="easy-Section">
        <div className="easy-text-container">
          <p>Our story</p>
          <h4>{about.heading}</h4>
          <p>{about.story}</p>
        </div>

        <div className="easy-img">
          <img src={img_Compny} alt="AutoRent Company" />
        </div>
      </div>

      <div className="score-container">
        {about.stats.map(function (stat) {
          return (
            <div className="Score-Table" key={stat.id}>
              <h1>{stat.value}</h1>
              <p>{stat.label}</p>
            </div>
          );
        })}
      </div>

      <div className="viewcar-header">
        <p className="viewcar-subtitle">WHY CHOOSE US</p>

        <h2 className="viewcar-title">
          Why<span> AutoRent?</span>
        </h2>
      </div>

      <div className="why-choose-card-container">
        {features.map(function (feature, idx) {
          return (
            <div className="why-feature-card" key={feature.id || idx}>
              <img
                src={featureIcons[idx % featureIcons.length]}
                alt={feature.title}
                className="why-card-icon"
              />

              <h3>{feature.title}</h3>

              <p>{feature.description}</p>
            </div>
          );
        })}
      </div>

      <div className="mivi-container">
        <div className="mission-section">
          <h4>Our mission</h4>
          <p>{about.mission}</p>
        </div>
        <div className="vision-section">
          <h4>Our vision</h4>
          <p>{about.vision}</p>
        </div>
      </div>

      <div className="viewcar-header how-to-rent-header">
        <p className="viewcar-subtitle">FOUR SIMPLE STEPS</p>

        <h2 className="viewcar-title">
          How to rent with<span> AutoRent</span>
        </h2>
      </div>

      <div className="four-step-container">
        <div className="four-step">
          <h4>1</h4>
          <h6>Choose your car</h6>
          <p>Pick the car that suits your trip from our fleet.</p>
        </div>

        <div className="four-step">
          <h4>2</h4>
          <h6>Set the delivery date</h6>
          <p>Select pickup date and time from the calendar.</p>
        </div>

        <div className="four-step">
          <h4>3</h4>
          <h6>Pay the rental fee</h6>
          <p>Pay securely online by card.</p>
        </div>

        <div className="four-step">
          <h4>4</h4>
          <h6>Receive your car</h6>
          <p>Get the keys at your chosen time and place.</p>
        </div>
      </div>

      <div className="About-yellow-main-contaner">
        <Row className="About-yellow-contaner">
          <Col>
            <p className="yellow-text">Want a faster answer?</p>
            <p className="yellow-text-subtitle">
              Find answers to our customers' most common questions in the FAQ.
            </p>
          </Col>

          <Col xs="auto" className="button-container">
            <Link to="/car-details" className="rent-button">Rent a car</Link>
            <Link to="/contact" className="Contat-button">Contact us</Link>
          </Col>
        </Row>
      </div>
      <Footer />
    </>
  );
}
