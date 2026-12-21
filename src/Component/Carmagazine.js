import { useEffect, useState } from 'react';
import article1 from '../assets/article1.webp';
import article2 from '../assets/article2.webp';
import article3 from '../assets/article3.webp';
import familyCar from '../assets/Family-Car.webp';
import clock from '../assets/clock.svg';
import eyes from '../assets/eyes_icon.svg';
import arrowright from '../assets/arrow-right.svg';
import '../styles/Carmagazine.css';
import { Link } from 'react-router-dom';
import { getBlogs } from '../services/api';

const blogImages = {
    'Family-Car.webp': familyCar,
    'article1.webp': article1,
    'article2.webp': article2,
    'article3.webp': article3,
};

const fallbackArticles = [
    {
        id: 2,
        title: 'Various Ways to Rent a Car',
        excerpt: "Today, with changes in people's lifestyles and economic conditions, societal needs and access have undergone transformations...",
        readTime: '3 Min',
        views: '1,213',
        image: 'article1.webp',
    },
    {
        id: 3,
        title: 'Different Methods for Car Rental',
        excerpt: "Today, with changes in people's lifestyles and economic conditions, societal needs and access have undergone transformations...",
        readTime: '3 Min',
        views: '1,213',
        image: 'article2.webp',
    },
    {
        id: 4,
        title: 'Choosing the Right Car for Family Road Trips',
        excerpt: 'Learn how to balance passenger seating, trunk volume, fuel efficiency, and safety features before your next highway getaway.',
        readTime: '6 Min',
        views: '2,104',
        image: 'article3.webp',
    },
];

export function Carmagazine() {
    const [articles, setArticles] = useState(fallbackArticles);

    useEffect(() => {
        let isMounted = true;
        getBlogs()
            .then((data) => {
                if (!isMounted || !Array.isArray(data) || data.length === 0) return;
                setArticles(data.filter((b) => !b.featured).slice(0, 3));
            })
            .catch(() => {
                // Keep fallback articles silently if backend is unreachable
            });

        return () => {
            isMounted = false;
        };
    }, []);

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

                    <Link to="/Blog" className="blue-link">
                        <span>View All</span>
                        <img src={arrowright} alt="Arrow" className="arrow-icon" />
                    </Link>
                </div>

                <div className="magazine-grid">
                    {articles.map((article) => (
                        <Link to={`/blog/${article.id}`} className="magazine-card" key={article.id}>
                            <div className="magazine-img-wrapper">
                                <img
                                    src={blogImages[article.image] || article1}
                                    alt={article.title}
                                    className="magazine-img"
                                />
                            </div>

                            <div className="magazine-content">
                                <h3 className="magazine-card-title">{article.title}</h3>
                                <p className="magazine-card-desc">{article.excerpt}</p>

                                <div className="magazine-meta">
                                    <span className="meta-item">
                                        <span><img src={clock} alt="clock_icon" /></span> {article.readTime}
                                    </span>
                                    <span className="meta-item">
                                        <span><img src={eyes} alt="eyes_icon" className="meta-icon" /></span> {article.views}
                                    </span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
