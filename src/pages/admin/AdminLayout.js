import { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import Button from 'react-bootstrap/Button';
import Nav from 'react-bootstrap/Nav';
import logoFooter from '../../assets/Logo_footer.webp';
import { useAuth } from '../../context/AuthContext';
import '../../styles/admin.css';

export function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  async function handleLogout() {
    await logout(navigate);
  }

  function closeSidebar() {
    setSidebarOpen(false);
  }

  function handleLogoError(e) {
    e.currentTarget.style.display = 'none';
  }

  function navLinkClass({ isActive }) {
    return `admin-nav-link ${isActive ? 'active' : ''}`;
  }

  return (
    <div className="admin-shell">
      <div
        className={`admin-sidebar-backdrop ${sidebarOpen ? 'open' : ''}`}
        onClick={closeSidebar}
      ></div>

      <aside className={`admin-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <Link to="/admin" className="admin-brand" onClick={closeSidebar}>
          <img
            src={logoFooter}
            alt="AutoRent Admin"
            className="admin-brand-logo"
            onError={handleLogoError}
          />
          <span className="admin-brand-badge">CMS</span>
        </Link>

        <Nav className="admin-nav flex-column">
          <NavLink to="/admin" end className={navLinkClass} onClick={closeSidebar}>
            Dashboard
          </NavLink>
          <NavLink to="/admin/cars" className={navLinkClass} onClick={closeSidebar}>
            Manage Cars
          </NavLink>
          <NavLink to="/admin/articles" className={navLinkClass} onClick={closeSidebar}>
            Manage Articles
          </NavLink>
          <NavLink to="/admin/bookings" className={navLinkClass} onClick={closeSidebar}>
            Bookings
          </NavLink>
          <NavLink to="/admin/reviews" className={navLinkClass} onClick={closeSidebar}>
            Reviews
          </NavLink>
          <NavLink to="/admin/faqs" className={navLinkClass} onClick={closeSidebar}>
            FAQs
          </NavLink>
          <NavLink to="/admin/messages" className={navLinkClass} onClick={closeSidebar}>
            Messages
          </NavLink>
          <NavLink to="/admin/users" className={navLinkClass} onClick={closeSidebar}>
            Users
          </NavLink>
          <NavLink to="/admin/profile" className={navLinkClass} onClick={closeSidebar}>
            My Profile
          </NavLink>
          <Link to="/home" className="admin-nav-link" onClick={closeSidebar}>
            Back to Website
          </Link>
        </Nav>

        <div className="admin-sidebar-footer">
          <div className="admin-user-info">
            <p className="admin-user-name">{user ? user.name : 'Admin'}</p>
            <p className="admin-user-email">{user ? user.email : ''}</p>
          </div>
          <Button
            variant="outline-warning"
            size="sm"
            className="w-100"
            onClick={handleLogout}
          >
            Logout
          </Button>
        </div>
      </aside>

      <div className="admin-content-area">
        <header className="admin-topbar">
          <div className="admin-topbar-left">
            <button
              type="button"
              className="admin-menu-btn"
              onClick={function () { setSidebarOpen(!sidebarOpen); }}
              aria-label="Toggle admin menu"
            >
              Menu
            </button>
            <h1 className="admin-page-title">AutoRent Admin CMS</h1>
          </div>

          <div className="d-flex align-items-center gap-2">
            <Link to="/home" className="btn btn-outline-secondary btn-sm d-none d-sm-inline-flex">
              View Site
            </Link>
            <Button variant="primary" size="sm" onClick={handleLogout}>
              Logout
            </Button>
          </div>
        </header>

        <main className="admin-main">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;
