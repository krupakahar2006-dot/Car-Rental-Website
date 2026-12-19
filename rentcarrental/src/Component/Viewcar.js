import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from 'react-bootstrap/Button';
import car1 from '../assets/car1.png';
import car2 from '../assets/car2.png';
import car3 from '../assets/car3.png';
import car4 from '../assets/car4.png';
import car5 from '../assets/car5.png';
import car6 from '../assets/car6.png';
import arrowright from '../assets/arrow-right.svg';
import { getCars } from '../services/api';
import '../styles/Viewcarsection.css';

const carImages = {
  'car1.png': car1,
  'car2.png': car2,
  'car3.png': car3,
  'car4.png': car4,
  'car5.png': car5,
  'car6.png': car6,
};

const fallbackCars = [
  {
    id: 1,
    name: 'Genesis Coupe for rent',
    shortName: 'Genesis Coupe',
    model: '2016',
    dailyLabel: '1 to 30 days:',
    price: '8,500,000',
    monthlyLabel: '1 to 30 days:',
    monthlyPrice: '8,500,000',
    deposit: '80 Million Tomans',
    image: 'car1.png',
    category: 'Popular',
    categories: ['Popular', 'Economy'],
  },
  {
    id: 2,
    name: 'Toyota Land Cruiser rental in Tehran 2013',
    shortName: 'Toyota Land Cruiser',
    model: '2016',
    dailyLabel: '1 to 30 days:',
    price: '14,200,000',
    monthlyLabel: '1 to 30 days:',
    monthlyPrice: '12,900,000',
    deposit: '120 Million Tomans',
    image: 'car2.png',
    category: 'Luxury',
    categories: ['Popular', 'Luxury'],
  },
  {
    id: 3,
    name: 'Rent Benz E350 Sedan',
    shortName: 'Benz E350',
    model: '2016',
    dailyLabel: '1 to 30 days:',
    price: '16,800,000',
    monthlyLabel: '1 to 30 days:',
    monthlyPrice: '15,000,000',
    deposit: '150 Million Tomans',
    image: 'car3.png',
    category: 'Luxury',
    categories: ['Popular', 'Luxury'],
  },
  {
    id: 4,
    name: 'Mercedes SL Croc for rent',
    shortName: 'Mercedes SL',
    model: '2016',
    dailyLabel: '1 to 30 days:',
    price: '19,500,000',
    monthlyLabel: '1 to 30 days:',
    monthlyPrice: '17,800,000',
    deposit: '180 Million Tomans',
    image: 'car4.png',
    category: 'Luxury',
    categories: ['Popular', 'Luxury'],
  },
  {
    id: 5,
    name: '2014 Hyundai Tucson for rent',
    shortName: 'Hyundai Tucson',
    model: '2014',
    dailyLabel: '1 to 30 days:',
    price: '6,900,000',
    monthlyLabel: '1 to 30 days:',
    monthlyPrice: '6,200,000',
    deposit: '60 Million Tomans',
    image: 'car5.png',
    category: 'Economy',
    categories: ['Popular', 'Economy'],
  },
  {
    id: 6,
    name: 'BMW 528 for rent',
    shortName: 'BMW 528',
    model: '2016',
    dailyLabel: '1 to 30 days:',
    price: '13,500,000',
    monthlyLabel: '1 to 30 days:',
    monthlyPrice: '12,100,000',
    deposit: '110 Million Tomans',
    image: 'car6.png',
    category: 'Popular',
    categories: ['Popular', 'Luxury'],
  },
  {
    id: 8,
    name: 'Toyota Corolla 2021 Economy',
    shortName: 'Toyota Corolla',
    model: '2021',
    dailyLabel: '1 to 30 days:',
    price: '5,200,000',
    monthlyLabel: '1 to 30 days:',
    monthlyPrice: '4,600,000',
    deposit: '45 Million Tomans',
    image: 'car1.png',
    category: 'Economy',
    categories: ['Economy', 'Popular'],
  },
  {
    id: 9,
    name: 'Kia Cerato 2020 Sedan',
    shortName: 'Kia Cerato',
    model: '2020',
    dailyLabel: '1 to 30 days:',
    price: '5,800,000',
    monthlyLabel: '1 to 30 days:',
    monthlyPrice: '5,100,000',
    deposit: '50 Million Tomans',
    image: 'car5.png',
    category: 'Economy',
    categories: ['Economy'],
  },
  {
    id: 10,
    name: 'Honda Civic 2022 Comfort',
    shortName: 'Honda Civic',
    model: '2022',
    dailyLabel: '1 to 30 days:',
    price: '6,400,000',
    monthlyLabel: '1 to 30 days:',
    monthlyPrice: '5,750,000',
    deposit: '55 Million Tomans',
    image: 'car6.png',
    category: 'Economy',
    categories: ['Economy', 'Popular'],
  },
  {
    id: 11,
    name: 'Lexus RX350 Luxury SUV',
    shortName: 'Lexus RX350',
    model: '2020',
    dailyLabel: '1 to 30 days:',
    price: '22,000,000',
    monthlyLabel: '1 to 30 days:',
    monthlyPrice: '19,800,000',
    deposit: '200 Million Tomans',
    image: 'car2.png',
    category: 'Luxury',
    categories: ['Luxury', 'Popular'],
  },
  {
    id: 12,
    name: 'Jeep Grand Cherokee Overland',
    shortName: 'Jeep Grand Cherokee',
    model: '2019',
    dailyLabel: '1 to 30 days:',
    price: '17,900,000',
    monthlyLabel: '1 to 30 days:',
    monthlyPrice: '16,200,000',
    deposit: '160 Million Tomans',
    image: 'car4.png',
    category: 'Luxury',
    categories: ['Luxury'],
  },
];

