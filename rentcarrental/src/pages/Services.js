import Navbar from "../Component/Navbar";
import Footer from '../Component/Footer';
import { Link, useNavigate } from "react-router-dom";
import Button from 'react-bootstrap/Button';
import "../styles/Services.css";

import Contact_banner from '../assets/Contact_banner.webp';
import Services_car from '../assets/Services_car.webp';
import Economy_img from '../assets/Economy.webp';
import Comfort_img from '../assets/Comfort.webp';
import SUV_img from '../assets/SUV.webp';
import Luxury_img from '../assets/Luxury.webp';

import Service_one from '../assets/services_one.svg';
import Service_two from '../assets/services_two.svg';
import Service_three from '../assets/services_three.svg';
import Service_four from '../assets/services_four.svg';
import Service_five from '../assets/services_five.svg';
import Service_six from '../assets/services_six.svg';
import services_checkmark from '../assets/services_checkmark.svg';

export function Services() {
    const navigate = useNavigate();

    return (
        <>
            <section className="Services-hero-section">
                <div className="Services-hero-bg">
                    <img
                        src={Contact_banner}
                        alt="AutoRent Services Banner"
                        className="Services-hero-bg-img"
                    />
                    <div className="Services-hero-overlay"></div>
                </div>

                <Navbar />

                <div className="Services-hero-container">
                    <div className="Services-hero-content">
                        <p>
                            <Link to="/home" className="home-link">Home</Link><span> / Services</span>
                        </p>
                        <h1>AutoRent<span> Services</span></h1>
                        <h6>From self-drive rentals to chauffeur service and special-occasion cars, find the right option for every journey.</h6>
                    </div>
                </div>
            </section>

            <div className="Services-main-section">
                <div className="Services-container">
                    <div className="Services-card">
                        <img src={Service_one} alt="Self-drive rental" />
                        <h6>Self-drive rental</h6>
                        <p>Choose a car, pick it up or have it delivered, and drive at your own pace with flexible daily rates.</p>
                        <Link to="/car-details" className="Services-card-Link">Learn more →</Link>
                    </div>

                    <div className="Services-card">
                        <img src={Service_two} alt="Chauffeur service" />
                        <h6>Chauffeur service</h6>
                        <p>A professional driver for business trips, city tours or long journeys, so you can relax.</p>
                        <Link to="/car-details" className="Services-card-Link">Learn more →</Link>
                    </div>

                    <div className="Services-card">
                        <img src={Service_three} alt="Airport transfer" />
                        <h6>Airport transfer</h6>
                        <p>Meet your car at arrivals or return it on departure, with timing matched to your flight.</p>
                        <Link to="/car-details" className="Services-card-Link">Learn more →</Link>
                    </div>

                    <div className="Services-card">
                        <img src={Service_four} alt="Monthly car rental" />
                        <h6>Monthly car rental</h6>
                        <p>Longer stays at better rates, with maintenance and support handled for you.</p>
                        <Link to="/car-details" className="Services-card-Link">Learn more →</Link>
                    </div>

                    <div className="Services-card">
                        <img src={Service_five} alt="Corporate and event fleet" />
                        <h6>Corporate & event fleet</h6>
                        <p>Vehicles for teams and events, with simple invoicing and a dedicated contact.</p>
                        <Link to="/car-details" className="Services-card-Link">Learn more →</Link>
                    </div>

                    <div className="Services-card">
                        <img src={Service_six} alt="Wedding and special occasions" />
                        <h6>Wedding & special occasions</h6>
                        <p>Decorated, well-kept cars for weddings and celebrations, with or without a driver.</p>
                        <Link to="/car-details" className="Services-card-Link">Learn more →</Link>
                    </div>
                </div>
            </div>


            <div className="Why-get-main-section">
                <div className="Why-get-row">
                    <div className="why-get-img">
                        <img
                            src={Services_car}
                            alt="What you always get"
                            className="why-get-img-tag"
                        />
                    </div>

                    <div className="why-get-text">
                        <p>With every rental</p>
                        <h4>What you <span>always</span> get</h4>

                        <div className="icon-row">
                            <img src={services_checkmark} alt="Checkmark" />
                            <p>Clean, inspected vehicles</p>
                        </div>

                        <div className="icon-row">
                            <img src={services_checkmark} alt="Checkmark" />
                            <p>Transparent pricing, no hidden fees</p>
                        </div>

                        <div className="icon-row">
                            <img src={services_checkmark} alt="Checkmark" />
                            <p>24/7 customer support</p>
                        </div>

                        <div className="icon-row">
                            <img src={services_checkmark} alt="Checkmark" />
                            <p>Door-to-door delivery and pickup</p>
                        </div>
                    </div>
                </div>
            </div>


            <div className="viewcar-header pick-main-section">
                <p className="viewcar-subtitle">PICK YOUR STYLE</p>

                <h2 className="viewcar-title">
                    Our <span>fleet</span>
                </h2>

                <div className="fleet-container">
                    <div className="fleet-div">
                        <div className="fleet-img-div-Economy">
                            <img
                                src={Economy_img}
                                alt="Economy car"
                                className="fleet-img-tag"
                            />
                        </div>
                        <div className="fleet-text">
                            <h4>Economy</h4>
                            <p>Efficient and easy to park, ideal for city trips.</p>
                            <p>From<span> 6,900,000 </span>/ day</p>
                            <Button className="primary reserve-btn" onClick={() => navigate('/car-details/5')}>Request booking</Button>
                        </div>
                    </div>

                    <div className="fleet-div">
                        <div className="fleet-img-div-Comfort">
                            <img
                                src={Comfort_img}
                                alt="Comfort car"
                                className="fleet-img-tag"
                            />
                        </div>
                        <div className="fleet-text">
                            <h4>Comfort</h4>
                            <p>More space and a smoother ride for longer drives.</p>
                            <p>From<span> 8,500,000 </span>/ day</p>
                            <Button className="primary reserve-btn" onClick={() => navigate('/car-details/1')}>Request booking</Button>
                        </div>
                    </div>

                    <div className="fleet-div">
                        <div className="fleet-img-div-suv">
                            <img
                                src={SUV_img}
                                alt="SUV car"
                                className="fleet-img-tag"
                            />
                        </div>
                        <div className="fleet-text">
                            <h4>SUV</h4>
                            <p>Room for family and luggage on any road.</p>
                            <p>From<span> 14,200,000 </span>/ day</p>
                            <Button className="primary reserve-btn" onClick={() => navigate('/car-details/2')}>Request booking</Button>
                        </div>
                    </div>

                    <div className="fleet-div">
                        <div className="fleet-img-div-Luxury">
                            <img
                                src={Luxury_img}
                                alt="Luxury car"
                                className="fleet-img-tag"
                            />
                        </div>
                        <div className="fleet-text">
                            <h4>Luxury</h4>
                            <p>Premium cars for special days and statement arrivals.</p>
                            <p>From<span> 13,500,000 </span>/ day</p>
                            <Button className="primary reserve-btn" onClick={() => navigate('/car-details/6')}>Request booking</Button>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </>
    );
}
