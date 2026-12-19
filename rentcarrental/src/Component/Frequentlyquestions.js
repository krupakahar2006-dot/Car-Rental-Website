import { useState } from 'react';
import question_img from '../assets/ASKEDQUESTIONS.png';
import add from '../assets/add-square.svg';
import minus from '../assets/minus-square.svg';

const faqData = [
    {
        id: 1,
        question: "What happens if the car experiences a technical defect?",
        answer: "In the event of a technical issue, our 24/7 roadside assistance team will promptly inspect the vehicle and provide a replacement car if needed."
    },
    {
        id: 2,
        question: "Who is responsible for the cost of fuel and car wash in rental cars?",
        answer: "When renting a car without a driver, cars are delivered washed and with a full tank of fuel to our valued customers. Upon returning the car, if the car needs a car wash or has a fuel shortage, the cost is the responsibility of the customer."
    },
    {
        id: 3,
        question: "Do AutoRent cars have insurance?",
        answer: "Yes, all AutoRent vehicles come with comprehensive basic insurance, and optional full-coverage packages are available during booking."
    },
    {
        id: 4,
        question: "What is the mileage limit for renting a car?",
        answer: "Standard daily rentals include up to 250 km per day. Extra kilometers are calculated transparently according to the vehicle class."
    }
];

export function Frequentlyquestions() {
    const [openId, setOpenId] = useState(2);

    const toggleFaq = (id) => {
        setOpenId(openId === id ? null : id);
    };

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
                    {faqData.map((item) => {
                        const isOpen = openId === item.id;
                        return (
                            <div
                                key={item.id}
                                className="question-container card"
                                style={{ flexDirection: "column", alignItems: "flex-start" }}
                                onClick={() => toggleFaq(item.id)}
                            >
                                <div style={{ display: "flex", alignItems: "center", gap: "14px", width: "100%" }}>
                                    <img src={isOpen ? minus : add} alt="Toggle" />
                                    <p>{item.question}</p>
                                </div>
                                {isOpen && (
                                    <p style={{ fontSize: "14px", fontWeight: "400", color: "#555555", marginTop: "12px", paddingLeft: "36px", lineHeight: "1.7" }}>
                                        {item.answer}
                                    </p>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}