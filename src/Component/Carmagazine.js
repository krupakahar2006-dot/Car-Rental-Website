import article1 from '../assets/article1.png';
import article2 from '../assets/article2.png';
import article3 from '../assets/article3.png';
import clock from '../assets/clock.svg';
import eyes from '../assets/eyes_icon.svg';
import arrowright from '../assets/arrow-right.svg';
import '../styles/Carmagazine.css';

export function Carmagazine() {
    return (
        <section className="magazine-section">
            <div className="magazine-container">
                <div className="magazine-header">
                    <div className="magazine-heading-group">
                        <p className="viewcar-subtitle">OUR ARTICLES</p>
                        <h2 className="viewcar-title">
                            <span>CAR</span> MAGAZINE
                        </h2>
                    </div>

                    <a href="#Car-Magazin" className="blue-link">
                        <span>View All</span>
                        <img src={arrowright} alt="Arrow" className="arrow-icon" />
                    </a>
                </div>

                <div className="magazine-grid">
                    {/* Card 1 */}
                    <a href="#article1" className="magazine-card">
                        <div className="magazine-img-wrapper">
                            <img
                                src={article1}
                                alt="Various Ways to Rent a Car"
                                className="magazine-img"
                            />
                        </div>

                        <div className="magazine-content">
                            <h3 className="magazine-card-title">Various Ways to Rent a Car</h3>
                            <p className="magazine-card-desc">
                                Today, with changes in people's lifestyles and economic conditions, societal needs and access have undergone transformations...
                            </p>

                            <div className="magazine-meta">
                                <span className="meta-item">
                                    <span><img src={clock} alt="clock_icon" /></span> 3 Min
                                </span>
                                <span className="meta-item">
                                    <span><img src={eyes} alt="eyes_icon" className="meta-icon" /></span> 1,213
                                </span>
                            </div>
                        </div>
                    </a>

                    {/* Card 2 */}
                    <a href="#article2" className="magazine-card">
                        <div className="magazine-img-wrapper">
                            <img
                                src={article2}
                                alt="Different Methods for Car Rental"
                                className="magazine-img"
                            />
                        </div>

                        <div className="magazine-content">
                            <h3 className="magazine-card-title">Different Methods for Car Rental</h3>
                            <p className="magazine-card-desc">
                                Today, with changes in people's lifestyles and economic conditions, societal needs and access have undergone transformations...
                            </p>

                            <div className="magazine-meta">
                                <span className="meta-item">
                                    <span><img src={clock} alt="clock_icon" /></span> 3 Min
                                </span>
                                <span className="meta-item">
                                    <span><img src={eyes} alt="eyes_icon" className="meta-icon" /></span> 1,213
                                </span>
                            </div>
                        </div>
                    </a>

                    {/* Card 3 */}
                    <a href="#article3"  className="magazine-card">
                        <div className="magazine-img-wrapper">
                            <img
                                src={article3}
                                alt="Different Methods for Car Rental"
                                className="magazine-img"
                            />
                        </div>

                        <div className="magazine-content">
                            <h3 className="magazine-card-title">Different Methods for Car Rental</h3>
                            <p className="magazine-card-desc">
                                Today, with changes in people's lifestyles and economic conditions, societal needs and access have undergone transformations...
                            </p>

                            <div className="magazine-meta">
                                <span className="meta-item">
                                    <span><img src={clock} alt="clock_icon" /></span> 3 Min
                                </span>
                                <span className="meta-item">
                                    <span><img src={eyes} alt="eyes_icon" className="meta-icon" /></span> 1,213
                                </span>
                            </div>
                        </div>
                    </a>
                </div>
            </div>
        </section>
    );
}