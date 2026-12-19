import Navbar from '../Component/Navbar';
import Footer from '../Component/Footer';
import { Link } from 'react-router-dom';
import { Button } from 'react-bootstrap';
import familyCar from '../assets/Family-Car.webp';
import article1 from '../assets/article1.png';
import article2 from '../assets/article2.png';
import article3 from '../assets/article3.png';
import clock from '../assets/clock.svg';
import eyes from '../assets/eyes_icon.svg';
import '../styles/Blog.css';

export function Blog() {
    return (
        <>
            <section className="Blog-hero-section">
                <div className="Blog-hero-bg">
                    <div className="Blog-hero-overlay"></div>
                </div>

                <Navbar />

                <div className="Blog-hero-container">
                    <div className="Blog-hero-content">
                        <p>
                            <Link to="/" className="home-link">Home</Link><span> / Blog</span>
                        </p>
                        <h1>AutoRent<span> Blog</span></h1>
                        <h6>Travel tips, car guides and rental advice to help you choose, book and drive with confidence.</h6>
                    </div>
                </div>
            </section>

            <section className='Experience-main-Comtainer'>
                <div className='img_Comtainer'>
                    <img
                        src={familyCar}
                        alt="10 Tips for a Stress-Free Car Rental Experience"
                        className="img_Comtainer_img"
                    />
                </div>
                <div className='Experience-text'>
                    <h4>10 Tips for a Stress-Free Car Rental Experience</h4>
                    <p>From booking early to checking the fuel policy, these simple habits make every rental smoother, safer and cheaper.</p>
                    <Button className='Experience-text-button'>Read article</Button>
                </div>
            </section>

            <section className="Blog-main-section">
                <div className='Filter-Container-row'>
                    <div className='Filter-div'>
                        <p>All</p>
                    </div>

                    <div className='Filter-div'>
                        <p>Tips</p>
                    </div>

                    <div className='Filter-div'>
                        <p>Guides</p>
                    </div>

                    <div className='Filter-div'>
                        <p>Travel</p>
                    </div>
                </div>

                <div className='Blog-section'>
                    <div className='Blogs'>

                        <div className="magazine-card">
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
                        </div>

                        <div className="magazine-card">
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
                        </div>

                        <div className="magazine-card">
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
                        </div>

                    </div>

                    <div className='Section-div'>
                        <div className='Search-articles'>
                            <h4>Search articles</h4>
                            <input type='text' placeholder='Search...' />
                        </div>

                        <div className='Categories-section'>
                            <h4>Categories</h4>

                            <Link to='#' className='Categories'>Tips  →</Link>
                            <Link to='#' className='Categories'>Guides  →</Link>
                            <Link to='#' className='Categories'>Travel  →</Link>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
}
