import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  getCurrentSession,
  googleLogin as apiGoogleLogin,
  login as apiLogin,
  logout as apiLogout,
  registerUser as apiRegister,
  verifyEmailOtp as apiVerifyEmailOtp,
} from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider(props) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const verifySession = useCallback(async function (showSpinner) {
    if (showSpinner) {
      setLoading(true);
    }
    try {
      const data = await getCurrentSession();
      if (data && data.user) {
        setUser(data.user);
      } else {
        setUser(null);
      }
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(function () {
    verifySession(true);
  }, [verifySession]);

  useEffect(function () {
    function handlePageShow(event) {
      if (event.persisted) {
        verifySession(true);
      }
    }
    window.addEventListener('pageshow', handlePageShow);
    return function () {
      window.removeEventListener('pageshow', handlePageShow);
    };
  }, [verifySession]);

  async function login(credentials) {
    const data = await apiLogin(credentials);
    if (data && data.user) {
      setUser(data.user);
    }
    return data;
  }

  async function register(userData) {
    const data = await apiRegister(userData);
    if (data && data.user && !data.requiresVerification) {
      setUser(data.user);
    }
    return data;
  }

  async function verifyEmail(email, otp) {
    const data = await apiVerifyEmailOtp({ email, otp });
    if (data && data.user) {
      setUser(data.user);
    }
    return data;
  }

  async function googleSignIn(credential) {
    const data = await apiGoogleLogin(credential);
    if (data && data.user) {
      setUser(data.user);
    }
    return data;
  }

  async function logout(navigateFn) {
    try {
      await apiLogout();
    } catch {
      // Clear local session state even if network logout fails
    } finally {
      setUser(null);
      localStorage.removeItem('autorent_user');
      localStorage.removeItem('autorent_token');
      if (typeof navigateFn === 'function') {
        navigateFn('/login', { replace: true });
      }
    }
  }

  function updateUserState(nextUser) {
    if (nextUser) {
      setUser(nextUser);
    }
  }

  const value = {
    user,
    loading,
    login,
    register,
    verifyEmail,
    googleSignIn,
    logout,
    refreshSession: verifySession,
    updateUserState,
    isAdmin: Boolean(user && user.role === 'admin'),
  };

  return (
    <AuthContext.Provider value={value}>
      {props.children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
