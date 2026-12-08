import car from '../assets/car_image_4k.png';
import one from '../assets/One.png';
import car_icon from '../assets/car_icon.svg';
import Three from '../assets/Three.png';
import pay_icon from '../assets/pay_icon.svg';
import tow from '../assets/Two.png';
import calendar_icon from '../assets/calendar_icon.svg';
import four from '../assets/Four.png';
import receive_icon from '../assets/receive_icon.svg';
import '../styles/Howtorent.css';


export function Howtorent() {
    return (
        <section className="mt-5">
            <div style={{ textAlign: "center", padding: "0 16px" }}>
                <p className="reviews-subtitle">HOW TO BOOK ON THE WEBSITE</p>
                <h2 style={{ color: "black", fontWeight: "700" }}>
                    How to reserve a car on the <span style={{ color: "#FFC349" }}>AutoRent website?</span>
                </h2>
            </div>

            <div className="main-Container">
                {/* Left Column: Step 1 & Step 3 */}
                <div className="steps-column">
                    <div className="step-card">
                        <div className="icon-container">
                            <img src={one} alt="Step 1" className="step-number-img" />
                            <div className="step-icon-svg">
                                <img src={car_icon} alt="Choose vehicle icon" style={{ width: "32px" }} />
                            </div>
                        </div>
                        <div className="step-text">
                            <h3><span className="gold-text">Choose</span> your vehicle.</h3>
                            <p>Select the car you want based on your travel needs and preferences.</p>
                        </div>
                    </div>

                    <div className="step-card">
                        <div className="icon-container">
                            <img src={Three} alt="Step 3" className="step-number-img" />
                            <div className="step-icon-svg">
                                <img src={pay_icon} alt="Pay rental fee icon" style={{ width: "32px" }} />
                            </div>
                        </div>
                        <div className="step-text">
                            <h3><span className="gold-text">Pay</span> the rental fee.</h3>
                            <p>Complete your payment securely using an online wallet or any major debit/credit card.</p>
                        </div>
                    </div>
                </div>

                {/* Center Column: Car Image */}
                <div className="car-column">
                    <img src={car} alt="Car Top View" className="img-car" />
                </div>

                {/* Right Column: Step 2 & Step 4 */}
                <div className="steps-column">
                    <div className="step-card">
                        <div className="icon-container">
                            <img src={tow} alt="Step 2" className="step-number-img" />
                            <div className="step-icon-svg">
                                <img src={calendar_icon} alt="Set delivery date icon" style={{ width: "32px" }} />
                            </div>
                        </div>
                        <div className="step-text">
                            <h3>Set the <span className="gold-text">delivery date.</span></h3>
                            <p>Select your desired date and time from the calendar and reserve.</p>
                        </div>
                    </div>

                    <div className="step-card">
                        <div className="icon-container">
                            <img src={four} alt="Step 4" className="step-number-img" />
                            <div className="step-icon-svg">
                                <img src={receive_icon} alt="Receive the car icon" style={{ width: "32px" }} />
                            </div>
                        </div>
                        <div className="step-text">
                            <h3><span className="gold-text">Receive</span> the car.</h3>
                            <p>Receive your car at the specified time and location.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}