const filterFallbackByCategory = (category) => {
  if (!category || category.toLowerCase() === 'all') {
    return fallbackCars;
  }
  const normalized = category.toLowerCase();
  return fallbackCars.filter(
    (car) =>
      (car.category && car.category.toLowerCase() === normalized) ||
      (Array.isArray(car.categories) &&
        car.categories.some((cat) => cat.toLowerCase() === normalized))
  );
};

export function Viewcar() {
  const navigate = useNavigate();
  const [cars, setCars] = useState(fallbackCars.slice(0, 6));
  const [activeCategory, setActiveCategory] = useState('All');

  const loadCars = async (category, showAll = false) => {
    try {
      const data = await getCars(category, { includeAll: showAll });
      if (Array.isArray(data)) {
        setCars(data);
        return;
      }
    } catch {
      // Fallback to local dataset so filtering still works offline
      setCars(filterFallbackByCategory(category));
    }
  };

  useEffect(() => {
    loadCars('all', false);
  }, []);

  const handleCategoryClick = (category) => {
    setActiveCategory(category);
    loadCars(category, true);
  };

  const handleViewAll = (e) => {
    e.preventDefault();
    setActiveCategory('All');
    loadCars('all', true);
  };

  const handleReserve = (car) => {
    navigate(`/car-details/${car.id}`, { state: { carId: car.id } });
  };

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
          <Button
            variant={activeCategory === 'Economy' ? 'primary' : 'outline-primary'}
            onClick={() => handleCategoryClick('Economy')}
          >
            Economy
          </Button>
          <Button
            variant={activeCategory === 'Luxury' ? 'primary' : 'outline-primary'}
            onClick={() => handleCategoryClick('Luxury')}
          >
            Luxury
          </Button>
          <Button
            variant={activeCategory === 'Popular' ? 'primary' : 'outline-primary'}
            onClick={() => handleCategoryClick('Popular')}
          >
            Popular
          </Button>
        </div>

        <a href="#all-cars" className="blue-link" onClick={handleViewAll}>
          <span>View All</span>
          <img src={arrowright}
            alt="Arrow"
            className="arrow-icon" />
        </a>

      </div>


      <div className="child-container" id="all-cars">

        {cars.map((car) => (
          <div className="car-card" key={car.id}>

            <img src={carImages[car.image] || car1}
              alt={car.shortName || car.name}
              className="car-img" />

            <div className="car-card-body">

              <div>
                <h3 className="car-title">{car.name}</h3>
                <p className="car-model">Model: {car.model}</p>
              </div>

              <div className="price-row">
                <span>Daily</span>
                <strong>{car.dailyLabel || '1 to 30 days:'}</strong>
                <span>{car.price}</span>
              </div>

              <div className="price-row">
                <span>Monthly</span>
                <strong>{car.monthlyLabel || '1 to 30 days:'}</strong>
                <span>{car.monthlyPrice || car.price}</span>
              </div>

              <hr className="car-divider" />

              <div className="guarantee-row">
                <strong>Bail amount:</strong>
                <span>{car.deposit}</span>
              </div>

              <Button className="primary reserve-btn" onClick={() => handleReserve(car)}>Reservation Request</Button>

            </div>
          </div>
        ))}

      </div>

    </section>

  );
}
