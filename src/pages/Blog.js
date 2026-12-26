import { useEffect, useState } from 'react';
import Navbar from '../Component/Navbar';
import Footer from '../Component/Footer';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Button } from 'react-bootstrap';
import familyCar from '../assets/Family-Car.webp';
import article1 from '../assets/article1.webp';
import article2 from '../assets/article2.webp';
import article3 from '../assets/article3.webp';
import economyImg from '../assets/Economy.webp';
import comfortImg from '../assets/Comfort.webp';
import suvImg from '../assets/SUV.webp';
import luxuryImg from '../assets/Luxury.webp';
import servicesCarImg from '../assets/Services_car.webp';
import mercedesSedanImg from '../assets/mercedes_sedan.webp';
import familyRoadTripImg from '../assets/family-road-trip.png';
import economyFuelSavingsImg from '../assets/economy-car-rental-fuel-savings.png';
import longDistanceSedanImg from '../assets/long-distance-sedan-comparison.png';
import suvVsSedanImg from '../assets/suv-vs-sedan-rental-guide.png';
import luxuryWeddingsImg from '../assets/luxury-car-weddings-events.png';
import airportVsDoorstepImg from '../assets/airport-pickup-vs-doorstep-delivery.png';
import scenicWeekendRoutesImg from '../assets/scenic-weekend-routes-flagship-sedan.webp';
import clock from '../assets/clock.svg';
import eyes from '../assets/eyes_icon.svg';
import { getArticleById, getArticles } from '../services/api';
import { resolveMediaUrl } from '../utils/imageUrl';
import '../styles/Blog.css';

const blogImages = {
    'Family-Car.webp': familyCar,
    'article1.webp': article1,
    'article2.webp': article2,
    'article3.webp': article3,
    'Economy.webp': economyImg,
    'Comfort.webp': comfortImg,
    'SUV.webp': suvImg,
    'Luxury.webp': luxuryImg,
    'Services_car.webp': servicesCarImg,
    'mercedes_sedan.webp': mercedesSedanImg,
    'family-road-trip.png': familyRoadTripImg,
    'economy-car-rental-fuel-savings.png': economyFuelSavingsImg,
    'long-distance-sedan-comparison.png': longDistanceSedanImg,
    'suv-vs-sedan-rental-guide.png': suvVsSedanImg,
    'luxury-car-weddings-events.png': luxuryWeddingsImg,
    'airport-pickup-vs-doorstep-delivery.png': airportVsDoorstepImg,
    'scenic-weekend-routes-flagship-sedan.webp': scenicWeekendRoutesImg,
};

const fallbackBlogs = [
    {
        id: 1,
        title: '10 Tips for a Stress-Free Car Rental Experience',
        category: 'Tips',
        date: 'March 15, 2026',
        readTime: '5 Min',
        views: '3,420',
        image: 'Family-Car.webp',
        featured: true,
        excerpt: 'From booking early to checking the fuel policy, these simple habits make every rental smoother, safer and cheaper.',
        content: [
            'Planning ahead is the easiest way to lock in the best rate and guarantee the exact vehicle class you need.',
            'Before driving away, take two minutes to walk around the car and snap quick photos of the exterior, fuel gauge, and odometer.',
        ],
    },
    {
        id: 2,
        title: 'Various Ways to Rent a Car',
        category: 'Guides',
        date: 'March 10, 2026',
        readTime: '3 Min',
        views: '1,213',
        image: 'article1.webp',
        featured: false,
        excerpt: "Today, with changes in people's lifestyles and economic conditions, societal needs and access have undergone transformations...",
        content: [
            'Car rental services have evolved far beyond traditional airport counters.',
        ],
    },
    {
        id: 3,
        title: 'Different Methods for Car Rental',
        category: 'Guides',
        date: 'March 04, 2026',
        readTime: '4 Min',
        views: '1,485',
        image: 'article2.webp',
        featured: false,
        excerpt: 'Explore online booking, doorstep delivery, and airport pickup workflows to pick the rental method that fits your schedule.',
        content: [
            'Online reservation is the fastest method to compare models and lock in your dates.',
        ],
    },
    {
        id: 4,
        title: 'Choosing the Right Car for Family Road Trips',
        category: 'Travel',
        date: 'February 24, 2026',
        readTime: '6 Min',
        views: '2,104',
        image: 'family-road-trip.png',
        featured: false,
        excerpt: 'Learn how to balance passenger seating, trunk volume, fuel efficiency, and safety features before your next highway getaway.',
        content: [
            'When traveling with family, cabin comfort and luggage space quickly become the most important specs.',
        ],
    },
];

