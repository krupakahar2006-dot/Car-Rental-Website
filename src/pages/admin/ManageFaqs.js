import { useEffect, useState } from 'react';
import Alert from 'react-bootstrap/Alert';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal';
import Spinner from 'react-bootstrap/Spinner';
import Table from 'react-bootstrap/Table';
import { createFaq, deleteFaq, getFaqs, updateFaq } from '../../services/api';

const emptyForm = {
  question: '',
  answer: '',
};

export function ManageFaqs() {
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingFaq, setEditingFaq] = useState(null);
  const [formData, setFormData] = useState(emptyForm);
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  async function loadFaqs() {
    try {
      setLoading(true);
      setError('');
      const data = await getFaqs();
      setFaqs(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || 'Failed to load FAQs.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(function () {
    loadFaqs();
  }, []);

  function openAddModal() {
    setEditingFaq(null);
    setFormData(emptyForm);
    setFormError('');
    setShowModal(true);
  }

  function openEditModal(faq) {
    setEditingFaq(faq);
    setFormData({
      question: faq.question || '',
      answer: faq.answer || '',
    });
    setFormError('');
    setShowModal(true);
  }

  async function handleSave(e) {
    e.preventDefault();
    setFormError('');
    if (!formData.question.trim() || !formData.answer.trim()) {
      setFormError('Both question and answer are required.');
      return;
    }

    try {
      setSaving(true);
      const payload = {
        question: formData.question.trim(),
        answer: formData.answer.trim(),
      };
      if (editingFaq) {
        await updateFaq(editingFaq.id, payload);
        setNotice('Updated FAQ item.');
      } else {
        await createFaq(payload);
        setNotice('Added new FAQ item.');
      }
      setShowModal(false);
      await loadFaqs();
    } catch (err) {
      setFormError(err.message || 'Failed to save FAQ.');
    } finally {
      setSaving(false);
    }
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    try {
      setError('');
      await deleteFaq(deleteTarget.id);
      setNotice('Deleted FAQ item.');
      setDeleteTarget(null);
      await loadFaqs();
    } catch (err) {
      setError(err.message || 'Failed to delete FAQ.');
      setDeleteTarget(null);
    }
  }

  return (
    <Container fluid className="px-0">
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
        <h2 className="h5 mb-0 fw-bold">Manage FAQs ({faqs.length})</h2>
        <Button variant="primary" onClick={openAddModal}>
          + Add FAQ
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
                    <th>#</th>
                    <th>Question</th>
                    <th>Answer</th>
                    <th className="text-end">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {faqs.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="text-center text-muted py-4">
                        No FAQ items found.
                      </td>
                    </tr>
                  ) : (
                    faqs.map(function (faq, idx) {
                      return (
                        <tr key={faq.id || idx}>
                          <td>{idx + 1}</td>
                          <td className="fw-semibold" style={{ maxWidth: '280px' }}>{faq.question}</td>
                          <td className="small" style={{ maxWidth: '420px' }}>{faq.answer}</td>
                          <td className="text-end text-nowrap">
                            <Button
                              variant="outline-primary"
                              size="sm"
                              className="me-2"
                              onClick={function () { openEditModal(faq); }}
                            >
                              Edit
                            </Button>
                            <Button
                              variant="outline-danger"
                              size="sm"
                              onClick={function () { setDeleteTarget(faq); }}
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

      <Modal show={showModal} onHide={function () { setShowModal(false); }} centered>
        <Form onSubmit={handleSave}>
          <Modal.Header closeButton>
            <Modal.Title>{editingFaq ? 'Edit FAQ' : 'Add FAQ'}</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {formError && <Alert variant="danger">{formError}</Alert>}
            <Form.Group className="mb-3" controlId="admin-faq-question">
              <Form.Label>Question</Form.Label>
              <Form.Control
                name="question"
                type="text"
                value={formData.question}
                onChange={function (e) {
                  setFormData(function (prev) { return { ...prev, question: e.target.value }; });
                }}
                required
              />
            </Form.Group>
            <Form.Group controlId="admin-faq-answer">
              <Form.Label>Answer</Form.Label>
              <Form.Control
                name="answer"
                as="textarea"
                rows={4}
                value={formData.answer}
                onChange={function (e) {
                  setFormData(function (prev) { return { ...prev, answer: e.target.value }; });
                }}
                required
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={function () { setShowModal(false); }}>
              Cancel
            </Button>
            <Button variant="primary" type="submit" disabled={saving}>
              {saving ? 'Saving...' : (editingFaq ? 'Save Changes' : 'Add FAQ')}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>

      <Modal show={Boolean(deleteTarget)} onHide={function () { setDeleteTarget(null); }} centered>
        <Modal.Header closeButton>
          <Modal.Title>Delete FAQ</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Delete this FAQ: <strong>{deleteTarget ? deleteTarget.question : ''}</strong>?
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

export default ManageFaqs;
