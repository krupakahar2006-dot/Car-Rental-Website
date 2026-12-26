import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import Alert from 'react-bootstrap/Alert';
import Spinner from 'react-bootstrap/Spinner';
import logo from '../../assets/Logo.webp';
import { useAuth } from '../../context/AuthContext';
import { forgotPassword, resetPassword } from '../../services/api';
import './auth.css';

export function ForgotPasswordPage() {
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [resetCode, setResetCode] = useState('');
  const [demoCode, setDemoCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [status, setStatus] = useState({ type: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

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

  async function handleRequestCode(e) {
    e.preventDefault();
    setStatus({ type: '', message: '' });
    if (!email.trim()) {
      setStatus({ type: 'error', message: 'Please enter your email address.' });
      return;
    }

    try {
      setSubmitting(true);
      const result = await forgotPassword(email.trim());
      setDemoCode(result.demoResetToken || '');
      setStep(2);
      setStatus({
        type: 'success',
        message: 'Reset code generated! Enter it below with your new password.',
      });
    } catch (err) {
      setStatus({ type: 'error', message: err.message || 'Could not generate reset code.' });
    } finally {
      setSubmitting(false);
    }
  }

  async function handleResetSubmit(e) {
    e.preventDefault();
    setStatus({ type: '', message: '' });

    if (!resetCode.trim() || !newPassword) {
      setStatus({ type: 'error', message: 'Please enter the reset code and new password.' });
      return;
    }
    if (newPassword.length < 6) {
      setStatus({ type: 'error', message: 'New password must be at least 6 characters.' });
      return;
    }
    if (newPassword !== confirmPassword) {
      setStatus({ type: 'error', message: 'Passwords do not match.' });
      return;
    }

    try {
      setSubmitting(true);
      await resetPassword({
        email: email.trim(),
        token: resetCode.trim(),
        newPassword,
      });
      navigate('/login', {
        replace: true,
        state: { notice: 'Password updated! You can now log in with your new password.' },
      });
    } catch (err) {
      setStatus({ type: 'error', message: err.message || 'Password reset failed.' });
    } finally {
      setSubmitting(false);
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
          <p className="auth-subtitle">Account Recovery</p>
          <h1 className="auth-title">
            Reset your <span>Password</span>
          </h1>
          <p className="auth-desc">
            {step === 1
              ? 'Enter your registered email to receive a 6-digit reset code.'
              : 'Enter your reset code and choose a new password.'}
          </p>
        </div>

        {status.message && (
          <Alert variant={status.type === 'success' ? 'success' : 'danger'} className="py-2 small">
            {status.message}
          </Alert>
        )}

        {step === 1 ? (
          <form onSubmit={handleRequestCode} noValidate>
            <div className="auth-field">
              <label htmlFor="forgot-email" className="auth-label">
                Registered Email
              </label>
              <input
                id="forgot-email"
                name="email"
                type="email"
                className="auth-input"
                placeholder="name@example.com"
                value={email}
                onChange={function (e) { setEmail(e.target.value); }}
              />
            </div>

            <button type="submit" className="auth-submit-btn" disabled={submitting}>
              {submitting ? 'Sending Code...' : 'Send Reset Code'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleResetSubmit} noValidate>
            {demoCode && (
              <div className="auth-demo-hint mb-3 mt-0">
                <strong>Local Demo OTP:</strong> {demoCode} (valid for 15 minutes)
              </div>
            )}

            <div className="auth-field">
              <label htmlFor="reset-code" className="auth-label">
                6-Digit Reset Code
              </label>
              <input
                id="reset-code"
                name="resetCode"
                type="text"
                className="auth-input"
                placeholder="Enter 6-digit code"
                value={resetCode}
                onChange={function (e) { setResetCode(e.target.value); }}
              />
            </div>

            <div className="auth-field">
              <label htmlFor="reset-new-password" className="auth-label">
                New Password
              </label>
              <input
                id="reset-new-password"
                name="newPassword"
                type="password"
                className="auth-input"
                placeholder="Minimum 6 characters"
                value={newPassword}
                onChange={function (e) { setNewPassword(e.target.value); }}
              />
            </div>

            <div className="auth-field">
              <label htmlFor="reset-confirm-password" className="auth-label">
                Confirm New Password
              </label>
              <input
                id="reset-confirm-password"
                name="confirmPassword"
                type="password"
                className="auth-input"
                placeholder="Re-enter new password"
                value={confirmPassword}
                onChange={function (e) { setConfirmPassword(e.target.value); }}
              />
            </div>

            <button type="submit" className="auth-submit-btn" disabled={submitting}>
              {submitting ? 'Resetting...' : 'Reset Password'}
            </button>
          </form>
        )}

        <div className="auth-footer-links">
          Remembered your password?{' '}
          <Link to="/login" className="auth-link">
            Back to Login
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ForgotPasswordPage;
