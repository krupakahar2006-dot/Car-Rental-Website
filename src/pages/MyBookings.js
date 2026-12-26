import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Alert from 'react-bootstrap/Alert';
import Badge from 'react-bootstrap/Badge';
import Card from 'react-bootstrap/Card';
import Container from 'react-bootstrap/Container';
import Spinner from 'react-bootstrap/Spinner';
import Table from 'react-bootstrap/Table';
import Navbar from '../Component/Navbar';
import Footer from '../Component/Footer';
import { getMyBookings } from '../services/api';
import { useAuth } from '../context/AuthContext';

function getStatusVariant(status) {
  if (status === 'Confirmed') return 'success';
  if (status === 'Completed') return 'primary';
  if (status === 'Cancelled') return 'danger';
  return 'warning';
}

export function MyBookings() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(function () {
    let isMounted = true;
    async function loadBookings() {
      try {
        setLoading(true);
        setError('');
        const data = await getMyBookings();
        if (!isMounted) return;
        const sorted = Array.isArray(data)
          ? data.slice().sort(function (a, b) {
              return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
            })
          : [];
        setBookings(sorted);
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Could not load your bookings right now.');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }
    loadBookings();

    return function () {
      isMounted = false;
    };
  }, []);

  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      <div className="bg-dark pb-4">
        <Navbar />
        <Container className="pt-4 text-white">
          <p className="mb-1 small">
            <Link to="/home" className="text-warning text-decoration-none">Home</Link>
            <span> / My Bookings</span>
          </p>
          <h1 className="h3 fw-bold mb-1">My Bookings</h1>
          <p className="text-white-50 mb-0">
            Welcome back, {user ? user.name : 'Customer'}. Track all your rental reservations here.
          </p>
        </Container>
      </div>

      <main className="flex-grow-1 py-5">
        <Container>
          {error && <Alert variant="danger">{error}</Alert>}

          <Card className="border-0 shadow-sm rounded-4">
            <Card.Header className="bg-white d-flex justify-content-between align-items-center flex-wrap gap-2 py-3 rounded-top-4">
              <h2 className="h6 mb-0 fw-bold">Reservation History ({bookings.length})</h2>
              <Link to="/car-details" className="btn btn-primary btn-sm">
                Book a Car
              </Link>
            </Card.Header>
            <Card.Body className="p-0">
              {loading ? (
                <div className="d-flex justify-content-center py-5">
                  <Spinner animation="border" variant="primary" />
                </div>
              ) : bookings.length === 0 ? (
                <div className="text-center py-5 px-3">
                  <p className="text-muted mb-3">You do not have any bookings yet.</p>
                  <Link to="/car-details" className="btn btn-warning fw-semibold">
                    Browse Available Cars
                  </Link>
                </div>
              ) : (
                <div className="table-responsive">
                  <Table hover className="mb-0 align-middle">
                    <thead className="table-light">
                      <tr>
                        <th>Confirmation ID</th>
                        <th>Vehicle</th>
                        <th>Pickup Location</th>
                        <th>Dates</th>
                        <th>Total</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {bookings.map(function (booking) {
                        const status = booking.status || 'Pending';
                        return (
                          <tr key={booking.id || booking.confirmationId}>
                            <td className="text-nowrap fw-semibold">
                              {booking.confirmationId || booking.id}
                            </td>
                            <td>{booking.carName || `Car #${booking.carId || '-'}`}</td>
                            <td>{booking.pickupLocation || '-'}</td>
                            <td className="text-nowrap">
                              {booking.pickupDate} → {booking.returnDate}
                            </td>
                            <td className="text-nowrap">
                              {Number(booking.estimatedTotal || 0).toLocaleString()}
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
                      })}
                    </tbody>
                  </Table>
                </div>
              )}
            </Card.Body>
          </Card>
        </Container>
      </main>

      <Footer />
    </div>
  );
}

export default MyBookings;
