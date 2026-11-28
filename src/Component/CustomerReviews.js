import { useState } from 'react';
import profile from '../assets/img.png';
import img1 from '../assets/img1.png';
import img2 from '../assets/img2.png';
import img3 from '../assets/img3.png';
import img4 from '../assets/img4.png';

const reviewsData = [
  {
    id: 1,
    name: 'Mohammad Javad Amini',
    date: 'January 16, 2021',
    avatar: img1,
    rating: 5,
    text: 'Great experience renting a car from AutoRent! The vehicle was spotless, delivered right on time, and the customer support team guided me through every step smoothly.',
  },
  {
    id: 2,
    name: 'Farzaneh Heydari',
    date: 'January 17, 2002',
    avatar: img2,
    rating: 5,
    text: 'Very fair pricing and transparent rental conditions with no hidden fees. I rented an SUV for a family trip and everything went effortlessly from booking to return.',
  },
  {
    id: 3,
    name: 'Fatemeh Ebrahimifar',
    date: 'January 17, 2002',
    avatar: img3,
    rating: 4,
    text: 'Fast online reservation and polite staff. Having 24/7 support gave us complete peace of mind during our journey. Highly recommended for business and leisure trips.',
  },
  {
    id: 4,
    name: 'Oldouz Bahavar',
    date: 'January 17, 2002',
    avatar: profile,
    tabAvatar: img4,
    rating: 4,
    text: 'It was the first time I was renting a car for a trip and I was looking for an experienced and reliable company! Without a doubt, I can say AutoRent is the best at what it does! Excellent support, very reasonable cost, easy rental and reservation process; no matter how much I praise them, it is not enough! I will definitely come to them again next time to rent a car.',
  },
];

export function CustomerReviews() {
  const [activeId, setActiveId] = useState(4);

  const activeReview =
    reviewsData.find((review) => review.id === activeId) || reviewsData[3];

  return (
    <section className="reviews-section">
      <div className="reviews-container">
        <p className="reviews-subtitle">What our customers have said about us.</p>
        <h2 className="reviews-title">
          Customer <span>Reviews</span>
        </h2>

        {/* Active Review Card */}
        <div className="review-card">
          <div className="avatar-wrapper">
            <img
              src={activeReview.avatar}
              alt={activeReview.name}
              className="customer-avatar"
            />
          </div>

          <h3 className="customer-name">{activeReview.name}</h3>

          <div className="star-rating">
            {[1, 2, 3, 4, 5].map((star) => (
              <span
                key={star}
                className={`star-icon ${
                  star <= activeReview.rating ? 'filled' : 'empty'
                }`}
              >
                ★
              </span>
            ))}
          </div>

          <p className="review-text">{activeReview.text}</p>
        </div>

        {/* Reviewer Selector Tabs */}
        <div className="reviewer-tabs">
          {reviewsData.map((review) => (
            <div
              key={review.id}
              className={`reviewer-tab-card ${
                activeId === review.id ? 'active' : ''
              }`}
              onClick={() => setActiveId(review.id)}
            >
              <img
                src={review.tabAvatar || review.avatar}
                alt={review.name}
                className="tab-avatar"
              />
              <div className="tab-info">
                <h4 className="tab-name">{review.name}</h4>
                <span className="tab-date">{review.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}