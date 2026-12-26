import { Link } from 'react-router-dom';
import Navbar from '../../Component/Navbar';
import Footer from '../../Component/Footer';
import './NotFound.css';

export function NotFound() {
  return (
    <div className="notfound-page">
      <Navbar />
      <main className="notfound-main">
        <div className="notfound-card">
          <div className="notfound-code">404</div>
          <h1 className="notfound-title">Page not found</h1>
          <p className="notfound-text">
            The page you are looking for might have been moved or no longer exists.
          </p>
          <div className="notfound-actions">
            <Link to="/home" className="notfound-btn-primary">
              Back to Home
            </Link>
            <Link to="/car-details" className="notfound-btn-secondary">
              Browse Cars
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default NotFound;
