import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../../Component/Navbar';
import Footer from '../../Component/Footer';
import { loginUser, registerUser } from '../../services/api';
import './LoginPage.css';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /^[+]?[\d\s()-]{8,15}$/;

export function LoginPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const isRegister = mode === 'register';

  function validate() {
    const nextErrors = {};
    const trimmed = identifier.trim();

    if (isRegister && !name.trim()) {
      nextErrors.name = 'Full name is required.';
    }

    if (!trimmed) {
      nextErrors.identifier = isRegister
        ? 'Email address is required.'
        : 'Email or phone number is required.';
    } else if (isRegister) {
      if (!emailRegex.test(trimmed)) {
        nextErrors.identifier = 'Please enter a valid email address.';
      }
    } else if (!emailRegex.test(trimmed) && !phoneRegex.test(trimmed)) {
      nextErrors.identifier = 'Please enter a valid email address or phone number.';
    }

    if (isRegister && phone.trim() && !phoneRegex.test(phone.trim())) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }

    if (!password) {
      nextErrors.password = 'Password is required.';
    } else if (password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters long.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus({ type: '', message: '' });

    if (!validate()) {
      return;
    }

    try {
      setSubmitting(true);
      const result = isRegister
        ? await registerUser({
            name: name.trim(),
            email: identifier.trim(),
            phone: phone.trim(),
            password,
          })
        : await loginUser({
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
        message: result.message || (isRegister ? 'Account created! Redirecting...' : 'Login successful! Redirecting...'),
      });

      setTimeout(function () {
        navigate('/');
      }, 900);
    } catch (err) {
      setStatus({
        type: 'error',
        message: err.message || 'Authentication failed. Please try again.',
      });
    } finally {
      setSubmitting(false);
    }
  }

  function switchMode(nextMode) {
    setMode(nextMode);
    setErrors({});
    setStatus({ type: '', message: '' });
  }

  return (
    <div className="login-page-section">
      <Navbar />

      <main className="login-main-wrapper">
        <div className="login-card">
          <div className="login-card-header">
            <p className="login-subtitle">{isRegister ? 'Create Account' : 'Welcome Back'}</p>
            <h1 className="login-title">
              {isRegister ? 'Join ' : 'Sign in to '}
              <span>AutoRent</span>
            </h1>
            <p className="login-desc">
              {isRegister
                ? 'Register once for faster reservations and saved trip preferences.'
                : 'Access your bookings, saved preferences, and faster car reservations.'}
            </p>
          </div>

          {status.message && (
            <div className={`login-status-box ${status.type}`} role="alert">
              {status.message}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            {isRegister && (
              <div className="login-field">
                <label htmlFor="register-name" className="login-label">
                  Full Name
                </label>
                <input
                  id="register-name"
                  name="name"
                  type="text"
                  className={`login-input ${errors.name ? 'has-error' : ''}`}
                  placeholder="e.g. Ali Rezaei"
                  value={name}
                  onChange={function (e) {
                    setName(e.target.value);
                    if (errors.name) setErrors(function (prev) { return { ...prev, name: '' }; });
                  }}
                />
                {errors.name && <span className="login-error-text">{errors.name}</span>}
              </div>
            )}

            <div className="login-field">
              <label htmlFor="login-identifier" className="login-label">
                {isRegister ? 'Email Address' : 'Email or Phone Number'}
              </label>
              <input
                id="login-identifier"
                name="identifier"
                type="text"
                className={`login-input ${errors.identifier ? 'has-error' : ''}`}
                placeholder={isRegister ? 'name@example.com' : 'e.g. demo@autorent.com or 09123456789'}
                value={identifier}
                onChange={function (e) {
                  setIdentifier(e.target.value);
                  if (errors.identifier) {
                    setErrors(function (prev) { return { ...prev, identifier: '' }; });
                  }
                }}
              />
              {errors.identifier && (
                <span className="login-error-text">{errors.identifier}</span>
              )}
            </div>

            {isRegister && (
              <div className="login-field">
                <label htmlFor="register-phone" className="login-label">
                  Phone Number (optional)
                </label>
                <input
                  id="register-phone"
                  name="phone"
                  type="tel"
                  className={`login-input ${errors.phone ? 'has-error' : ''}`}
                  placeholder="09xx xxx xxxx"
                  value={phone}
                  onChange={function (e) {
                    setPhone(e.target.value);
                    if (errors.phone) setErrors(function (prev) { return { ...prev, phone: '' }; });
                  }}
                />
                {errors.phone && <span className="login-error-text">{errors.phone}</span>}
              </div>
            )}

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
                onChange={function (e) {
                  setPassword(e.target.value);
                  if (errors.password) {
                    setErrors(function (prev) { return { ...prev, password: '' }; });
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
              {submitting
                ? (isRegister ? 'Creating account...' : 'Signing in...')
                : (isRegister ? 'Create Account' : 'Login')}
            </button>
          </form>

          {!isRegister && (
            <div className="login-demo-hint">
              <strong>Demo Account:</strong> demo@autorent.com / password123<br />
              <strong>Or Phone:</strong> 09123456789 / password123
            </div>
          )}

          <div className="login-footer-link">
            {isRegister ? (
              <>
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={function () { switchMode('login'); }}
                  style={{ border: 'none', background: 'transparent', color: '#1d4ed8', fontWeight: 600, cursor: 'pointer', padding: 0 }}
                >
                  Sign in
                </button>
              </>
            ) : (
              <>
                New to AutoRent?{' '}
                <button
                  type="button"
                  onClick={function () { switchMode('register'); }}
                  style={{ border: 'none', background: 'transparent', color: '#1d4ed8', fontWeight: 600, cursor: 'pointer', padding: 0 }}
                >
                  Create an account
                </button>
              </>
            )}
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
