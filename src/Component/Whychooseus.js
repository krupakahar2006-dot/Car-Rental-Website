import deliveryIcon from '../assets/Delivery.svg';
import supportIcon from '../assets/Support.svg';
import fairPricingIcon from '../assets/Fair_Pricing.svg';

const featuresList = [
  {
    id: 1,
    icon: deliveryIcon,
    title: 'Delivery on Site',
    description: 'Car delivery will be at your specified time and location.',
  },
  {
    id: 2,
    icon: supportIcon,
    title: '24/7 Support',
    description: 'Our experts will be answering your questions at any time and place.',
  },
  {
    id: 3,
    icon: fairPricingIcon,
    title: 'Fair Pricing',
    description: 'Our goal is to provide the best services at the most affordable price possible.',
  },
];

function Whychooseus() {
  return (
    <section className="why-choose-section">
      {/* Dark Banner */}
      <div className="about-banner">
        <div className="about-content">
          <h2>Why Auto Rent?</h2>
          <p>
            Renting a car from an experienced car rental company helps you have
            the right vehicle for trips, important meetings, ceremonies, and
            family gatherings. If you don't own a car or are unsure about your
            vehicle, you can rent a suitable car from Auto Rent with complete
            peace of mind and travel with ease.
          </p>
        </div>
      </div>

      {/* 3 Overlapping Feature Cards */}
      <div className="why-cards-container">
        {featuresList.map((item) => (
          <div key={item.id} className="why-feature-card">
            <img src={item.icon} alt={item.title} className="why-card-icon" />
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Whychooseus;