import { useEffect, useState } from 'react';
import Alert from 'react-bootstrap/Alert';
import Badge from 'react-bootstrap/Badge';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal';
import Spinner from 'react-bootstrap/Spinner';
import Table from 'react-bootstrap/Table';
import { deleteBooking, getBookings, updateBookingStatus } from '../../services/api';

const STATUS_OPTIONS = ['Pending', 'Confirmed', 'Completed', 'Cancelled'];

function getStatusBadge(status) {
  if (status === 'Confirmed') return 'success';
  if (status === 'Completed') return 'primary';
  if (status === 'Cancelled') return 'danger';
  return 'warning';
}

export function ManageBookings() {
  const [bookings, setBookings] = useState([]);
  const [filterStatus, setFilterStatus] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);

  async function loadBookings() {
    try {
      setLoading(true);
      setError('');
      const data = await getBookings();
      const sorted = Array.isArray(data)
        ? data.slice().sort(function (a, b) {
            return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
          })
        : [];
      setBookings(sorted);
    } catch (err) {
      setError(err.message || 'Failed to load bookings.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(function () {
    loadBookings();
  }, []);

  async function handleStatusChange(bookingId, newStatus) {
    try {
      setError('');
      await updateBookingStatus(bookingId, newStatus);
      setNotice(`Booking ${bookingId} updated to ${newStatus}.`);
      setBookings(function (prev) {
        return prev.map(function (b) {
          return (b.id === bookingId || b.confirmationId === bookingId)
            ? { ...b, status: newStatus }
            : b;
        });
      });
    } catch (err) {
      setError(err.message || 'Failed to update booking status.');
    }
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    const id = deleteTarget.id || deleteTarget.confirmationId;
    try {
      setError('');
      await deleteBooking(id);
      setNotice(`Deleted booking ${id}.`);
      setDeleteTarget(null);
      await loadBookings();
    } catch (err) {
      setError(err.message || 'Failed to delete booking.');
      setDeleteTarget(null);
    }
  }

  const filteredBookings = filterStatus === 'All'
    ? bookings
    : bookings.filter(function (b) { return (b.status || 'Pending') === filterStatus; });

  return (
    <Container fluid className="px-0">
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
        <h2 className="h5 mb-0 fw-bold">Manage Bookings ({filteredBookings.length})</h2>
        <div className="d-flex align-items-center gap-2">
          <Form.Select
            size="sm"
            aria-label="Filter bookings by status"
            value={filterStatus}
            onChange={function (e) { setFilterStatus(e.target.value); }}
            style={{ width: '150px' }}
          >
            <option value="All">All Statuses</option>
            {STATUS_OPTIONS.map(function (opt) {
              return (
                <option key={opt} value={opt}>{opt}</option>
              );
            })}
          </Form.Select>
          <Button variant="outline-primary" size="sm" onClick={loadBookings}>
            Refresh
          </Button>
        </div>
      </div>

      {notice && (
        <Alert variant="success" dismissible onClose={function () { setNotice(''); }}>
          {notice}
        </Alert>
      )}
      {error && (
        <Alert variant="danger" dismissible onClose={function () { setError(''); }}>
          {error}
        </Alert>
      )}

      <Card className="admin-panel-card">
        <Card.Body className="p-0">
          {loading ? (
            <div className="d-flex justify-content-center py-5">
              <Spinner animation="border" variant="primary" />
            </div>
          ) : (
            <div className="admin-table-wrap">
              <Table hover responsive className="mb-0 align-middle">
                <thead className="table-light">
                  <tr>
                    <th>ID</th>
                    <th>Customer</th>
                    <th>Car</th>
                    <th>Dates</th>
                    <th>Location</th>
                    <th>Status</th>
                    <th>Update</th>
                    <th className="text-end">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredBookings.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="text-center text-muted py-4">
                        No bookings found.
                      </td>
                    </tr>
                  ) : (
                    filteredBookings.map(function (booking) {
                      const bookingId = booking.id || booking.confirmationId;
                      const status = booking.status || 'Pending';
                      const customer = booking.customer || {};
                      return (
                        <tr key={bookingId}>
                          <td className="text-nowrap">{bookingId}</td>
                          <td>
                            <div className="fw-semibold">{customer.name || 'Guest'}</div>
                            {customer.phone && <div className="small text-muted">{customer.phone}</div>}
                            {customer.email && <div className="small text-muted">{customer.email}</div>}
                          </td>
                          <td>{booking.carName || `Car #${booking.carId || '-'}`}</td>
                          <td className="text-nowrap">
                            {booking.pickupDate} → {booking.returnDate}
                          </td>
                          <td>{booking.pickupLocation || '-'}</td>
                          <td>
                            <Badge
                              bg={getStatusBadge(status)}
                              text={status === 'Pending' ? 'dark' : 'light'}
                            >
                              {status}
                            </Badge>
                          </td>
                          <td style={{ minWidth: '140px' }}>
                            <Form.Select
                              size="sm"
                              aria-label={`Update status for booking ${bookingId}`}
                              value={status}
                              onChange={function (e) {
                                handleStatusChange(bookingId, e.target.value);
                              }}
                            >
                              {STATUS_OPTIONS.map(function (opt) {
                                return (
                                  <option key={opt} value={opt}>
                                    {opt}
                                  </option>
                                );
                              })}
                            </Form.Select>
                          </td>
                          <td className="text-end text-nowrap">
                            <Button
                              variant="outline-danger"
                              size="sm"
                              onClick={function () { setDeleteTarget(booking); }}
                            >
                              Delete
                            </Button>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </Table>
            </div>
          )}
        </Card.Body>
      </Card>

      <Modal show={Boolean(deleteTarget)} onHide={function () { setDeleteTarget(null); }} centered>
        <Modal.Header closeButton>
          <Modal.Title>Delete Booking</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to delete booking{' '}
          <strong>{deleteTarget ? (deleteTarget.id || deleteTarget.confirmationId) : ''}</strong>?
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={function () { setDeleteTarget(null); }}>
            Cancel
          </Button>
          <Button variant="danger" onClick={confirmDelete}>
            Delete
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}

export default ManageBookings;
