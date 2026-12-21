import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from 'react-bootstrap/Button';
import logo from "../assets/Logo.webp";
import searchIcon from '../assets/search.svg';
import car1 from '../assets/car1.webp';
import car2 from '../assets/car2.webp';
import car3 from '../assets/car3.webp';
import car4 from '../assets/car4.webp';
import car5 from '../assets/car5.webp';
import car6 from '../assets/car6.webp';
import mercedesSedan from '../assets/mercedes_sedan.webp';
import { searchCars } from '../services/api';
import "../styles/Navbar.css";

const carThumbMap = {
    'car1.webp': car1,
    'car2.webp': car2,
    'car3.webp': car3,
    'car4.webp': car4,
    'car5.webp': car5,
    'car6.webp': car6,
    'mercedes_sedan.webp': mercedesSedan,
};

function Navbar() {
    const navigate = useNavigate();
    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);
    const [showResults, setShowResults] = useState(false);
    const [loading, setLoading] = useState(false);
    const [currentUser, setCurrentUser] = useState(function () {
        try {
            const raw = localStorage.getItem('autorent_user');
            return raw ? JSON.parse(raw) : null;
        } catch {
            return null;
        }
    });
    const searchWrapRef = useRef(null);

    function handleAuthButtonClick() {
        if (currentUser) {
            localStorage.removeItem('autorent_token');
            localStorage.removeItem('autorent_user');
            setCurrentUser(null);
            navigate('/');
            return;
        }
        navigate('/login');
    }

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (searchWrapRef.current && !searchWrapRef.current.contains(event.target)) {
                setShowResults(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    useEffect(() => {
        const trimmed = query.trim();
        if (!trimmed) {
            setResults([]);
            setShowResults(false);
            return;
        }

        const timer = setTimeout(async () => {
            try {
                setLoading(true);
                const data = await searchCars(trimmed);
                setResults(Array.isArray(data) ? data : []);
                setShowResults(true);
            } catch {
                setResults([]);
                setShowResults(true);
            } finally {
                setLoading(false);
            }
        }, 250);

        return () => clearTimeout(timer);
    }, [query]);

    const handleSearchSubmit = async (e) => {
        e.preventDefault();
        const trimmed = query.trim();
        if (!trimmed) return;

        try {
            setLoading(true);
            const data = await searchCars(trimmed);
            const list = Array.isArray(data) ? data : [];
            setResults(list);
            setShowResults(true);
            if (list.length === 1) {
                setShowResults(false);
                navigate(`/car-details/${list[0].id}`, { state: { carId: list[0].id } });
            }
        } catch {
            setResults([]);
            setShowResults(true);
        } finally {
            setLoading(false);
        }
    };

    const handleSelectCar = (car) => {
        setShowResults(false);
        setQuery('');
        navigate(`/car-details/${car.id}`, { state: { carId: car.id } });
    };

    return (
        <div className="navbar-container">
            <nav className="navbar">
                <Link to="/">
                    <img className="logo" src={logo} alt='Logo'/>
                </Link>

                <input type="checkbox" id="menu-toggle"
                    className="menu-checkbox" />

                <label htmlFor="menu-toggle" className="hamburger">
                    <span></span>
                    <span></span>
                    <span></span>
                </label>

                {/* Only links inside dropdown */}
                <div className="nav-menu">
                    <div className="nav-links">
                        <Link to="/Contactus" className="navlink">Contact us</Link>
                        <Link to="/Aboutus" className="navlink">About Us</Link>
                        <Link to="/Blog" className="navlink">Blog</Link>
                        <Link to="/Services" className="navlink">Our Services</Link>
                        <Link to="/car-details" className="navlink">Car Rental</Link>
                    </div>
                </div>

                {/* Outside dropdown */}
                <div className="search-wrap" ref={searchWrapRef}>
                    <form className="search-form" onSubmit={handleSearchSubmit}>
                        <input
                            id="navbar-car-search"
                            name="carSearch"
                            className="search-input"
                            placeholder="Search..."
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            onFocus={() => {
                                if (query.trim()) setShowResults(true);
                            }}
                            aria-label="Search cars"
                        />
                        <button type="submit" className="search-btn" aria-label="Submit search">
                            <img src={searchIcon} alt="Search-btn"/>
                        </button>
                    </form>

                    {showResults && (
                        <div className="search-results-dropdown">
                            {loading ? (
                                <div className="search-result-empty">Searching...</div>
                            ) : results.length === 0 ? (
                                <div className="search-result-empty">No cars found for "{query}"</div>
                            ) : (
                                results.slice(0, 6).map((car) => (
                                    <button
                                        key={car.id}
                                        type="button"
                                        className="search-result-item"
                                        onClick={() => handleSelectCar(car)}
                                    >
                                        <img
                                            src={carThumbMap[car.image] || car1}
                                            alt={car.shortName || car.name}
                                            className="search-result-thumb"
                                        />
                                        <span className="search-result-info">
                                            <span className="search-result-title">{car.name}</span>
                                            <span className="search-result-meta">
                                                {car.category} · {car.price}/day
                                            </span>
                                        </span>
                                    </button>
                                ))
                            )}
                        </div>
                    )}
                </div>

                <Button className="nav-btn" onClick={handleAuthButtonClick}>
                    {currentUser ? 'Logout' : 'Login'}
                </Button>

            </nav>
        </div>
    );
}

export default Navbar;
