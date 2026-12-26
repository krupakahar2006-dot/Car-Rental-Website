import './App.css';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Spinner from 'react-bootstrap/Spinner';
import { Home } from './pages/Home';
import { PDP } from './pages/pdp';
import { Contactus } from './pages/Contactus';
import { Aboutus } from './pages/Aboutus';
import { Blog } from './pages/Blog';
import { Services } from './pages/Services';
import { MyBookings } from './pages/MyBookings';
import { ProfilePage } from './pages/ProfilePage';
import { NotFound } from './pages/NotFound/NotFound';
import { LoginPage } from './pages/auth/LoginPage';
import { RegisterPage } from './pages/auth/RegisterPage';
import { ForgotPasswordPage } from './pages/auth/ForgotPasswordPage';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ProtectedUserRoute } from './Component/ProtectedUserRoute';
import { ProtectedAdminRoute } from './Component/ProtectedAdminRoute';
import { AdminLayout } from './pages/admin/AdminLayout';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { ManageCars } from './pages/admin/ManageCars';
import { ManageArticles } from './pages/admin/ManageArticles';
import { ManageBookings } from './pages/admin/ManageBookings';
import { ManageReviews } from './pages/admin/ManageReviews';
import { ManageFaqs } from './pages/admin/ManageFaqs';
import { ManageMessages } from './pages/admin/ManageMessages';
import { ManageUsers } from './pages/admin/ManageUsers';
import { AdminProfile } from './pages/admin/AdminProfile';

function RootEntry() {
  const { user, loading, isAdmin } = useAuth();

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center min-vh-100">
        <Spinner animation="border" variant="primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (isAdmin) {
    return <Navigate to="/admin" replace />;
  }

  return <Navigate to="/home" replace />;
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* First open: Login when unauthenticated, role-based redirect when signed in */}
          <Route path="/" element={<RootEntry />} />

          {/* Public Auth Pages (no Navbar or Footer) */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />

          {/* Protected Customer Website Routes */}
          <Route
            path="/home"
            element={
              <ProtectedUserRoute>
                <Home />
              </ProtectedUserRoute>
            }
          />
          <Route
            path="/Contactus"
            element={
              <ProtectedUserRoute>
                <Contactus />
              </ProtectedUserRoute>
            }
          />
          <Route
            path="/contact"
            element={
              <ProtectedUserRoute>
                <Contactus />
              </ProtectedUserRoute>
            }
          />
          <Route
            path="/Aboutus"
            element={
              <ProtectedUserRoute>
                <Aboutus />
              </ProtectedUserRoute>
            }
          />
          <Route
            path="/about"
            element={
              <ProtectedUserRoute>
                <Aboutus />
              </ProtectedUserRoute>
            }
          />
          <Route
            path="/Blog"
            element={
              <ProtectedUserRoute>
                <Blog />
              </ProtectedUserRoute>
            }
          />
          <Route
            path="/blog"
            element={
              <ProtectedUserRoute>
                <Blog />
              </ProtectedUserRoute>
            }
          />
          <Route
            path="/blog/:id"
            element={
              <ProtectedUserRoute>
                <Blog />
              </ProtectedUserRoute>
            }
          />
          <Route
            path="/Services"
            element={
              <ProtectedUserRoute>
                <Services />
              </ProtectedUserRoute>
            }
          />
          <Route
            path="/services"
            element={
              <ProtectedUserRoute>
                <Services />
              </ProtectedUserRoute>
            }
          />
          <Route
            path="/car-details"
            element={
              <ProtectedUserRoute>
                <PDP />
              </ProtectedUserRoute>
            }
          />
          <Route
            path="/car-details/:id"
            element={
              <ProtectedUserRoute>
                <PDP />
              </ProtectedUserRoute>
            }
          />
          <Route
            path="/my-bookings"
            element={
              <ProtectedUserRoute>
                <MyBookings />
              </ProtectedUserRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedUserRoute>
                <ProfilePage />
              </ProtectedUserRoute>
            }
          />

          {/* Protected Admin CMS Routes (no public Navbar or Footer) */}
          <Route
            path="/admin"
            element={
              <ProtectedAdminRoute>
                <AdminLayout />
              </ProtectedAdminRoute>
            }
          >
            <Route index element={<AdminDashboard />} />
            <Route path="cars" element={<ManageCars />} />
            <Route path="articles" element={<ManageArticles />} />
            <Route path="bookings" element={<ManageBookings />} />
            <Route path="reviews" element={<ManageReviews />} />
            <Route path="faqs" element={<ManageFaqs />} />
            <Route path="messages" element={<ManageMessages />} />
            <Route path="users" element={<ManageUsers />} />
            <Route path="profile" element={<AdminProfile />} />
          </Route>

          {/* Fallback 404 route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
