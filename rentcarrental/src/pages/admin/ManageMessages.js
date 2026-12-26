import { useEffect, useState } from 'react';
import Alert from 'react-bootstrap/Alert';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Container from 'react-bootstrap/Container';
import Modal from 'react-bootstrap/Modal';
import Spinner from 'react-bootstrap/Spinner';
import Table from 'react-bootstrap/Table';
import { deleteMessage, getMessages } from '../../services/api';

export function ManageMessages() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [selectedMsg, setSelectedMsg] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  async function loadMessages() {
    try {
      setLoading(true);
      setError('');
      const data = await getMessages();
      const sorted = Array.isArray(data)
        ? data.slice().sort(function (a, b) {
            return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
          })
        : [];
      setMessages(sorted);
    } catch (err) {
      setError(err.message || 'Failed to load messages.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(function () {
    loadMessages();
  }, []);

  async function confirmDelete() {
    if (!deleteTarget) return;
    const id = deleteTarget.id || deleteTarget.referenceId;
    try {
      setError('');
      await deleteMessage(id);
      setNotice(`Deleted message from ${deleteTarget.name}.`);
      setDeleteTarget(null);
      if (selectedMsg && (selectedMsg.id || selectedMsg.referenceId) === id) {
        setSelectedMsg(null);
      }
      await loadMessages();
    } catch (err) {
      setError(err.message || 'Failed to delete message.');
      setDeleteTarget(null);
    }
  }

  return (
    <Container fluid className="px-0">
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
        <h2 className="h5 mb-0 fw-bold">Contact Messages ({messages.length})</h2>
        <Button variant="outline-primary" size="sm" onClick={loadMessages}>
          Refresh
        </Button>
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
                    <th>Name</th>
                    <th>Email</th>
                    <th>Subject</th>
                    <th>Location</th>
                    <th>Date</th>
                    <th className="text-end">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {messages.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="text-center text-muted py-4">
                        No contact messages yet.
                      </td>
                    </tr>
                  ) : (
                    messages.map(function (msg) {
                      const id = msg.id || msg.referenceId;
                      return (
                        <tr key={id}>
                          <td className="fw-semibold">{msg.name}</td>
                          <td>{msg.email}</td>
                          <td>{msg.subject || 'General inquiry'}</td>
                          <td>{msg.location || '-'}</td>
                          <td className="text-nowrap">
                            {msg.createdAt ? new Date(msg.createdAt).toLocaleDateString() : '-'}
                          </td>
                          <td className="text-end text-nowrap">
                            <Button
                              variant="outline-primary"
                              size="sm"
                              className="me-2"
                              onClick={function () { setSelectedMsg(msg); }}
                            >
                              View
                            </Button>
                            <Button
                              variant="outline-danger"
                              size="sm"
                              onClick={function () { setDeleteTarget(msg); }}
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

      {/* Message Detail Modal */}
      <Modal show={Boolean(selectedMsg)} onHide={function () { setSelectedMsg(null); }} centered>
        <Modal.Header closeButton>
          <Modal.Title>{selectedMsg ? (selectedMsg.subject || 'Contact Message') : ''}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedMsg && (
            <div className="d-flex flex-column gap-2">
              <div><strong>From:</strong> {selectedMsg.name}</div>
              <div><strong>Email:</strong> {selectedMsg.email}</div>
              <div><strong>Phone:</strong> {selectedMsg.phone || '-'}</div>
              <div><strong>Location:</strong> {selectedMsg.location || '-'}</div>
              <div><strong>Reference:</strong> {selectedMsg.referenceId || selectedMsg.id}</div>
              <hr className="my-2" />
              <div style={{ whiteSpace: 'pre-wrap' }}>{selectedMsg.message}</div>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={function () { setSelectedMsg(null); }}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal show={Boolean(deleteTarget)} onHide={function () { setDeleteTarget(null); }} centered>
        <Modal.Header closeButton>
          <Modal.Title>Delete Message</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Delete message from <strong>{deleteTarget ? deleteTarget.name : ''}</strong>?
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

export default ManageMessages;
