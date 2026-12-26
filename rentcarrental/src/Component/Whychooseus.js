import { useEffect, useState } from 'react';
import Support from '../assets/Support.svg';
import Delivery from '../assets/Delivery.svg';
import Fair_Pricing from '../assets/Fair_Pricing.svg';
import { getSiteContent } from '../services/api';
import '../styles/Whychooseus.css';

const defaultFeatures = [
  {
    id: 1,
    title: 'Delivery on Site',
    description: 'Car delivery will be at your specified time and location.',
  },
  {
    id: 2,
    title: '24/7 Support',
    description: 'Our experts will be answering your questions at any time and place.',
  },
  {
    id: 3,
    title: 'Fair Pricing',
    description: 'Our goal is to provide the best services at the most affordable price possible.',
  },
];

const featureIcons = [Delivery, Support, Fair_Pricing];

function Whychooseus() {
  const [features, setFeatures] = useState(defaultFeatures);

  useEffect(function () {
    let isMounted = true;
    getSiteContent()
      .then(function (data) {
        if (!isMounted || !data || !data.whyChooseUs) return;
        if (Array.isArray(data.whyChooseUs.features) && data.whyChooseUs.features.length > 0) {
          setFeatures(data.whyChooseUs.features.slice(0, 3));
        }
      })
      .catch(function () {
        // Keep fallback cards silently if backend is unreachable
      });

    return function () {
      isMounted = false;
    };
  }, []);

  return (
    <section className="why-choose-section">
      <div className="about-banner">
        <div className="about-content">
          <h2>Why Auto Rent?</h2>

          <p>
            Renting a car from an experienced car rental company helps
            you have the right vehicle for trips, important meetings,
            ceremonies, and family gatherings. If you don't own a car
            or are unsure about your vehicle, you can rent a suitable
            car from Auto Rent with complete peace of mind and travel
            with ease.
          </p>
        </div>
      </div>

      <div className="why-cards-container">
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
    </section>
  );
}

export default Whychooseus;
