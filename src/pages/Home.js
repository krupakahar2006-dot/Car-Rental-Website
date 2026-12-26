import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Viewcar } from '../Component/Viewcar';
import Navbar from '../Component/Navbar';
import { Howtorent } from '../Component/Howtorent';
import Footer from '../Component/Footer';
import Whychooseus from '../Component/Whychooseus';
import { Frequentlyquestions } from '../Component/Frequentlyquestions';
import { CustomerReviews } from '../Component/CustomerReviews';
import { Carmagazine } from '../Component/Carmagazine';
import { Bookingsearchbar } from '../Component/Bookingsearchbar';
import { getSiteContent } from '../services/api';
import heroBackground from '../assets/background_img.webp';
import '../styles/Hero.css';

import carBtnIcon from '../assets/Button_car.svg';
import arrowBtnIcon from '../assets/Button_aroow.svg';

import bmwLogo from '../assets/bmw.svg';
import lexusLogo from '../assets/lexus.svg';
import mercedesLogo from '../assets/mercedes.svg';
import hondaLogo from '../assets/Honda.svg';
import hyundaiLogo from '../assets/Hyundai.svg';
import nissanLogo from '../assets/Nissan.svg';
import toyotaLogo from '../assets/Toyota.svg';
import kiaLogo from '../assets/KIA.svg';
import jeepLogo from '../assets/Jeep.svg';
import landroverLogo from '../assets/Landrover.svg';

const brandLogos = [
  { id: 1, name: 'BMW', src: bmwLogo },
  { id: 2, name: 'Lexus', src: lexusLogo },
  { id: 3, name: 'Mercedes-Benz', src: mercedesLogo },
  { id: 4, name: 'Honda', src: hondaLogo },
  { id: 5, name: 'Hyundai', src: hyundaiLogo },
  { id: 6, name: 'Nissan', src: nissanLogo },
  { id: 7, name: 'Toyota', src: toyotaLogo },
  { id: 8, name: 'Kia', src: kiaLogo },
  { id: 9, name: 'Jeep', src: jeepLogo },
  { id: 10, name: 'Land Rover', src: landroverLogo },
];

const defaultHero = {
  title: 'AutoRent; Fast,\nEasy & Affordable',
  subtitle: 'Car rental service in the shortest possible time!',
  primaryCta: 'Easy Car Reservation',
  secondaryCta: 'Contact Us',
};

export function Home() {
  const location = useLocation();
  const [hero, setHero] = useState(defaultHero);

  useEffect(function () {
    let isMounted = true;
    getSiteContent()
      .then(function (data) {
        if (!isMounted || !data || !data.hero) return;
        setHero({
          title: data.hero.title || defaultHero.title,
          subtitle: data.hero.subtitle || defaultHero.subtitle,
          primaryCta: data.hero.primaryCta || defaultHero.primaryCta,
          secondaryCta: data.hero.secondaryCta || defaultHero.secondaryCta,
        });
      })
      .catch(function () {
        // Keep fallback hero copy silently if backend is unreachable
      });

    return function () {
      isMounted = false;
    };
  }, []);

  useEffect(function () {
    if (!location.hash) return;
    const targetId = location.hash.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }, [location.hash]);

  const titleLines = String(hero.title || defaultHero.title).split('\n');

  return (
    <div className="main">
      <div
        className="hero"
        style={{
          backgroundImage: `
            linear-gradient(
              rgba(0, 0, 0, 0.45),
              rgba(0, 0, 0, 0.45)
            ),
            url(${heroBackground})
          `,
        }}
      >
        <Navbar />

        <div className="hero-container">
          <div className="hero-text">
            <h1>
              {titleLines.map(function (line, idx) {
                return (
                  <span key={idx}>
                    {line}
                    {idx < titleLines.length - 1 && <br />}
                  </span>
                );
              })}
            </h1>

            <p>{hero.subtitle}</p>

            <div className="hero-buttons">
              <Link to="/car-details" className="btn-primary-yellow">
                <img src={carBtnIcon} alt="" className="btn-icon" />
                <span>{hero.primaryCta}</span>
              </Link>
              <Link to="/contact" className="btn-outline-white">
                <img src={arrowBtnIcon} alt="" className="btn-icon" />
                <span>{hero.secondaryCta}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Overlaps bottom edge of .hero */}
      <Bookingsearchbar />

      {/* Brand Logos Bar */}
      <section className="brands-section">
        <div className="brands-container">
          {brandLogos.map(function (brand) {
            return (
              <img
                key={brand.id}
                src={brand.src}
                alt={brand.name}
                className="brand-logo"
              />
            );
          })}
        </div>
      </section>
      <Whychooseus />
      <Viewcar />
      <Howtorent />
      <Frequentlyquestions />
      <CustomerReviews />
      <Carmagazine />
      <Footer />
    </div>
  );
}
