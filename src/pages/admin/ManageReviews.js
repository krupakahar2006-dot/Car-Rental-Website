import { useEffect, useState } from 'react';
import Alert from 'react-bootstrap/Alert';
import Badge from 'react-bootstrap/Badge';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Col from 'react-bootstrap/Col';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal';
import Row from 'react-bootstrap/Row';
import Spinner from 'react-bootstrap/Spinner';
import Table from 'react-bootstrap/Table';
import img from '../../assets/img.webp';
import img1 from '../../assets/img1.webp';
import img2 from '../../assets/img2.webp';
import img3 from '../../assets/img3.webp';
import {
  createReview,
  deleteReview,
  getReviews,
  updateReview,
  uploadImage,
} from '../../services/api';
import { resolveMediaUrl } from '../../utils/imageUrl';

const avatarMap = {
  'img.webp': img,
  'img1.webp': img1,
  'img2.webp': img2,
  'img3.webp': img3,
};

const emptyForm = {
  name: '',
  role: 'Verified Customer',
  date: '',
  rating: 5,
  comment: '',
  avatar: 'img1.webp',
};

export function ManageReviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingReview, setEditingReview] = useState(null);
  const [formData, setFormData] = useState(emptyForm);
  const [imageFile, setImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);

  async function loadReviews() {
    try {
      setLoading(true);
      setError('');
      const data = await getReviews();
      setReviews(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || 'Failed to load reviews.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(function () {
    loadReviews();
  }, []);

  useEffect(function () {
    return function () {
      if (previewUrl && previewUrl.startsWith('blob:')) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  function openAddModal() {
    setEditingReview(null);
    setFormData(emptyForm);
    setImageFile(null);
    setPreviewUrl('');
    setFormError('');
    setShowModal(true);
  }

  function openEditModal(review) {
    setEditingReview(review);
    setFormData({
      name: review.name || '',
      role: review.role || '',
      date: review.date || '',
      rating: review.rating || 5,
      comment: review.comment || review.text || '',
      avatar: review.avatar || 'img1.webp',
    });
    setImageFile(null);
    setPreviewUrl('');
    setFormError('');
    setShowModal(true);
  }

  function handleFieldChange(field) {
    return function (e) {
      const value = field === 'rating' ? Number(e.target.value) : e.target.value;
      setFormData(function (prev) {
        return { ...prev, [field]: value };
      });
    };
  }

  function handleFileChange(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    if (previewUrl && previewUrl.startsWith('blob:')) {
      URL.revokeObjectURL(previewUrl);
    }
    setImageFile(file);
    setPreviewUrl(URL.createObjectURL(file));
    setFormError('');
  }

  async function handleSave(e) {
    e.preventDefault();
    setFormError('');

    if (!formData.name.trim() || !formData.comment.trim()) {
      setFormError('Reviewer name and comment are required.');
      return;
    }

    try {
      setSaving(true);
      let avatarPath = formData.avatar ? formData.avatar.trim() : 'img1.webp';

      if (imageFile) {
        setUploading(true);
        const uploadRes = await uploadImage('reviews', imageFile);
        avatarPath = uploadRes.imageUrl;
        setUploading(false);
      }

      const payload = {
        name: formData.name.trim(),
        role: formData.role.trim(),
        date: formData.date.trim() || new Date().toLocaleDateString('en-US', { month: 'long', day: '2-digit', year: 'numeric' }),
        rating: Math.min(5, Math.max(1, Number(formData.rating) || 5)),
        comment: formData.comment.trim(),
        text: formData.comment.trim(),
        avatar: avatarPath,
        tabAvatar: avatarPath,
      };

      if (editingReview) {
        await updateReview(editingReview.id, payload);
        setNotice(`Updated review by ${payload.name}.`);
      } else {
        await createReview(payload);
        setNotice(`Added review by ${payload.name}.`);
      }

      setShowModal(false);
      setImageFile(null);
      setPreviewUrl('');
      await loadReviews();
    } catch (err) {
      setUploading(false);
      setFormError(err.message || 'Failed to save review.');
    } finally {
      setSaving(false);
    }
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    try {
      setError('');
      await deleteReview(deleteTarget.id);
      setNotice(`Deleted review by ${deleteTarget.name}.`);
      setDeleteTarget(null);
      await loadReviews();
    } catch (err) {
      setError(err.message || 'Failed to delete review.');
      setDeleteTarget(null);
    }
  }

  function handleAvatarError(e) {
    e.currentTarget.onerror = null;
    e.currentTarget.src = img;
  }

  const modalPreviewSrc = previewUrl || resolveMediaUrl(formData.avatar, avatarMap, img);

  return (
    <Container fluid className="px-0">
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
        <h2 className="h5 mb-0 fw-bold">Manage Reviews ({reviews.length})</h2>
        <Button variant="primary" onClick={openAddModal}>
          + Add Review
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
                    <th>Avatar</th>
                    <th>Reviewer</th>
                    <th>Rating</th>
                    <th>Comment</th>
                    <th className="text-end">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {reviews.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="text-center text-muted py-4">
                        No reviews found.
                      </td>
                    </tr>
                  ) : (
                    reviews.map(function (review) {
                      return (
                        <tr key={review.id}>
                          <td>
                            <img
                              src={resolveMediaUrl(review.avatar, avatarMap, img)}
                              alt={review.name}
                              className="admin-avatar-thumb"
                              onError={handleAvatarError}
                            />
                          </td>
                          <td>
                            <div className="fw-semibold">{review.name}</div>
                            {review.role && <div className="small text-muted">{review.role}</div>}
                          </td>
                          <td>
                            <Badge bg="warning" text="dark">{review.rating} ★</Badge>
                          </td>
                          <td style={{ maxWidth: '340px' }} className="small">
                            {review.comment || review.text}
                          </td>
                          <td className="text-end text-nowrap">
                            <Button
                              variant="outline-primary"
                              size="sm"
                              className="me-2"
                              onClick={function () { openEditModal(review); }}
                            >
                              Edit
                            </Button>
                            <Button
                              variant="outline-danger"
                              size="sm"
                              onClick={function () { setDeleteTarget(review); }}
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
            <Modal.Title>{editingReview ? 'Edit Review' : 'Add Review'}</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {formError && <Alert variant="danger">{formError}</Alert>}
            <Row className="g-3">
              <Col xs={12} sm={6}>
                <Form.Group controlId="admin-review-name">
                  <Form.Label>Reviewer Name</Form.Label>
                  <Form.Control
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleFieldChange('name')}
                    required
                  />
                </Form.Group>
              </Col>
              <Col xs={12} sm={6}>
                <Form.Group controlId="admin-review-role">
                  <Form.Label>Role / Label</Form.Label>
                  <Form.Control
                    name="role"
                    type="text"
                    value={formData.role}
                    onChange={handleFieldChange('role')}
                    placeholder="Verified Customer"
                  />
                </Form.Group>
              </Col>
              <Col xs={12} sm={6}>
                <Form.Group controlId="admin-review-rating">
                  <Form.Label>Rating (1 - 5)</Form.Label>
                  <Form.Select
                    name="rating"
                    value={formData.rating}
                    onChange={handleFieldChange('rating')}
                  >
                    <option value={5}>5 Stars</option>
                    <option value={4}>4 Stars</option>
                    <option value={3}>3 Stars</option>
                    <option value={2}>2 Stars</option>
                    <option value={1}>1 Star</option>
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col xs={12} sm={6}>
                <Form.Group controlId="admin-review-date">
                  <Form.Label>Date Label</Form.Label>
                  <Form.Control
                    name="date"
                    type="text"
                    value={formData.date}
                    onChange={handleFieldChange('date')}
                    placeholder="March 20, 2025"
                  />
                </Form.Group>
              </Col>
              <Col xs={12}>
                <Form.Group controlId="admin-review-file">
                  <Form.Label>Upload Reviewer Photo</Form.Label>
                  <Form.Control
                    name="avatarFile"
                    type="file"
                    accept="image/webp,image/png,image/jpeg"
                    onChange={handleFileChange}
                  />
                </Form.Group>
              </Col>
              <Col xs={12} className="d-flex align-items-center gap-3">
                <img
                  src={modalPreviewSrc}
                  alt="Reviewer preview"
                  className="admin-upload-preview-avatar"
                  onError={handleAvatarError}
                />
                <Form.Group controlId="admin-review-avatar" className="flex-grow-1">
                  <Form.Label className="small">Or Existing Avatar Path</Form.Label>
                  <Form.Control
                    name="avatar"
                    type="text"
                    size="sm"
                    value={formData.avatar}
                    onChange={handleFieldChange('avatar')}
                    placeholder="img1.webp"
                  />
                </Form.Group>
              </Col>
              <Col xs={12}>
                <Form.Group controlId="admin-review-comment">
                  <Form.Label>Comment</Form.Label>
                  <Form.Control
                    name="comment"
                    as="textarea"
                    rows={4}
                    value={formData.comment}
                    onChange={handleFieldChange('comment')}
                    required
                  />
                </Form.Group>
              </Col>
            </Row>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={function () { setShowModal(false); }}>
              Cancel
            </Button>
            <Button variant="primary" type="submit" disabled={saving || uploading}>
              {uploading ? 'Uploading photo...' : (saving ? 'Saving...' : (editingReview ? 'Save Changes' : 'Add Review'))}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>

      <Modal show={Boolean(deleteTarget)} onHide={function () { setDeleteTarget(null); }} centered>
        <Modal.Header closeButton>
          <Modal.Title>Delete Review</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Delete review by <strong>{deleteTarget ? deleteTarget.name : ''}</strong>?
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

export default ManageReviews;
