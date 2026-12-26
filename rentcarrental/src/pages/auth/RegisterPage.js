import { useCallback, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import Alert from 'react-bootstrap/Alert';
import Spinner from 'react-bootstrap/Spinner';
import logo from '../../assets/Logo.webp';
import { GoogleAuthButton } from '../../Component/GoogleAuthButton';
import { useAuth } from '../../context/AuthContext';
import { resendEmailOtp } from '../../services/api';
import './auth.css';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /^[+]?[\d\s()-]{8,15}$/;

export function RegisterPage() {
  const navigate = useNavigate();
  const { user, loading, register, verifyEmail, googleSignIn } = useAuth();

  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [demoOtp, setDemoOtp] = useState('');
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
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
    if (!name.trim()) nextErrors.name = 'Full name is required.';
    if (!email.trim()) {
      nextErrors.email = 'Email address is required.';
    } else if (!emailRegex.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!phone.trim()) {
      nextErrors.phone = 'Phone number is required.';
    } else if (!phoneRegex.test(phone.trim())) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (!password) {
      nextErrors.password = 'Password is required.';
    } else if (password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.';
    }
    if (confirmPassword !== password) {
      nextErrors.confirmPassword = 'Passwords do not match.';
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
      const result = await register({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        password,
      });

      if (result && result.requiresVerification) {
        setDemoOtp(result.demoOtp || '');
        setStep(2);
        setStatus({
          type: 'success',
          message: result.message || 'Verification OTP sent to your email!',
        });
      } else {
        navigate('/home', { replace: true });
      }
    } catch (err) {
      setStatus({
        type: 'error',
        message: err.message || 'Registration failed. Please try again.',
      });
    } finally {
      setSubmitting(false);
    }
  }

  async function handleVerifyOtp(e) {
    e.preventDefault();
    setStatus({ type: '', message: '' });
    if (!otpCode.trim()) {
      setStatus({ type: 'error', message: 'Please enter the 6-digit OTP code.' });
      return;
    }

    try {
      setSubmitting(true);
      const result = await verifyEmail(email.trim(), otpCode.trim());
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
      const result = await resendEmailOtp(email.trim());
      setDemoOtp(result.demoOtp || '');
      setStatus({
        type: 'success',
        message: result.message || 'A new OTP code has been sent.',
      });
    } catch (err) {
      setStatus({
        type: 'error',
        message: err.message || 'Could not resend OTP right now.',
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
          <p className="auth-subtitle">{step === 1 ? 'Join AutoRent' : 'Email Verification'}</p>
          <h1 className="auth-title">
            {step === 1 ? (
              <>Create your <span>Account</span></>
            ) : (
              <>Verify your <span>Email</span></>
            )}
          </h1>
          <p className="auth-desc">
            {step === 1
              ? 'Register once to reserve cars and track your bookings easily.'
              : `Enter the 6-digit OTP code sent to ${email.trim()}.`}
          </p>
        </div>

        {status.message && (
          <Alert variant={status.type === 'success' ? 'success' : 'danger'} className="py-2 small">
            {status.message}
          </Alert>
        )}

        {step === 1 ? (
          <>
            <form onSubmit={handleSubmit} noValidate>
              <div className="auth-field">
                <label htmlFor="register-full-name" className="auth-label">
                  Full Name
                </label>
                <input
                  id="register-full-name"
                  name="name"
                  type="text"
                  className={`auth-input ${errors.name ? 'has-error' : ''}`}
                  placeholder="e.g. Ali Rezaei"
                  value={name}
                  onChange={function (e) { setName(e.target.value); }}
                />
                {errors.name && <span className="auth-error">{errors.name}</span>}
              </div>

              <div className="auth-field">
                <label htmlFor="register-email" className="auth-label">
                  Email Address
                </label>
                <input
                  id="register-email"
                  name="email"
                  type="email"
                  className={`auth-input ${errors.email ? 'has-error' : ''}`}
                  placeholder="name@example.com"
                  value={email}
                  onChange={function (e) { setEmail(e.target.value); }}
                />
                {errors.email && <span className="auth-error">{errors.email}</span>}
              </div>

              <div className="auth-field">
                <label htmlFor="register-phone-number" className="auth-label">
                  Phone Number
                </label>
                <input
                  id="register-phone-number"
                  name="phone"
                  type="tel"
                  className={`auth-input ${errors.phone ? 'has-error' : ''}`}
                  placeholder="09xx xxx xxxx"
                  value={phone}
                  onChange={function (e) { setPhone(e.target.value); }}
                />
                {errors.phone && <span className="auth-error">{errors.phone}</span>}
              </div>

              <div className="auth-field">
                <label htmlFor="register-password" className="auth-label">
                  Password
                </label>
                <input
                  id="register-password"
                  name="password"
                  type="password"
                  className={`auth-input ${errors.password ? 'has-error' : ''}`}
                  placeholder="Minimum 6 characters"
                  value={password}
                  onChange={function (e) { setPassword(e.target.value); }}
                />
                {errors.password && <span className="auth-error">{errors.password}</span>}
              </div>

              <div className="auth-field">
                <label htmlFor="register-confirm-password" className="auth-label">
                  Confirm Password
                </label>
                <input
                  id="register-confirm-password"
                  name="confirmPassword"
                  type="password"
                  className={`auth-input ${errors.confirmPassword ? 'has-error' : ''}`}
                  placeholder="Re-enter your password"
                  value={confirmPassword}
                  onChange={function (e) { setConfirmPassword(e.target.value); }}
                />
                {errors.confirmPassword && <span className="auth-error">{errors.confirmPassword}</span>}
              </div>

              <button type="submit" className="auth-submit-btn" disabled={submitting}>
                {submitting ? 'Sending OTP...' : 'Create Account'}
              </button>
            </form>

            <div className="auth-divider">or</div>

            <GoogleAuthButton
              label="signup_with"
              onCredential={handleGoogleCredential}
              onError={handleGoogleError}
            />
          </>
        ) : (
          <form onSubmit={handleVerifyOtp} noValidate>
            {demoOtp && (
              <div className="auth-demo-hint mb-3 mt-0">
                <strong>Local Demo OTP:</strong> {demoOtp} (valid for 15 minutes — add SMTP credentials in backend/.env to send real emails)
              </div>
            )}

            <div className="auth-field">
              <label htmlFor="register-otp-code" className="auth-label">
                6-Digit Verification OTP
              </label>
              <input
                id="register-otp-code"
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
              {submitting ? 'Verifying...' : 'Verify Email & Sign In'}
            </button>

            <div className="auth-resend-row">
              <span>Didn&apos;t receive the code?</span>
              <button
                type="button"
                className="auth-resend-btn"
                onClick={handleResendOtp}
                disabled={resending}
              >
                {resending ? 'Sending...' : 'Resend OTP'}
              </button>
            </div>
          </form>
        )}

        <div className="auth-footer-links">
          Already have an account?{' '}
          <Link to="/login" className="auth-link">
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
}

export default RegisterPage;
