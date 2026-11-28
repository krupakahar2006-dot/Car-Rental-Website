import Button from 'react-bootstrap/Button';
import logo from "../assets/Logo.png";
import search from '../assets/search.svg';

function Navbar() {
    return (
        <div className="navbar-container">
            <nav className="navbar">
                <img src={logo} alt="AutoRent Logo" className="logo" />

                <div className="nav-links">
                    <img src={search} alt="Search" className="search-btn" />
                    <a href="#contact" className="navlink">Contact us</a>
                    <a href="#about" className="navlink">About Us</a>
                    <a href="#blog" className="navlink">Blog</a>
                    <a href="#services" className="navlink">Our Services</a>
                    <a href="#booking" className="navlink">Car Booking</a>
                </div>

                <Button className="nav-btn">Login / Sign Up</Button>
            </nav>
        </div>
    );
}

export default Navbar;