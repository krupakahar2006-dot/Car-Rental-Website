import { useCallback, useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import Alert from 'react-bootstrap/Alert';
import Spinner from 'react-bootstrap/Spinner';
import logo from '../../assets/Logo.webp';
import { GoogleAuthButton } from '../../Component/GoogleAuthButton';
import { useAuth } from '../../context/AuthContext';
import { resendEmailOtp } from '../../services/api';
import './auth.css';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /^[+]?[\d\s()-]{8,15}$/;

export function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, loading, login, verifyEmail, googleSignIn } = useAuth();
  const initialNotice = location.state && location.state.notice ? location.state.notice : '';

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({
    type: initialNotice ? 'success' : '',
    message: initialNotice,
  });
  const [submitting, setSubmitting] = useState(false);

  // OTP verification fallback when an unverified account tries to sign in
  const [verifyStep, setVerifyStep] = useState(false);
  const [pendingEmail, setPendingEmail] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [demoOtp, setDemoOtp] = useState('');
  const [resending, setResending] = useState(false);

  const handleGoogleCredential = useCallback(async function (credential) {
    try {
      setSubmitting(true);
      setStatus({ type: '', message: '' });
      const result = await googleSignIn(credential);
      const loggedUser = result && result.user ? result.user : null;
      const target = loggedUser && loggedUser.role === 'admin' ? '/admin' : '/home';
      navigate(target, { replace: true });
    } catch (err) {
      setStatus({
        type: 'error',
        message: err.message || 'Google sign-in failed. Please try again.',
      });
    } finally {
      setSubmitting(false);
    }
  }, [googleSignIn, navigate]);

  const handleGoogleError = useCallback(function (message) {
    setStatus({ type: 'error', message });
  }, []);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center min-vh-100">
        <Spinner animation="border" variant="primary" role="status">
          <span className="visually-hidden">Checking session...</span>
        </Spinner>
      </div>
    );
  }

  if (user) {
    return <Navigate to={user.role === 'admin' ? '/admin' : '/home'} replace />;
  }

  function validate() {
    const nextErrors = {};
    const trimmed = identifier.trim();

    if (!trimmed) {
      nextErrors.identifier = 'Email or phone number is required.';
    } else if (!emailRegex.test(trimmed) && !phoneRegex.test(trimmed)) {
      nextErrors.identifier = 'Enter a valid email address or phone number.';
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

    if (!validate()) return;

    try {
      setSubmitting(true);
      const result = await login({
        identifier: identifier.trim(),
        password,
      });

      const loggedUser = result && result.user ? result.user : null;
      const target = loggedUser && loggedUser.role === 'admin' ? '/admin' : '/home';
      setStatus({ type: 'success', message: result.message || 'Login successful!' });
      navigate(target, { replace: true });
    } catch (err) {
      if (err.data && err.data.requiresVerification && err.data.email) {
        setPendingEmail(err.data.email);
        setVerifyStep(true);
        setStatus({
          type: 'warning',
          message: err.message || 'Please verify your email with the OTP code.',
        });
      } else {
        setStatus({
          type: 'error',
          message: err.message || 'Invalid credentials. Please try again.',
        });
      }
    } finally {
      setSubmitting(false);
    }
  }

  async function handleVerifyOtpSubmit(e) {
    e.preventDefault();
    setStatus({ type: '', message: '' });
    if (!otpCode.trim()) {
      setStatus({ type: 'error', message: 'Please enter the 6-digit OTP code.' });
      return;
    }

    try {
      setSubmitting(true);
      const result = await verifyEmail(pendingEmail, otpCode.trim());
      const verifiedUser = result && result.user ? result.user : null;
      const target = verifiedUser && verifiedUser.role === 'admin' ? '/admin' : '/home';
      navigate(target, { replace: true });
    } catch (err) {
      setStatus({
        type: 'error',
        message: err.message || 'Invalid OTP code. Please try again.',
      });
    } finally {
      setSubmitting(false);
    }
  }

  async function handleResendOtp() {
    try {
      setResending(true);
      setStatus({ type: '', message: '' });
      const result = await resendEmailOtp(pendingEmail);
      setDemoOtp(result.demoOtp || '');
      setStatus({
        type: 'success',
        message: result.message || 'A new OTP code has been sent.',
      });
    } catch (err) {
      setStatus({
        type: 'error',
        message: err.message || 'Failed to resend OTP code.',
      });
    } finally {
      setResending(false);
    }
  }

  function handleLogoError(e) {
    e.currentTarget.style.display = 'none';
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo-wrap">
          <img
            src={logo}
            alt="AutoRent logo"
            className="auth-logo"
            onError={handleLogoError}
          />
        </div>

        <div className="auth-header">
          <p className="auth-subtitle">{verifyStep ? 'Email Verification' : 'Welcome Back'}</p>
          <h1 className="auth-title">
            {verifyStep ? (
              <>Verify your <span>Email</span></>
            ) : (
              <>Sign in to <span>AutoRent</span></>
            )}
          </h1>
          <p className="auth-desc">
            {verifyStep
              ? `Enter the 6-digit OTP sent to ${pendingEmail}.`
              : 'Log in to book vehicles, manage reservations, and explore our fleet.'}
          </p>
        </div>

        {status.message && (
          <Alert
            variant={
              status.type === 'success'
                ? 'success'
                : status.type === 'warning'
                  ? 'warning'
                  : 'danger'
            }
            className="py-2 small"
          >
            {status.message}
          </Alert>
        )}

        {verifyStep ? (
          <form onSubmit={handleVerifyOtpSubmit} noValidate>
            {demoOtp && (
              <div className="auth-demo-hint mb-3 mt-0">
                <strong>Local Demo OTP:</strong> {demoOtp} (valid for 15 minutes — add SMTP credentials in backend/.env to send real emails)
              </div>
            )}

            <div className="auth-field">
              <label htmlFor="login-otp-code" className="auth-label">
                6-Digit Verification OTP
              </label>
              <input
                id="login-otp-code"
                name="otpCode"
                type="text"
                inputMode="numeric"
                maxLength={6}
                className="auth-input"
                placeholder="Enter 6-digit OTP"
                value={otpCode}
                onChange={function (e) { setOtpCode(e.target.value); }}
              />
            </div>

            <button type="submit" className="auth-submit-btn" disabled={submitting}>
              {submitting ? 'Verifying...' : 'Verify & Continue'}
            </button>

            <div className="auth-resend-row">
              <button
                type="button"
                className="auth-resend-btn"
                onClick={handleResendOtp}
                disabled={resending}
              >
                {resending ? 'Sending...' : 'Resend OTP'}
              </button>
              <button
                type="button"
                className="auth-resend-btn"
                onClick={function () {
                  setVerifyStep(false);
                  setOtpCode('');
                  setDemoOtp('');
                  setStatus({ type: '', message: '' });
                }}
              >
                Back to Login
              </button>
            </div>
          </form>
        ) : (
          <>
            <form onSubmit={handleSubmit} noValidate>
              <div className="auth-field">
                <label htmlFor="auth-login-identifier" className="auth-label">
                  Email or Phone Number
                </label>
                <input
                  id="auth-login-identifier"
                  name="identifier"
                  type="text"
                  className={`auth-input ${errors.identifier ? 'has-error' : ''}`}
                  placeholder="name@example.com"
                  value={identifier}
                  onChange={function (e) {
                    setIdentifier(e.target.value);
                    if (errors.identifier) {
                      setErrors(function (prev) { return { ...prev, identifier: '' }; });
                    }
                  }}
                />
                {errors.identifier && <span className="auth-error">{errors.identifier}</span>}
              </div>

              <div className="auth-field">
                <label htmlFor="auth-login-password" className="auth-label">
                  Password
                </label>
                <input
                  id="auth-login-password"
                  name="password"
                  type="password"
                  className={`auth-input ${errors.password ? 'has-error' : ''}`}
                  placeholder="Minimum 6 characters"
                  value={password}
                  onChange={function (e) {
                    setPassword(e.target.value);
                    if (errors.password) {
                      setErrors(function (prev) { return { ...prev, password: '' }; });
                    }
                  }}
                />
                {errors.password && <span className="auth-error">{errors.password}</span>}
              </div>

              <div className="auth-row-between">
                <Link to="/forgot-password" className="auth-link">
                  Forgot Password?
                </Link>
              </div>

              <button type="submit" className="auth-submit-btn" disabled={submitting}>
                {submitting ? 'Signing in...' : 'Login'}
              </button>
            </form>

            <div className="auth-divider">or</div>

            <GoogleAuthButton
              label="continue_with"
              onCredential={handleGoogleCredential}
              onError={handleGoogleError}
            />
          </>
        )}

        <div className="auth-footer-links">
          New to AutoRent?{' '}
          <Link to="/register" className="auth-link">
            Create an Account
          </Link>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
