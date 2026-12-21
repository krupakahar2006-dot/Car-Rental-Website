import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../../Component/Navbar';
import Footer from '../../Component/Footer';
import { loginUser } from '../../services/api';
import './LoginPage.css';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /^[+]?[\d\s()-]{8,15}$/;

export function LoginPage() {
  const navigate = useNavigate();
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const nextErrors = {};
    const trimmed = identifier.trim();

    if (!trimmed) {
      nextErrors.identifier = 'Email or phone number is required.';
    } else if (!emailRegex.test(trimmed) && !phoneRegex.test(trimmed)) {
      nextErrors.identifier = 'Please enter a valid email address or phone number.';
    }

    if (!password) {
      nextErrors.password = 'Password is required.';
    } else if (password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters long.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: '', message: '' });

    if (!validate()) {
      return;
    }

    try {
      setSubmitting(true);
      const result = await loginUser({
        identifier: identifier.trim(),
        password,
      });

      if (result.token) {
        localStorage.setItem('autorent_token', result.token);
      }
      if (result.user) {
        localStorage.setItem('autorent_user', JSON.stringify(result.user));
      }

      setStatus({
        type: 'success',
        message: result.message || 'Login successful! Redirecting...',
      });

      setTimeout(() => {
        navigate('/');
      }, 900);
    } catch (err) {
      setStatus({
        type: 'error',
        message: err.message || 'Invalid credentials. Please try again.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="login-page-section">
      <Navbar />

      <main className="login-main-wrapper">
        <div className="login-card">
          <div className="login-card-header">
            <p className="login-subtitle">Welcome Back</p>
            <h1 className="login-title">
              Sign in to <span>AutoRent</span>
            </h1>
            <p className="login-desc">
              Access your bookings, saved preferences, and faster car reservations.
            </p>
          </div>

          {status.message && (
            <div className={`login-status-box ${status.type}`} role="alert">
              {status.message}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div className="login-field">
              <label htmlFor="login-identifier" className="login-label">
                Email or Phone Number
              </label>
              <input
                id="login-identifier"
                name="identifier"
                type="text"
                className={`login-input ${errors.identifier ? 'has-error' : ''}`}
                placeholder="e.g. demo@autorent.com or 09123456789"
                value={identifier}
                onChange={(e) => {
                  setIdentifier(e.target.value);
                  if (errors.identifier) {
                    setErrors((prev) => ({ ...prev, identifier: '' }));
                  }
                }}
              />
              {errors.identifier && (
                <span className="login-error-text">{errors.identifier}</span>
              )}
            </div>

            <div className="login-field">
              <label htmlFor="login-password" className="login-label">
                Password
              </label>
              <input
                id="login-password"
                name="password"
                type="password"
                className={`login-input ${errors.password ? 'has-error' : ''}`}
                placeholder="Minimum 6 characters"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errors.password) {
                    setErrors((prev) => ({ ...prev, password: '' }));
                  }
                }}
              />
              {errors.password && (
                <span className="login-error-text">{errors.password}</span>
              )}
            </div>

            <button
              type="submit"
              className="login-submit-btn"
              disabled={submitting}
            >
              {submitting ? 'Signing in...' : 'Login'}
            </button>
          </form>

          <div className="login-demo-hint">
            <strong>Demo Account:</strong> demo@autorent.com / password123<br />
            <strong>Or Phone:</strong> 09123456789 / password123
          </div>

          <div className="login-footer-link">
            Return to <Link to="/">Home Page</Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default LoginPage;
