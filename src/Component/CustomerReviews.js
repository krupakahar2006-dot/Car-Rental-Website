import { useEffect, useState } from "react";
import "../styles/Customer_reviews.css";
import img from '../assets/img.webp'
import img1 from '../assets/img1.webp'
import img2 from '../assets/img2.webp'
import img3 from '../assets/img3.webp'
import { getReviews } from '../services/api';
import { resolveMediaUrl } from '../utils/imageUrl';

const avatarMap = {
  'img.webp': img,
  'img1.webp': img1,
  'img2.webp': img2,
  'img3.webp': img3,
};

const fallbackReviews = [
  {
    id: 1,
    name: 'Mohammad Javad Amini',
    date: 'January 16, 2025',
    rating: 5,
    avatar: 'img1.webp',
    tabAvatar: 'img1.webp',
    text: 'Booking with AutoRent was smooth from start to finish. The car arrived spotless and right on schedule, and the support team answered every question promptly.',
  },
  {
    id: 2,
    name: 'Farzaneh Heydari',
    date: 'February 02, 2025',
    rating: 5,
    avatar: 'img2.webp',
    tabAvatar: 'img2.webp',
    text: 'Great fleet selection and very transparent pricing with no hidden fees. I rented an SUV for our family trip and it performed flawlessly the entire week.',
  },
  {
    id: 3,
    name: 'Fatemeh Ebrahimifar',
    date: 'March 11, 2025',
    rating: 4,
    avatar: 'img3.webp',
    tabAvatar: 'img3.webp',
    text: 'Convenient airport delivery and an easy return process. I appreciated how quickly the team handled my reservation change and kept everything hassle-free.',
  },
  {
    id: 4,
    name: 'Oldouz Bahavar',
    date: 'March 20, 2025',
    rating: 4,
    avatar: 'img.webp',
    tabAvatar: 'img.webp',
    isDefault: true,
    text: 'It was the first time I was renting a car for a trip and I was looking for an experienced and reliable company! Without a doubt, I can say AutoRent is the best at what it does! Excellent support, very reasonable cost, easy rental and reservation process; no matter how much I praise them, it is not enough! I will definitely come to them again next time to rent a car.',
  },
];

export function CustomerReviews() {
  const [reviews, setReviews] = useState(fallbackReviews);
  const [activeReviewId, setActiveReviewId] = useState(fallbackReviews[0].id);

  useEffect(function () {
    let isMounted = true;
    getReviews()
      .then(function (data) {
        if (!isMounted || !Array.isArray(data) || data.length === 0) return;
        const limited = data.slice(0, 4);
        setReviews(limited);
        setActiveReviewId(limited[0].id);
      })
      .catch(function () {
        // Keep fallback reviews if backend is unreachable
      });

    return function () {
      isMounted = false;
    };
  }, []);

  const activeReview =
    reviews.find(function (review) { return review.id === activeReviewId; }) || reviews[0];

  function handleImageError(e) {
    if (e.currentTarget.src !== img) {
      e.currentTarget.src = img;
    }
  }

  function handleSelectReview(reviewId) {
    setActiveReviewId(reviewId);
  }

  return (
    <>
      <section className="reviews-section">
        <div className="reviews-container">

          <p className="viewcar-subtitle">
            WHAT OUR CUSTOMERS HAVE SAID ABOUT US.
          </p>

          <h2 className="viewcar-title">
            Customer <span>Reviews</span>
          </h2>

          <div className="reviews-content">

            {/* Review cards */}
            <div className="review-panels">

              <article className="review-card" data-review={activeReview.id}>
                <div className="avatar-wrapper">
                  <img
                    src={resolveMediaUrl(activeReview.avatar, avatarMap, img)}
                    alt={`${activeReview.name} avatar`}
                    className="customer-avatar active"
                    onError={handleImageError}
                  />
                </div>

                <h3 className="customer-name">
                  {activeReview.name}
                </h3>

                {activeReview.role && (
                  <p className="text-muted small mb-1">{activeReview.role}</p>
                )}

                <div className="star-rating">
                  {[1, 2, 3, 4, 5].map(function (star) {
                    return (
                      <span
                        key={star}
                        className={`star-icon ${star <= activeReview.rating ? 'filled' : 'empty'}`}
                      >
                        ★
                      </span>
                    );
                  })}
                </div>

                <p className="review-text-r">
                  {activeReview.text || activeReview.comment}
                </p>
              </article>

            </div>

            {/* Reviewer tabs */}
            <div className="reviewer-tabs">

              {reviews.slice(0, 4).map(function (review) {
                const isActive = review.id === activeReview.id;
                return (
                  <button
                    type="button"
                    className={`reviewer-tab-card ${isActive ? 'active' : 'inactive'}`}
                    key={review.id}
                    onClick={function () { handleSelectReview(review.id); }}
                  >
                    <img
                      src={resolveMediaUrl(review.tabAvatar || review.avatar, avatarMap, img1)}
                      alt={review.name}
                      className={`tab-avatar ${isActive ? 'active' : 'inactive'}`}
                      onError={handleImageError}
                    />
                    <span className="tab-info">
                      <span className="tab-name">
                        {review.name}
                      </span>
                      <span className="tab-date">
                        {review.date}
                      </span>
                    </span>
                  </button>
                );
              })}

            </div>
          </div>
        </div>
      </section>
    </>
  );
}
