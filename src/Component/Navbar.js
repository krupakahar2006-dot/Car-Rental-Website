import { Link } from 'react-router-dom';
import Button from 'react-bootstrap/Button';
import logo from "../assets/Logo.png";
import search from '../assets/search.svg';
import "../styles/Navbar.css";

function Navbar() {
    return (
        <div className="navbar-container">
            <nav className="navbar">
                <Link to="/">
                    <img src={logo} alt="AutoRent Logo" className="logo" />
                </Link>
                
                <input
                    type="checkbox"
                    id="menu-toggle"
                    className="menu-checkbox"
                />

                <label htmlFor="menu-toggle" className="hamburger">
                    <span></span>
                    <span></span>
                    <span></span>
                </label>
                
                {/* Navigation */}
                <div className="nav-menu">
                    <div className="nav-links">
                        <Link to="/Contactus" className="navlink">Contact us</Link>
                        <Link to="/Aboutus" className="navlink">About Us</Link>
                        <Link to="/Blog" className="navlink">Blog</Link>
                        <Link to="/Services" className="navlink">Our Services</Link>
                        <Link to="/car-details" className="navlink">Car Rental</Link>
                    </div>
                </div>
                <img src={search} alt="Search" className="search-btn" />
                <Button className="nav-btn">
                    Login / Sign Up
                </Button>
            </nav>
        </div>
    );
}

export default Navbar;