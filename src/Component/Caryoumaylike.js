import '../styles/Viewcarsection.css'
import '../styles/Caryoumaylike.css'
import Button from 'react-bootstrap/Button';
import { Link } from 'react-router-dom';

import arrowright from '../assets/arrow-right.svg';
import car1 from '../assets/car1.png';
import car5 from '../assets/car5.png';
import car2 from '../assets/car2.png';

export function Caryoumaylike() {
    return (
        <>
            <section className="viewcar-section ">

                <div className="filter-div header-Section">

                    <Link to="#pdp" className="blue-link">
                        <span>See more</span>
                        <img
                            src={arrowright}
                            alt="Arrow"
                            className="arrow-icon"
                        /></Link>

                        <p className='car-p'>Cars you might like</p>

                </div>


                <div className="child-container" id="all-cars">
                    <div className="car-card">

                        <img src={car1}
                            alt="Genesis Coupe"
                            className="car-img" />

                        <div className="car-card-body">

                            <div>
                                <h3 className="car-title">Genesis Coupe for rent</h3>
                                <p className="car-model">Model: 2016</p>
                            </div>

                            <div className="price-row">
                                <span>Daily</span>
                                <strong>1 to 30 days:</strong>
                                <span>8,500,000</span>
                            </div>

                            <div className="price-row">
                                <span>Monthly</span>
                                <strong>1 to 30 days:</strong>
                                <span>8,500,000</span>
                            </div>

                            <hr className="car-divider" />

                            <div className="guarantee-row">
                                <strong>Bail amount:</strong>
                                <span>80 Million Tomans</span>
                            </div>

                            <Button className="primary reserve-btn">Reservation Request</Button>

                        </div>
                    </div>



                    <div className="car-card">

                        <img src={car5}
                            alt="Genesis Coupe"
                            className="car-img" />

                        <div className="car-card-body">

                            <div>
                                <h3 className="car-title">2014 Hyundai Tucson for rent</h3>
                                <p className="car-model">Model: 2016</p>
                            </div>

                            <div className="price-row">
                                <span>Daily</span>
                                <strong>1 to 30 days:</strong>
                                <span>8,500,000</span>
                            </div>

                            <div className="price-row">
                                <span>Monthly</span>
                                <strong>1 to 30 days:</strong>
                                <span>8,500,000</span>
                            </div>

                            <hr className="car-divider" />

                            <div className="guarantee-row">
                                <strong>Bail amount:</strong>
                                <span>80 Million Tomans</span>
                            </div>

                            <Button className="primary reserve-btn">Reservation Request</Button>

                        </div>
                    </div>


                    <div className="car-card">

                        <img src={car2}
                            alt="Genesis Coupe"
                            className="car-img" />

                        <div className="car-card-body">
                            <div>
                                <h3 className="car-title">Toyota Land Cruiser rental in Tehran 2013</h3>
                                <p className="car-model">Model: 2016</p>
                            </div>

                            <div className="price-row">
                                <span>Daily</span>
                                <strong>1 to 30 days:</strong>
                                <span>8,500,000</span>
                            </div>

                            <div className="price-row">
                                <span>Monthly</span>
                                <strong>1 to 30 days:</strong>
                                <span>8,500,000</span>
                            </div>

                            <hr className="car-divider" />

                            <div className="guarantee-row">
                                <strong>Bail amount:</strong>
                                <span>80 Million Tomans</span>
                            </div>

                            <Button className="primary reserve-btn">Reservation Request</Button>

                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}       