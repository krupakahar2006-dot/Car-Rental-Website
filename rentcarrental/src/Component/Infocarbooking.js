export function Information() {
    return (
        <div className="hero-container">
      {/* Left Side Text */}
      <div className="hero-text">
        <h1>
          AutoRent; Fast, <br />
          Easy & Affordable
        </h1>
        <p>Car rental service in the shortest possible time!</p>
        <div className="hero-buttons">
          <button type="button" className="btn-primary-yellow">
            Easy Car Reservation
          </button>
          <button type="button" className="btn-outline-white">
            Contact Us
          </button>
        </div>
      </div>

      {/* Right Side Car Image */}
      <div className="hero-image">
        <img src={carpng} alt="Rental Car" />
      </div>
    </div>
    )
}