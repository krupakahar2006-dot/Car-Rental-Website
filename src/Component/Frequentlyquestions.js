import question_img from '../assets/ASKEDQUESTIONS.png';
import add from '../assets/add-square.svg';
import '../styles/Frequentlyquestion.css';


export function Frequentlyquestions() {

    return (
        <section className="mt-5">
            <div style={{ textAlign: "center", padding: "0 16px" }}>
                <p className="reviews-subtitle">ANSWER THE MOST FREQUENTLY ASKED QUESTIONS</p>
                <h2 style={{ color: "black", fontWeight: "700" }}>
                    Frequently Asked<span style={{ color: "#FFC349" }}> Questions</span>
                </h2>
            </div>

            <div className="faq-container">
                <img src={question_img} alt="FAQ" className="question_img" />

                <div className="main-question-container">
                            <div
                                className="question-container card"
                                style={{ flexDirection: "column", alignItems: "flex-start" }}>
                                <div style={{ display: "flex", alignItems: "center", gap: "14px", width: "100%" }}>
                                    <img src={add} alt="Toggle" />
                                    <p>What happens if the car experiences a technical defect?</p>
                                </div>
                            </div>

                            <div
                                className="question-container card"
                                style={{ flexDirection: "column", alignItems: "flex-start" }}>
                                <div style={{ display: "flex", alignItems: "center", gap: "14px", width: "100%" }}>
                                    <img src={add} alt="Toggle" />
                                    <p>Who is responsible for the cost of fuel and car wash in rental cars?</p>
                                </div>
                                <div className="faq-answer">
                                    <p>
                                        When renting a car without a driver, cars are delivered washed and with a full 
                                        tank of fuel to our valued customers. Upon returning the car, if the car needs a 
                                        car wash or has a fuel shortage, the cost is the responsibility of the customer
                                    </p>
                                </div>
                            </div>

                            <div
                                className="question-container card"
                                style={{ flexDirection: "column", alignItems: "flex-start" }}>
                                <div style={{ display: "flex", alignItems: "center", gap: "14px", width: "100%" }}>
                                    <img src={add} alt="Toggle" />
                                    <p>Do AutoRent cars have insurance?</p>
                                </div>
                            </div>

                            <div
                                className="question-container card"
                                style={{ flexDirection: "column", alignItems: "flex-start" }}>
                                <div style={{ display: "flex", alignItems: "center", gap: "14px", width: "100%" }}>
                                    <img src={add} alt="Toggle" />
                                    <p>What is the mileage limit for renting a car?</p>
                                </div>
                            </div>
                </div>
            </div>
        </section>
    );
}