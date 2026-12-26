import { useEffect, useState } from 'react';
import '../styles/Viewcarsection.css'
import '../styles/Caryoumaylike.css'
import Button from 'react-bootstrap/Button';
import { Link, useNavigate } from 'react-router-dom';

import arrowright from '../assets/arrow-right.svg';
import car1 from '../assets/car1.webp';
import car2 from '../assets/car2.webp';
import car3 from '../assets/car3.webp';
import car4 from '../assets/car4.webp';
import car5 from '../assets/car5.webp';
import car6 from '../assets/car6.webp';
import { getCars } from '../services/api';
import { resolveMediaUrl } from '../utils/imageUrl';

const carImages = {
    'car1.webp': car1,
    'car2.webp': car2,
    'car3.webp': car3,
    'car4.webp': car4,
    'car5.webp': car5,
    'car6.webp': car6,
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
        image: 'car1.webp',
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
        image: 'car5.webp',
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
        image: 'car2.webp',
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
                const preferredIds = [1, 5, 2];
                const picked = preferredIds
                    .map((id) => data.find((c) => c.id === id))
                    .filter(Boolean);
                setCars(picked.length > 0 ? picked : data.slice(0, 3));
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

                    <Link to="/home#all-cars" className="blue-link">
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
                                <img
                                    src={resolveMediaUrl(car.image, carImages, car1)}
                                    alt={car.shortName || car.name}
                                    className="car-img"
                                    onError={function (e) {
                                        e.currentTarget.onerror = null;
                                        e.currentTarget.src = car1;
                                    }}
                                />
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
