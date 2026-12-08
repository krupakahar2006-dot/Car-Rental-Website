import Button from 'react-bootstrap/Button';
import car1 from '../assets/car1.png';
import car2 from '../assets/car2.png';
import car3 from '../assets/car3.png';
import car4 from '../assets/car4.png';
import car5 from '../assets/car5.png';
import car6 from '../assets/car6.png';
import arrowright from '../assets/arrow-right.svg';
import '../styles/Viewcarsection.css';


export function Viewcar() {


  return (

    <section className="viewcar-section">


      <div className="viewcar-header">
        <p className="viewcar-subtitle">VIEWING VEHICLE AVAILABILITY</p>

        <h2 className="viewcar-title">
          Car reservation <span>at Autorent</span>
        </h2>
      </div>


      <div className="filter-div">

        <div className="filter-buttons">
          <Button variant="outline-primary">Economy</Button>
          <Button variant="outline-primary">Luxury</Button>
          <Button variant="primary">Popular</Button>
        </div>

        <a href="#all-cars" className="blue-link">
          <span>View All</span>
          <img src={arrowright}
            alt="Arrow"
            className="arrow-icon" />
        </a>

      </div>


      <div className="child-container" id="all-cars">


        <div className="car-card">

          <img src={car1}
            alt="Genesis Coupe"
            className="car-img" />

          <div className="car-card-body">

            <div>
              <h3 className="car-title">Genesis Coupe for rent</h3>
              <p className="car-model">Model: 2016</p>
            </div>

            <div className="price-row">
              <span>Daily</span>
              <strong>1 to 30 days:</strong>
              <span>8,500,000</span>
            </div>

            <div className="price-row">
              <span>Monthly</span>
              <strong>1 to 30 days:</strong>
              <span>8,500,000</span>
            </div>

            <hr className="car-divider" />

            <div className="guarantee-row">
              <strong>Bail amount:</strong>
              <span>80 Million Tomans</span>
            </div>

            <Button className="primary reserve-btn">Reservation Request</Button>

          </div>
        </div>


        <div className="car-card">

          <img src={car2}
            alt="Toyota Land Cruiser"
            className="car-img" />

          <div className="car-card-body">

            <div>
              <h3 className="car-title">Toyota Land Cruiser rental in Tehran 2013</h3>
              <p className="car-model">Model: 2016</p>
            </div>

            <div className="price-row">
              <span>Daily</span>
              <strong>1 to 30 days:</strong>
              <span>8,500,000</span>
            </div>

            <div className="price-row">
              <span>Monthly</span>
              <strong>1 to 30 days:</strong>
              <span>8,500,000</span>
            </div>

            <hr className="car-divider" />

            <div className="guarantee-row">
              <strong>Bail amount:</strong>
              <span>80 Million Tomans</span>
            </div>

            <Button className="primary reserve-btn">Reservation Request</Button>

          </div>
        </div>


        <div className="car-card">

          <img src={car3}
            alt="Benz E350"
            className="car-img" />

          <div className="car-card-body">

            <div>
              <h3 className="car-title">Rent Benz E350 Sedan</h3>
              <p className="car-model">Model: 2016</p>
            </div>

            <div className="price-row">
              <span>Daily</span>
              <strong>1 to 30 days:</strong>
              <span>8,500,000</span>
            </div>

            <div className="price-row">
              <span>Monthly</span>
              <strong>1 to 30 days:</strong>
              <span>8,500,000</span>
            </div>

            <hr className="car-divider" />

            <div className="guarantee-row">
              <strong>Bail amount:</strong>
              <span>80 Million Tomans</span>
            </div>

            <Button className="primary reserve-btn">Reservation Request</Button>

          </div>
        </div>

        <div className="car-card">

          <img src={car4}
            alt="Mercedes SL"
            className="car-img" />

          <div className="car-card-body">

            <div>
              <h3 className="car-title">Mercedes SL Croc for rent</h3>
              <p className="car-model">Model: 2016</p>
            </div>

            <div className="price-row">
              <span>Daily</span>
              <strong>1 to 30 days:</strong>
              <span>8,500,000</span>
            </div>

            <div className="price-row">
              <span>Monthly</span>
              <strong>1 to 30 days:</strong>
              <span>8,500,000</span>
            </div>

            <hr className="car-divider" />

            <div className="guarantee-row">
              <strong>Bail amount:</strong>
              <span>80 Million Tomans</span>
            </div>

            <Button className="primary reserve-btn">Reservation Request</Button>

          </div>
        </div>

        <div className="car-card">

          <img src={car5}
            alt="Hyundai Tucson"
            className="car-img" />

          <div className="car-card-body">

            <div>
              <h3 className="car-title">2014 Hyundai Tucson for rent</h3>
              <p className="car-model">Model: 2016</p>
            </div>

            <div className="price-row">
              <span>Daily</span>
              <strong>1 to 30 days:</strong>
              <span>8,500,000</span>
            </div>

            <div className="price-row">
              <span>Monthly</span>
              <strong>1 to 30 days:</strong>
              <span>8,500,000</span>
            </div>

            <hr className="car-divider" />

            <div className="guarantee-row">
              <strong>Bail amount:</strong>
              <span>80 Million Tomans</span>
            </div>

            <Button className="primary reserve-btn">Reservation Request</Button>
          </div>
        </div>


        <div className="car-card">

          <img src={car6}
            alt="BMW 528"
            className="car-img" />

          <div className="car-card-body">

            <div>
              <h3 className="car-title">BMW 528 for rent</h3>
              <p className="car-model">Model: 2016</p>
            </div>

            <div className="price-row">
              <span>Daily</span>
              <strong>1 to 30 days:</strong>
              <span>8,500,000</span>
            </div>

            <div className="price-row">
              <span>Monthly</span>
              <strong>1 to 30 days:</strong>
              <span>8,500,000</span>
            </div>

            <hr className="car-divider" />

            <div className="guarantee-row">
              <strong>Bail amount:</strong>
              <span>80 Million Tomans</span>
            </div>

            <Button className="primary reserve-btn">Reservation Request</Button>

          </div>
        </div>

      </div>

    </section>

  );
}