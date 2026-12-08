import Support from '../assets/Support.svg'
import Delivery from '../assets/Delivery.svg'
import Fair_Pricing from '../assets/Fair_Pricing.svg'
import '../styles/Whychooseus.css';


function Whychooseus() {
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

        
        <div className="why-feature-card">
          <img
            src={Delivery}
            alt="Delivery"
            className="why-card-icon"
          />

            <h3>Delivery on Site</h3>

            <p>
              Car delivery will be at your specified time and location.
            </p>
        </div>

       
        <div className="why-feature-card">
          <img
            src={Support}
            alt="Support"
            className="why-card-icon"
          />

            <h3>24/7 Support</h3>

            <p>
              Our experts will be answering your questions at any time
              and place.
            </p>
        </div>

        
        <div className="why-feature-card">
          <img
            src={Fair_Pricing}
            alt="Fair Pricing"
            className="why-card-icon"
          />

            <h3>Fair Pricing</h3>

            <p>
              Our goal is to provide the best services at the most
              affordable price possible.
            </p>
        </div>

      </div>

    </section>

  );
}

export default Whychooseus;