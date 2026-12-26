import { useEffect, useRef } from 'react';

const GOOGLE_CLIENT_ID = process.env.REACT_APP_GOOGLE_CLIENT_ID || '';

export function GoogleAuthButton(props) {
  const { onCredential, onError, label } = props;
  const containerRef = useRef(null);

  useEffect(function () {
    if (!GOOGLE_CLIENT_ID) return;

    let cancelled = false;
    let pollTimer = null;

    function initGoogleButton() {
      if (cancelled) return;
      if (!window.google || !window.google.accounts || !window.google.accounts.id) {
        pollTimer = setTimeout(initGoogleButton, 200);
        return;
      }
      if (!containerRef.current) return;

      try {
        window.google.accounts.id.initialize({
          client_id: GOOGLE_CLIENT_ID,
          callback: function (response) {
            if (response && response.credential) {
              if (typeof onCredential === 'function') {
                onCredential(response.credential);
              }
            } else if (typeof onError === 'function') {
              onError('Google sign-in did not return a valid token.');
            }
          },
        });

        containerRef.current.innerHTML = '';
        const targetWidth = Math.min(396, Math.max(240, containerRef.current.offsetWidth || 320));
        window.google.accounts.id.renderButton(containerRef.current, {
          theme: 'outline',
          size: 'large',
          text: label === 'signup_with' ? 'signup_with' : 'continue_with',
          shape: 'rectangular',
          width: targetWidth,
        });
      } catch (err) {
        if (typeof onError === 'function') {
          onError(err.message || 'Could not load Google Sign-In button.');
        }
      }
    }

    initGoogleButton();

    return function () {
      cancelled = true;
      if (pollTimer) clearTimeout(pollTimer);
    };
  }, [onCredential, onError, label]);

  function handleFallbackClick() {
    if (typeof onError === 'function') {
      onError(
        'Google Sign-In is not configured yet. Add REACT_APP_GOOGLE_CLIENT_ID to rentcarrental/.env and GOOGLE_CLIENT_ID to backend/.env.'
      );
    }
  }

  return (
    <div className="auth-google-wrap">
      {GOOGLE_CLIENT_ID ? (
        <div ref={containerRef} style={{ width: '100%', display: 'flex', justifyContent: 'center' }} />
      ) : (
        <button
          type="button"
          className="auth-google-fallback-btn"
          onClick={handleFallbackClick}
        >
          <svg
            className="auth-google-icon"
            viewBox="0 0 48 48"
            aria-hidden="true"
          >
            <path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.6-.4-3.9z" />
            <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 8 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
            <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
            <path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z" />
          </svg>
          <span>Continue with Google</span>
        </button>
      )}
    </div>
  );
}

export default GoogleAuthButton;
