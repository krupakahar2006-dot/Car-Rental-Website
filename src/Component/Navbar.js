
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
                <form className="search-form">
                    <input className="search-input" placeholder="Search..." />
                    <button className="search-btn">
                        <img src={search} alt="Search-btn"/>
                    </button>
                </form>

                <Button className="nav-btn">Login</Button>

            </nav>
        </div>
    );
}

export default Navbar;
