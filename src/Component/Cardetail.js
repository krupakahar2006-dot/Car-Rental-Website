import mercedes_sedan from '../assets/mercedes_sedan.webp'
import 'bootstrap-icons/font/bootstrap-icons.css';
import mercedes_sedan_1 from '../assets/mercedes_rear_1.webp'
import mercedes_sedan_2 from '../assets/mercedes_rear_2.webp'
import mercedes_sedan_3 from '../assets/mercedes_rear_3.webp'
import mercedes_sedan_4 from '../assets/mercedes_rear_4.webp'
import mercedes_sedan_5 from '../assets/mercedes_rear_5.webp'
import '../styles/CarDetails.css'


import car_parts from '../assets/car-parts.svg'
import arrow_swap from '../assets/arrow_swap.svg'
import Vector from '../assets/Vector.svg'
import Fuel_icon from '../assets/Fuel_icon.svg'
import Capacity from '../assets/Capacity.svg'
import Steering from '../assets/Steering.svg'
import Model from '../assets/Model.svg'
import Avtar from '../assets/Avtar_img.png'


export function Cardetail() {
    return (
        <>
            <div className="container car-details-page">
                <div className="row">

                    {/* LEFT SECTION - BOOKING FORM */}
                    <div className="col-lg-4 col-md-5">
                        <div className="booking-card">

                            <h5>Reservation Details</h5>

                            <div className="booking-tabs">
                                <button className="Car-Booking-Butoon">Daily Rental</button>
                                <button className="Car-Booking-Butoon">Monthly Rental</button>
                            </div>

                            <label>Pickup Location</label>
                            <select className="form-select">
                                <option>Select Pickup Location</option>
                                <option>Ahmedabad</option>
                                <option>Surat</option>
                            </select>

                            <label>Return Location</label>
                            <select className="form-select">
                                <option>Select Return Location</option>
                                <option>Ahmedabad</option>
                                <option>Surat</option>
                            </select>

                            <label>Pickup Date</label>
                            <input type="date" className="form-control" />

                            <label>Pickup Time</label>
                            <input type="time" className="form-control" />

                            <label>Return Date</label>
                            <input type="date" className="form-control" />

                            <label>Return Time</label>
                            <input type="time" className="form-control" />

                            <div className="booking-option">
                                <label>
                                    <input type="radio" name="delivery" defaultChecked />
                                    Self Pickup
                                </label>

                                <label>
                                    <input type="radio" name="delivery" />
                                    Home Delivery
                                </label>
                            </div>

                            <button className="booking-btn">
                                Book This Car
                            </button>

                        </div>
                    </div>


                    {/* RIGHT SECTION - CAR DETAILS */}
                    <div className="col-lg-8 col-md-7">

                        {/* CAR HEADER */}
                        <div className="detail-card">
                            <div className="car-main-div">
                                <h5 className="coverage-title">Benz S500</h5>

                                <div className="car-rating ">
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star filled">★</span>
                                    <span className="star empty">☆</span>
                                </div>
                            </div>

                            <div className="title-line">
                                <span></span>
                            </div>

                            {/* Car Information */}
                            <div className="car-header-info">

                                {/* Driver Age */}
                                <div className="car-info-item">
                                    <div className="car-check">
                                        <i className="bi bi-check"></i>
                                    </div>

                                    <span>
                                        Min. Driver Age: 25 Years
                                    </span>
                                </div>

                                {/* Capacity */}
                                <div className="car-info-item">
                                    <div className="car-check">
                                        <i className="bi bi-check"></i>
                                    </div>

                                    <span>
                                        Capacity: 4 Passengers
                                    </span>
                                </div>

                                {/* Luggage */}
                                <div className="car-info-item">
                                    <div className="car-check">
                                        <i className="bi bi-check"></i>
                                    </div>

                                    <span>
                                        Luggage: 2 large Bags
                                    </span>
                                </div>

                            </div>
                        </div>


                        {/* CAR IMAGE GALLERY */}
                        <div className="detail-card car-gallery">

                            <img
                                src={mercedes_sedan}
                                className="main-car-img"
                                alt="Mercedes car"
                            />

                            <div className="car-thumbnails">
                                <img src={mercedes_sedan_1} alt="Car front" />
                                <img src={mercedes_sedan_2} alt="Car side" />
                                <img src={mercedes_sedan_3} alt="Car interior" />
                                <img src={mercedes_sedan_4} alt="Car seats" />
                                <img src={mercedes_sedan_5} alt="Car back" />
                            </div>

                        </div>

                        {/* car Coverage Options */}
                        <div className="detail-card">

                            <h5 className="coverage-title">Coverage Options</h5>

                            <div className="title-line">
                                <span></span>
                            </div>

                            <div className="coverage-table">

                                {/* Header */}
                                <div className="coverage-row coverage-header">
                                    <div>Feature</div>

                                    <div>
                                        <label className="insurance-option">
                                            <input type="radio" name="insurance" defaultChecked />
                                            Basic Insurance
                                        </label>
                                    </div>

                                    <div>
                                        <label className="insurance-option">
                                            <input type="radio" name="insurance" />
                                            Full Insurance
                                        </label>
                                    </div>
                                </div>

                                {/* Price */}
                                <div className="coverage-row">
                                    <div>Price</div>
                                    <div>0</div>
                                    <div>32,045,275</div>
                                </div>

                                {/* Security Deposit */}
                                <div className="coverage-row">
                                    <div>Security Deposit</div>
                                    <div>250,000,000</div>
                                    <div>250,000,000</div>
                                </div>

                                {/* Minor Damage */}
                                <div className="coverage-row">
                                    <div>Max Minor Damage Liability</div>
                                    <div>250,000,000</div>
                                    <div>50,000,000</div>
                                </div>

                                {/* Major Damage */}
                                <div className="coverage-row">
                                    <div>Max Major Damage Liability</div>
                                    <div>1,500,000,000</div>
                                    <div>500,000,000</div>
                                </div>

                                {/* Depreciation */}
                                <div className="coverage-row">
                                    <div>Car Depreciation in Accident</div>
                                    <div>In Full</div>
                                    <div>Not Charged</div>
                                </div>

                                {/* Downtime */}
                                <div className="coverage-row last-row">
                                    <div>Car Downtime / Off-road Fee</div>
                                    <div>All days of downtime<br />at rental price</div>
                                    <div>Half of rental price<br />Max 30 days</div>
                                </div>

                            </div>
                        </div>


                        {/* CAR SPECIFICATIONS */}
                        <div className="detail-card">

                            <h5 className="coverage-title">Specifications</h5>

                            <div className="title-line">
                                <span></span>
                            </div>

                            <div className="row specifications-grid">

                                {/* Mileage */}
                                <div className="col-lg-4 col-md-6 col-12">
                                    <div className="specification-item">
                                        <div className="specification-icon">
                                            <img src={car_parts} alt='car parts' />
                                        </div>
                                        <div className="specification-info">
                                            <h5>Mileage</h5>
                                            <p>12 km</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Transmission */}
                                <div className="col-lg-4 col-md-6 col-12">
                                    <div className="specification-item">
                                        <div className="specification-icon">
                                            <img src={Vector} alt='car transmission' />
                                        </div>
                                        <div className="specification-info">
                                            <h5>Transmission</h5>
                                            <p>Automatic</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Fuel Type */}
                                <div className="col-lg-4 col-md-6 col-12">
                                    <div className="specification-item">
                                        <div className="specification-icon">
                                            <img src={Fuel_icon} alt='car fuel' />
                                        </div>
                                        <div className="specification-info">
                                            <h5>Fuel Type</h5>
                                            <p>Petrol</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Capacity */}
                                <div className="col-lg-4 col-md-6 col-12">
                                    <div className="specification-item">
                                        <div className="specification-icon">
                                            <img src={Capacity} alt='car capacity' />
                                        </div>
                                        <div className="specification-info">
                                            <h5>Capacity</h5>
                                            <p>4 Seats</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Steering */}
                                <div className="col-lg-4 col-md-6 col-12">
                                    <div className="specification-item">
                                        <div className="specification-icon">
                                            <img src={Steering} alt='car steering' />
                                        </div>
                                        <div className="specification-info">
                                            <h5>Steering</h5>
                                            <p>Hydraulic</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Model */}
                                <div className="col-lg-4 col-md-6 col-12">
                                    <div className="specification-item">
                                        <div className="specification-icon">
                                            <img src={Model} alt='car modle' />
                                        </div>
                                        <div className="specification-info">
                                            <h5>Model</h5>
                                            <p>2014</p>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>

                        {/* FEATURES */}
                        <div className="detail-card">

                            <h5 className="coverage-title">Features</h5>

                            <div className="title-line">
                                <span></span>
                            </div>

                            <div className="row features-list">

                                <div className="col-md-4 col-12">
                                    <div className="feature-item">
                                        <div className="feature-icon">
                                            <img src={arrow_swap} alt="Feature icon" />
                                        </div>
                                        <p>Air Conditioning</p>
                                    </div>
                                </div>

                                <div className="col-md-4 col-12">
                                    <div className="feature-item">
                                        <div className="feature-icon">
                                            <img src={arrow_swap} alt="Feature icon" />
                                        </div>
                                        <p>Power Steering</p>
                                    </div>
                                </div>

                                <div className="col-md-4 col-12">
                                    <div className="feature-item">
                                        <div className="feature-icon">
                                            <img src={arrow_swap} alt="Feature icon" />
                                        </div>
                                        <p>Bluetooth</p>
                                    </div>
                                </div>

                                <div className="col-md-4 col-12">
                                    <div className="feature-item">
                                        <div className="feature-icon">
                                            <img src={arrow_swap} alt="Feature icon" />
                                        </div>
                                        <p>GPS Navigation</p>
                                    </div>
                                </div>

                                <div className="col-md-4 col-12">
                                    <div className="feature-item">
                                        <div className="feature-icon">
                                            <img src={arrow_swap} alt="Feature icon" />
                                        </div>
                                        <p>Sunroof</p>
                                    </div>
                                </div>

                                <div className="col-md-4 col-12">
                                    <div className="feature-item">
                                        <div className="feature-icon">
                                            <img src={arrow_swap} alt="Feature icon" />
                                        </div>
                                        <p>Airbags</p>
                                    </div>
                                </div>

                            </div>
                        </div>


                        {/* ABOUT CAR */}
                        <div className="detail-card">
                            <h5 className="coverage-title">About This Car</h5>

                            <div className="title-line">
                                <span></span>
                            </div>

                            <h4 className="ABOUT-title">Benz S500 Car Rental</h4>
                            <p className="description">
                                Renting a Benz S500 offers a full-size luxury flagship sedan from Mercedes-Benz.
                                The first generation of the S-Class was introduced in 1972. Although in prior years,
                                the German manufacturer Mercedes-Benz included other luxury cars in its product lineup
                                under different names, this generation of the S-Class made its public debut at the 2006
                                Detroit Auto Show. Currently, models of this car are available in the Otorent collection.
                                The full electronic suspension system, which makes road bumps virtually unnoticeable, is one of
                                the unique features of this vehicle. For this reason, it is an excellent choice for out-of-town
                                trips and, due to its elegance,is also considered among luxury ceremonial vehicles.
                            </p>
                        </div>



                        {/* REVIEWS */}
                        <div className="detail-card">

                            <h5 className="coverage-title">Reviews</h5>

                            <div className="title-line">
                                <span></span>
                            </div>

                            <div className="review-box">

                                <div className="review-header">

                                    <div className="review-user">
                                        <div className="review-avatar">
                                            <img src={Avtar} alt="User avatar"></img>
                                        </div>

                                        <span className="review-date">
                                            Mar 12, 2024
                                        </span>
                                    </div>

                                    <div className="review-rating">
                                        <span>4.2</span>
                                        <i className="bi bi-star-fill"></i>
                                    </div>

                                </div>

                                <p className="review-text">
                                    It was excellent! I highly recommend renting a car
                                    from you at least once.
                                </p>

                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}