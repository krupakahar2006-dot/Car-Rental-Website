
import "../styles/Customer_reviews.css";
import img from '../assets/img.png'
import img1 from '../assets/img1.png'
import img2 from '../assets/img2.png'
import img3 from '../assets/img3.png'
import img4 from '../assets/img4.png'

export function CustomerReviews() {
  return (
    <>
      <section className="reviews-section">
        <div className="reviews-container">

          <p className="reviews-subtitle">
            WHAT OUR CUSTOMERS HAVE SAID ABOUT US.
          </p>

          <h2 className="reviews-title">
            Customer <span>Reviews</span>
          </h2>

          <div className="reviews-content">

            {/* Review cards */}
            <div className="review-panels">

              <article className="review-card" data-review="4">
                <div className="avatar-wrapper">
                  <img
                    src={img}
                    alt="Oldouz Bahavar"
                    className="customer-avatar"
                  />
                </div>

                <h3 className="customer-name">
                  Oldouz Bahavar
                </h3>

                <div className="star-rating" aria-label="4 out of 5 stars">
                  <span className="star-icon filled">★</span>
                  <span className="star-icon filled">★</span>
                  <span className="star-icon filled">★</span>
                  <span className="star-icon filled">★</span>
                  <span className="star-icon empty">★</span>
                </div>

                <p className="review-text-r">
                  It was the first time I was renting a car for a trip and
                  I was looking for an experienced and reliable company!
                  Without a doubt, I can say AutoRent is the best at what
                  it does! Excellent support, very reasonable cost, easy
                  rental and reservation process; no matter how much I
                  praise them, it is not enough! I will definitely come
                  to them again next time to rent a car.
                </p>
              </article>

            </div>

            {/* Reviewer tabs */}
            <div
              className="reviewer-tabs"
              aria-label="Choose a customer review"
            >

              <label className="reviewer-tab-card">
                <img
                  src={img1}
                  alt=""
                  className="tab-avatar"
                />
                <span className="tab-info">
                  <span className="tab-name">
                    Mohammad Javad Amini
                  </span>
                  <span className="tab-date">
                    January 16, 2021
                  </span>
                </span>
              </label>

              <label className="reviewer-tab-card" htmlFor="review-2">
                <img
                  src={img2}
                  alt=""
                  className="tab-avatar"
                />
                <span className="tab-info">
                  <span className="tab-name">
                    Farzaneh Heydari
                  </span>
                  <span className="tab-date">
                    January 17, 2002
                  </span>
                </span>
              </label>

              <label className="reviewer-tab-card" htmlFor="review-3">
                <img
                  src={img3}
                  alt=""
                  className="tab-avatar"
                />
                <span className="tab-info">
                  <span className="tab-name">
                    Fatemeh Ebrahimifar
                  </span>
                  <span className="tab-date">
                    January 17, 2002
                  </span>
                </span>
              </label>

              <label className="reviewer-tab-card" htmlFor="review-4">
                <img
                  src={img4}
                  alt=""
                  className="tab-avatar"
                />
                <span className="tab-info">
                  <span className="tab-name">
                    Oldouz Bahavar
                  </span>
                  <span className="tab-date">
                    January 17, 2002
                  </span>
                </span>
              </label>

            </div>
          </div>
        </div>
      </section>
    </>
  );
}
