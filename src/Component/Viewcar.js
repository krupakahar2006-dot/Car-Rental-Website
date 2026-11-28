import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import car1 from '../assets/car1.png';
import car2 from '../assets/car2.png';
import car3 from '../assets/car3.png';
import car4 from '../assets/car4.png';
import car5 from '../assets/car5.png';
import car6 from '../assets/car6.png';
import arrowright from '../assets/arrow-right.svg';

const carsList = [
  {
    id: 1,
    img: car1,
    title: 'Genesis Coupe for rent',
    model: 'Model: 2016',
    category: 'Popular',
    dailyPrice: '8,500,000',
    monthlyPrice: '8,500,000',
    bail: '80 Million Tomans',
  },
  {
    id: 2,
    img: car2,
    title: 'Toyota Land Cruiser rental in Tehran 2013',
    model: 'Model: 2016',
    category: 'Luxury',
    dailyPrice: '8,500,000',
    monthlyPrice: '8,500,000',
    bail: '80 Million Tomans',
  },
  {
    id: 3,
    img: car3,
    title: 'Rent Benz E350 Sedan',
    model: 'Model: 2016',
    category: 'Luxury',
    dailyPrice: '8,500,000',
    monthlyPrice: '8,500,000',
    bail: '80 Million Tomans',
  },
  {
    id: 4,
    img: car4,
    title: 'Mercedes SL Croc for rent',
    model: 'Model: 2016',
    category: 'Luxury',
    dailyPrice: '8,500,000',
    monthlyPrice: '8,500,000',
    bail: '80 Million Tomans',
  },
  {
    id: 5,
    img: car5,
    title: '2014 Hyundai Tucson for rent',
    model: 'Model: 2016',
    category: 'Economy',
    dailyPrice: '8,500,000',
    monthlyPrice: '8,500,000',
    bail: '80 Million Tomans',
  },
  {
    id: 6,
    img: car6,
    title: 'BMW 528 for rent',
    model: 'Model: 2016',
    category: 'Popular',
    dailyPrice: '8,500,000',
    monthlyPrice: '8,500,000',
    bail: '80 Million Tomans',
  },
];

export function Viewcar() {
  const [selectedCategory, setSelectedCategory] = useState('Popular');

  return (
    <section className="viewcar-section">
      <div className="viewcar-header">
        <p className="viewcar-subtitle">Viewing vehicle availability</p>
        <h2 className="viewcar-title">
          Car reservation <span>at Autorent</span>
        </h2>
      </div>

      <div className="filter-div">
        <div className="filter-buttons">
          {['Economy', 'Luxury', 'Popular'].map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? 'primary' : 'outline-primary'}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </Button>
          ))}
        </div>

        <a href="#all-cars" className="blue-link">
          <span>View All</span>
          <img src={arrowright} alt="Arrow" className="arrow-icon" />
        </a>
      </div>

      <div className="child-container">
        {carsList.map((car) => (
          <Card key={car.id} className="car-card">
            <img className="car-img" src={car.img} alt={car.title} />
            <Card.Body className="car-card-body">
              <div>
                <h5 className="car-title">{car.title}</h5>
                <p className="car-model">{car.model}</p>
              </div>

              <div className="price-row">
                <span>Daily</span>
                <strong>1 to 30 days:</strong>
                <span>{car.dailyPrice}</span>
              </div>

              <div className="price-row">
                <span>Monthly</span>
                <strong>1 to 30 days:</strong>
                <span>{car.monthlyPrice}</span>
              </div>

              <hr className="car-divider" />

              <div className="guarantee-row">
                <strong>Bail amount:</strong>
                <span>{car.bail}</span>
              </div>

              <Button variant="primary" className="reserve-btn">
                Reservation Request
              </Button>
            </Card.Body>
          </Card>
        ))}
      </div>
    </section>
  );
}