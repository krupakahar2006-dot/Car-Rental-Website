import Navbar from "../Component/Navbar";
import Footer from "../Component/Footer";
import "../styles/pdp.css";
import { Cardetail } from '../Component/Cardetail';
import { Link } from 'react-router-dom';
import { Caryoumaylike } from "../Component/Caryoumaylike";

export function PDP() {
    return (
        <>
            <section className="hero-section">

                <Navbar />

                <div className="hero-content">
                    <h2>Car Rental</h2>

                    <p>
                        <Link to="/home" className="home-link">Home</Link>
                        <span> › </span>
                        Car Rental
                    </p>
                </div>

            </section>

            <section className="pdp-section">
                <Cardetail />
                <Caryoumaylike/>
            </section>

            <Footer />
        </>
    )
}