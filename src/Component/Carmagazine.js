import { useEffect, useState } from 'react';
import article1 from '../assets/article1.webp';
import article2 from '../assets/article2.webp';
import article3 from '../assets/article3.webp';
import familyCar from '../assets/Family-Car.webp';
import economyImg from '../assets/Economy.webp';
import comfortImg from '../assets/Comfort.webp';
import suvImg from '../assets/SUV.webp';
import luxuryImg from '../assets/Luxury.webp';
import servicesCarImg from '../assets/Services_car.webp';
import mercedesSedanImg from '../assets/mercedes_sedan.webp';
import familyRoadTripImg from '../assets/family-road-trip.png';
import economyFuelSavingsImg from '../assets/economy-car-rental-fuel-savings.png';
import longDistanceSedanImg from '../assets/long-distance-sedan-comparison.png';
import suvVsSedanImg from '../assets/suv-vs-sedan-rental-guide.png';
import luxuryWeddingsImg from '../assets/luxury-car-weddings-events.png';
import airportVsDoorstepImg from '../assets/airport-pickup-vs-doorstep-delivery.png';
import scenicWeekendRoutesImg from '../assets/scenic-weekend-routes-flagship-sedan.webp';
import clock from '../assets/clock.svg';
import eyes from '../assets/eyes_icon.svg';
import arrowright from '../assets/arrow-right.svg';
import '../styles/Carmagazine.css';
import { Link } from 'react-router-dom';
import { getArticles } from '../services/api';
import { resolveMediaUrl } from '../utils/imageUrl';

const blogImages = {
    'Family-Car.webp': familyCar,
    'article1.webp': article1,
    'article2.webp': article2,
    'article3.webp': article3,
    'Economy.webp': economyImg,
    'Comfort.webp': comfortImg,
    'SUV.webp': suvImg,
    'Luxury.webp': luxuryImg,
    'Services_car.webp': servicesCarImg,
    'mercedes_sedan.webp': mercedesSedanImg,
    'family-road-trip.png': familyRoadTripImg,
    'economy-car-rental-fuel-savings.png': economyFuelSavingsImg,
    'long-distance-sedan-comparison.png': longDistanceSedanImg,
    'suv-vs-sedan-rental-guide.png': suvVsSedanImg,
    'luxury-car-weddings-events.png': luxuryWeddingsImg,
    'airport-pickup-vs-doorstep-delivery.png': airportVsDoorstepImg,
    'scenic-weekend-routes-flagship-sedan.webp': scenicWeekendRoutesImg,
};

const fallbackArticles = [
    {
        id: 2,
        title: 'Various Ways to Rent a Car',
        excerpt: "Today, with changes in people's lifestyles and economic conditions, societal needs and access have undergone transformations...",
        readTime: '3 Min',
        views: '1,213',
        image: 'article1.webp',
    },
    {
        id: 3,
        title: 'Different Methods for Car Rental',
        excerpt: "Today, with changes in people's lifestyles and economic conditions, societal needs and access have undergone transformations...",
        readTime: '3 Min',
        views: '1,213',
        image: 'article2.webp',
    },
    {
        id: 4,
        title: 'Choosing the Right Car for Family Road Trips',
        excerpt: 'Learn how to balance passenger seating, trunk volume, fuel efficiency, and safety features before your next highway getaway.',
        readTime: '6 Min',
        views: '2,104',
        image: 'family-road-trip.png',
    },
];

export function Carmagazine() {
    const [articles, setArticles] = useState(fallbackArticles);

    useEffect(function () {
        let isMounted = true;
        getArticles()
            .then(function (data) {
                if (!isMounted || !Array.isArray(data) || data.length === 0) return;
                setArticles(data.filter(function (b) { return !b.featured; }).slice(0, 3));
            })
            .catch(function () {
                // Keep fallback articles silently if backend is unreachable
            });

        return function () {
            isMounted = false;
        };
    }, []);

    function handleImgError(e) {
        e.currentTarget.onerror = null;
        e.currentTarget.src = article1;
    }

    return (
        <section className="magazine-section">
            <div className="magazine-container">
                <div className="magazine-header">
                    <div className="magazine-heading-group">
                        <p className="viewcar-subtitle">OUR ARTICLES</p>
                        <h2 className="viewcar-title">
                            <span>CAR</span> MAGAZINE
                        </h2>
                    </div>

                    <Link to="/Blog" className="blue-link">
                        <span>View All</span>
                        <img src={arrowright} alt="Arrow" className="arrow-icon" />
                    </Link>
                </div>

                <div className="magazine-grid">
                    {articles.map((article) => (
                        <Link to={`/blog/${article.id}`} className="magazine-card" key={article.id}>
                            <div className="magazine-img-wrapper">
                                <img
                                    src={resolveMediaUrl(article.image, blogImages, article1)}
                                    alt={article.title}
                                    className="magazine-img"
                                    onError={handleImgError}
                                />
                            </div>

                            <div className="magazine-content">
                                <h3 className="magazine-card-title">{article.title}</h3>
                                <p className="magazine-card-desc">{article.excerpt || article.subtitle}</p>

                                <div className="magazine-meta">
                                    <span className="meta-item">
                                        <span><img src={clock} alt="clock_icon" /></span> {article.readTime}
                                    </span>
                                    <span className="meta-item">
                                        <span><img src={eyes} alt="eyes_icon" className="meta-icon" /></span> {article.views}
                                    </span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