const categories = ['All', 'Tips', 'Guides', 'Travel'];

export function Blog() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [allBlogs, setAllBlogs] = useState(fallbackBlogs);
    const [blogs, setBlogs] = useState(fallbackBlogs);
    const [activeCategory, setActiveCategory] = useState('All');
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedBlog, setSelectedBlog] = useState(null);

    useEffect(function () {
        let isMounted = true;
        getArticles()
            .then(function (data) {
                if (!isMounted || !Array.isArray(data) || data.length === 0) return;
                setAllBlogs(data);
                setBlogs(data);
            })
            .catch(function () {
                // Keep fallback blogs silently if backend is unreachable
            });

        return function () {
            isMounted = false;
        };
    }, []);

    useEffect(function () {
        if (!id) {
            setSelectedBlog(null);
            return;
        }
        let isMounted = true;
        getArticleById(id)
            .then(function (data) {
                if (isMounted && data && data.title) {
                    setSelectedBlog(data);
                }
            })
            .catch(function () {
                const localMatch = allBlogs.find(function (item) {
                    return String(item.id) === String(id);
                });
                if (isMounted && localMatch) {
                    setSelectedBlog(localMatch);
                }
            });

        return function () {
            isMounted = false;
        };
    }, [id, allBlogs]);

    async function applyFilters(category, search) {
        try {
            const data = await getArticles({ category, search });
            if (Array.isArray(data)) {
                setBlogs(data);
                return;
            }
        } catch {
            let filtered = allBlogs;
            if (category && category !== 'All') {
                filtered = filtered.filter(function (b) { return b.category === category; });
            }
            if (search && search.trim()) {
                const term = search.trim().toLowerCase();
                filtered = filtered.filter(function (b) {
                    const desc = b.excerpt || b.subtitle || '';
                    return (
                        String(b.title || '').toLowerCase().includes(term) ||
                        String(desc).toLowerCase().includes(term)
                    );
                });
            }
            setBlogs(filtered);
        }
    }

    function handleBlogImgError(e, fallbackSrc) {
        e.currentTarget.onerror = null;
        e.currentTarget.src = fallbackSrc;
    }

    function getArticleParagraphs(article) {
        if (!article) return [];
        if (Array.isArray(article.content)) return article.content;
        if (typeof article.content === 'string' && article.content.trim()) {
            return article.content.split(/\n+/).filter(Boolean);
        }
        return [article.excerpt || article.subtitle || ''];
    }

    const handleCategoryClick = (category) => {
        setActiveCategory(category);
        applyFilters(category, searchTerm);
    };

    const handleSearchChange = (e) => {
        const nextTerm = e.target.value;
        setSearchTerm(nextTerm);
        applyFilters(activeCategory, nextTerm);
    };

    const handleOpenArticle = (blog) => {
        setSelectedBlog(blog);
        navigate(`/blog/${blog.id}`);
        window.scrollTo({ top: 360, behavior: 'smooth' });
    };

    const handleCloseArticle = () => {
        setSelectedBlog(null);
        navigate('/Blog');
    };

    const featuredArticle = allBlogs.find((b) => b.featured) || allBlogs[0];
    const gridBlogs = blogs.filter((b) => (featuredArticle ? b.id !== featuredArticle.id || activeCategory !== 'All' || searchTerm.trim() : true));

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
                            <Link to="/home" className="home-link">Home</Link><span> / Blog</span>
                        </p>
                        <h1>AutoRent<span> Blog</span></h1>
                        <h6>Travel tips, car guides and rental advice to help you choose, book and drive with confidence.</h6>
                    </div>
                </div>
            </section>

            {selectedBlog && (
                <section className='Experience-main-Comtainer blog-reader-section'>
                    <div className='img_Comtainer'>
                        <img
                            src={resolveMediaUrl(selectedBlog.image, blogImages, familyCar)}
                            alt={selectedBlog.title}
                            className="img_Comtainer_img"
                            onError={function (e) { handleBlogImgError(e, familyCar); }}
                        />
                    </div>
                    <div className='Experience-text'>
                        <p className="blog-reader-meta">
                            {selectedBlog.category} · {selectedBlog.date} · {selectedBlog.readTime} · {selectedBlog.views} views
                        </p>
                        <h4>{selectedBlog.title}</h4>
                        {getArticleParagraphs(selectedBlog).map(function (paragraph, idx) {
                            return <p key={idx}>{paragraph}</p>;
                        })}
                        <Button className='Experience-text-button' onClick={handleCloseArticle}>
                            Back to articles
                        </Button>
                    </div>
                </section>
            )}

            {!selectedBlog && featuredArticle && (
                <section className='Experience-main-Comtainer'>
                    <div className='img_Comtainer'>
                        <img
                            src={resolveMediaUrl(featuredArticle.image, blogImages, familyCar)}
                            alt={featuredArticle.title}
                            className="img_Comtainer_img"
                            onError={function (e) { handleBlogImgError(e, familyCar); }}
                        />
                    </div>
                    <div className='Experience-text'>
                        <h4>{featuredArticle.title}</h4>
                        <p>{featuredArticle.excerpt || featuredArticle.subtitle}</p>
                        <Button
                            className='Experience-text-button'
                            onClick={() => handleOpenArticle(featuredArticle)}
                        >
                            Read article
                        </Button>
                    </div>
                </section>
            )}

            <section className="Blog-main-section">
                <div className='Filter-Container-row'>
                    {categories.map((cat) => (
                        <div
                            key={cat}
                            className={`Filter-div ${activeCategory === cat ? 'active' : ''}`}
                            onClick={() => handleCategoryClick(cat)}
                        >
                            <p>{cat}</p>
                        </div>
                    ))}
                </div>

                <div className='Blog-section'>
                    <div className='Blogs'>
                        {gridBlogs.length === 0 ? (
                            <p className="magazine-card-desc">No articles matched your filter.</p>
                        ) : (
                            gridBlogs.map((blog) => (
                                <div
                                    className="magazine-card blog-clickable-card"
                                    key={blog.id}
                                    onClick={() => handleOpenArticle(blog)}
                                >
                                    <div className="magazine-img-wrapper">
                                        <img
                                            src={resolveMediaUrl(blog.image, blogImages, article1)}
                                            alt={blog.title}
                                            className="magazine-img"
                                            onError={function (e) { handleBlogImgError(e, article1); }}
                                        />
                                    </div>
                                    <div className="magazine-content">
                                        <h3 className="magazine-card-title">{blog.title}</h3>
                                        <p className="magazine-card-desc">{blog.excerpt || blog.subtitle}</p>

                                        <div className="magazine-meta">
                                            <span className="meta-item">
                                                <span><img src={clock} alt="clock_icon" /></span> {blog.readTime}
                                            </span>
                                            <span className="meta-item">
                                                <span><img src={eyes} alt="eyes_icon" className="meta-icon" /></span> {blog.views}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                    <div className='Section-div'>
                        <div className='Search-articles'>
                            <h4>Search articles</h4>
                            <input
                                id="blog-article-search"
                                name="articleSearch"
                                type='text'
                                aria-label="Search blog articles"
                                placeholder='Search...'
                                value={searchTerm}
                                onChange={handleSearchChange}
                            />
                        </div>

                        <div className='Categories-section'>
                            <h4>Categories</h4>
                            {categories.slice(1).map((cat) => (
                                <Link
                                    key={cat}
                                    to='/blog'
                                    className='Categories'
                                    onClick={(e) => {
                                        e.preventDefault();
                                        handleCategoryClick(cat);
                                    }}
                                >
                                    {cat}  →
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
}
