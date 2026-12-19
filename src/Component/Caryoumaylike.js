import { useEffect, useState } from 'react';
import '../styles/Viewcarsection.css'
import '../styles/Caryoumaylike.css'
import Button from 'react-bootstrap/Button';
import { Link, useNavigate } from 'react-router-dom';

import arrowright from '../assets/arrow-right.svg';
import car1 from '../assets/car1.png';
import car2 from '../assets/car2.png';
import car3 from '../assets/car3.png';
import car4 from '../assets/car4.png';
import car5 from '../assets/car5.png';
import car6 from '../assets/car6.png';
import { getCars } from '../services/api';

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
    },
];

export function Caryoumaylike() {
    const navigate = useNavigate();
    const [cars, setCars] = useState(fallbackCars);

    useEffect(() => {
        let isMounted = true;
        getCars('all', { includeAll: false })
            .then((data) => {
                if (!isMounted || !Array.isArray(data) || data.length === 0) return;
                setCars(data.slice(0, 6));
            })
            .catch(() => {
                // Keep fallback cars if backend is unreachable
            });

        return () => {
            isMounted = false;
        };
    }, []);

    const handleOpenCar = (carId) => {
        navigate(`/car-details/${carId}`, { state: { carId } });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <>
            <section className="viewcar-section ">

                <div className="filter-div header-Section">

                    <Link to="/#all-cars" className="blue-link">
                        <span>See more</span>
                        <img
                            src={arrowright}
                            alt="Arrow"
                            className="arrow-icon"
                        /></Link>

                        <p className='car-p'>Cars you might like</p>

                </div>


                <div className="child-container" id="all-cars">
                    {cars.map((car) => (
                        <div className="car-card" key={car.id}>

                            <Link
                                to={`/car-details/${car.id}`}
                                state={{ carId: car.id }}
                                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                            >
                                <img src={carImages[car.image] || car1}
                                    alt={car.shortName || car.name}
                                    className="car-img" />
                            </Link>

                            <div className="car-card-body">

                                <div>
                                    <h3 className="car-title">
                                        <Link
                                            to={`/car-details/${car.id}`}
                                            state={{ carId: car.id }}
                                            style={{ color: 'inherit', textDecoration: 'none' }}
                                            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                                        >
                                            {car.name}
                                        </Link>
                                    </h3>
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

                                <Button
                                    className="primary reserve-btn"
                                    onClick={() => handleOpenCar(car.id)}
                                >
                                    Reservation Request
                                </Button>

                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </>
    )
}
