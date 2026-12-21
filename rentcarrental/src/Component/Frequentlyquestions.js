import { useEffect, useState } from 'react';
import question_img from '../assets/ASKEDQUESTIONS.webp';
import add from '../assets/add-square.svg';
import { getFaqs } from '../services/api';
import '../styles/Frequentlyquestion.css';

const fallbackQuestions = [
    {
        question: "What happens if the car experiences a technical defect?",
        answer: "If a technical defect occurs that is not caused by driver misuse, our roadside assistance team will repair the vehicle or provide a replacement car."
    },
    {
        question: "Who is responsible for the cost of fuel and car wash in rental cars?",
        answer: "When renting a car without a driver, cars are delivered washed and with a full tank of fuel to our valued customers. Upon returning the car, if the car needs a car wash or has a fuel shortage, the cost is the responsibility of the customer."
    },
    {
        question: "Do AutoRent cars have insurance?",
        answer: "Yes, all AutoRent vehicles include standard insurance coverage. Additional full-coverage options are available at the time of booking."
    },
    {
        question: "What is the mileage limit for renting a car?",
        answer: "Standard rentals come with a daily mileage allowance, with extra kilometers billed at a fixed rate. Unlimited mileage packages are also available."
    }
];

export function Frequentlyquestions() {
    const [activeIndex, setActiveIndex] = useState(null);
    const [questions, setQuestions] = useState(fallbackQuestions);

    useEffect(() => {
        let isMounted = true;
        getFaqs()
            .then((data) => {
                if (isMounted && Array.isArray(data) && data.length > 0) {
                    setQuestions(data.slice(0, 4));
                }
            })
            .catch(() => {
                // Keep fallback FAQs if backend is unreachable
            });

        return () => {
            isMounted = false;
        };
    }, []);

    const toggleFAQ = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <section className="mt-5" id="faq">

            <div style={{ textAlign: "center", padding: "0 16px" }}>
                <p className="viewcar-subtitle">
                    ANSWER THE MOST FREQUENTLY ASKED QUESTIONS
                </p>

                <h2 className="viewcar-title">
                    Frequently Asked<span> Questions</span>
                </h2>
            </div>

            <div className="faq-container">

                <img
                    src={question_img}
                    alt="FAQ"
                    className="question_img"
                />

                <div className="main-question-container">

                    {questions.slice(0, 4).map((item, index) => (
                        <div
                            className={`question-container card ${
                                activeIndex === index ? 'active' : ''
                            }`}
                            key={item.id || index}
                        >

                            <div
                                className="faq-question"
                                onClick={() => toggleFAQ(index)}
                            >
                                <img
                                    src={add}
                                    alt="Toggle"
                                    className={`faq-toggle-icon ${
                                        activeIndex === index ? 'rotate' : ''
                                    }`}
                                />

                                <p>{item.question}</p>
                            </div>

                            <div
                                className={`faq-answer ${
                                    activeIndex === index ? 'open' : ''
                                }`}
                            >
                                <p>{item.answer}</p>
                            </div>

                        </div>
                    ))}

                </div>
            </div>

        </section>
    );
}
