import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Alert from 'react-bootstrap/Alert';
import Badge from 'react-bootstrap/Badge';
import Card from 'react-bootstrap/Card';
import Col from 'react-bootstrap/Col';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Spinner from 'react-bootstrap/Spinner';
import Table from 'react-bootstrap/Table';
import { getAdminStats, getBookings } from '../../services/api';

function getStatusVariant(status) {
  if (status === 'Confirmed') return 'success';
  if (status === 'Completed') return 'primary';
  if (status === 'Cancelled') return 'danger';
  return 'warning';
}

export function AdminDashboard() {
  const [stats, setStats] = useState({
    totalCars: 0,
    totalArticles: 0,
    totalUsers: 0,
    totalBookings: 0,
    pendingBookings: 0,
    confirmedBookings: 0,
    totalMessages: 0,
  });
  const [recentBookings, setRecentBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(function () {
    let isMounted = true;
    async function loadDashboard() {
      try {
        setLoading(true);
        setError('');
        const [statsData, bookingsData] = await Promise.all([
          getAdminStats(),
          getBookings(),
        ]);
        if (!isMounted) return;
        setStats(statsData || {});
        const sorted = Array.isArray(bookingsData)
          ? bookingsData.slice().sort(function (a, b) {
              return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
            })
          : [];
        setRecentBookings(sorted.slice(0, 6));
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Failed to load dashboard data.');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }
    loadDashboard();

    return function () {
      isMounted = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="d-flex justify-content-center py-5">
        <Spinner animation="border" variant="primary" />
      </div>
    );
  }

  return (
    <Container fluid className="px-0">
      {error && <Alert variant="danger">{error}</Alert>}

      <Row className="g-3 mb-4">
        <Col xs={12} sm={6} lg={4} xl={2}>
          <Card className="admin-stat-card admin-stat-accent-blue">
            <Card.Body>
              <div className="admin-stat-label">Total Cars</div>
              <div className="admin-stat-value">{stats.totalCars || 0}</div>
            </Card.Body>
          </Card>
        </Col>
        <Col xs={12} sm={6} lg={4} xl={2}>
          <Card className="admin-stat-card admin-stat-accent-dark">
            <Card.Body>
              <div className="admin-stat-label">Articles</div>
              <div className="admin-stat-value">{stats.totalArticles || 0}</div>
            </Card.Body>
          </Card>
        </Col>
        <Col xs={12} sm={6} lg={4} xl={2}>
          <Card className="admin-stat-card admin-stat-accent-blue">
            <Card.Body>
              <div className="admin-stat-label">Users</div>
              <div className="admin-stat-value">{stats.totalUsers || 0}</div>
            </Card.Body>
          </Card>
        </Col>
        <Col xs={12} sm={6} lg={4} xl={2}>
          <Card className="admin-stat-card admin-stat-accent-dark">
            <Card.Body>
              <div className="admin-stat-label">Total Bookings</div>
              <div className="admin-stat-value">{stats.totalBookings || 0}</div>
            </Card.Body>
          </Card>
        </Col>
        <Col xs={12} sm={6} lg={4} xl={2}>
          <Card className="admin-stat-card admin-stat-accent-yellow">
            <Card.Body>
              <div className="admin-stat-label">Pending</div>
              <div className="admin-stat-value">{stats.pendingBookings || 0}</div>
            </Card.Body>
          </Card>
        </Col>
        <Col xs={12} sm={6} lg={4} xl={2}>
          <Card className="admin-stat-card admin-stat-accent-green">
            <Card.Body>
              <div className="admin-stat-label">Messages</div>
              <div className="admin-stat-value">{stats.totalMessages || 0}</div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Card className="admin-panel-card">
        <Card.Header className="bg-white d-flex justify-content-between align-items-center flex-wrap gap-2 py-3">
          <h2 className="h6 mb-0 fw-bold">Recent Bookings</h2>
          <Link to="/admin/bookings" className="btn btn-outline-primary btn-sm">
            View All Bookings
          </Link>
        </Card.Header>
        <Card.Body className="p-0">
          <div className="admin-table-wrap">
            <Table hover responsive className="mb-0 align-middle">
              <thead className="table-light">
                <tr>
                  <th>ID</th>
                  <th>Customer</th>
                  <th>Car</th>
                  <th>Dates</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentBookings.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="text-center text-muted py-4">
                      No bookings yet.
                    </td>
                  </tr>
                ) : (
                  recentBookings.map(function (booking) {
                    const status = booking.status || 'Pending';
                    return (
                      <tr key={booking.id || booking.confirmationId}>
                        <td className="text-nowrap">{booking.confirmationId || booking.id}</td>
                        <td>{booking.customer && booking.customer.name ? booking.customer.name : 'Guest'}</td>
                        <td>{booking.carName || `Car #${booking.carId || '-'}`}</td>
                        <td className="text-nowrap">
                          {booking.pickupDate} → {booking.returnDate}
                        </td>
                        <td>
                          <Badge
                            bg={getStatusVariant(status)}
                            text={status === 'Pending' ? 'dark' : 'light'}
                          >
                            {status}
                          </Badge>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </Table>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default AdminDashboard;
