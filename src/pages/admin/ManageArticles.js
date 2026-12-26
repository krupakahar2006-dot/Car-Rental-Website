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
import familyCar from '../../assets/Family-Car.webp';
import article1 from '../../assets/article1.webp';
import article2 from '../../assets/article2.webp';
import article3 from '../../assets/article3.webp';
import economyImg from '../../assets/Economy.webp';
import comfortImg from '../../assets/Comfort.webp';
import suvImg from '../../assets/SUV.webp';
import luxuryImg from '../../assets/Luxury.webp';
import servicesCarImg from '../../assets/Services_car.webp';
import mercedesSedanImg from '../../assets/mercedes_sedan.webp';
import familyRoadTripImg from '../../assets/family-road-trip.png';
import economyFuelSavingsImg from '../../assets/economy-car-rental-fuel-savings.png';
import longDistanceSedanImg from '../../assets/long-distance-sedan-comparison.png';
import suvVsSedanImg from '../../assets/suv-vs-sedan-rental-guide.png';
import luxuryWeddingsImg from '../../assets/luxury-car-weddings-events.png';
import airportVsDoorstepImg from '../../assets/airport-pickup-vs-doorstep-delivery.png';
import scenicWeekendRoutesImg from '../../assets/scenic-weekend-routes-flagship-sedan.webp';
import {
  createArticle,
  deleteArticle,
  getArticles,
  updateArticle,
  uploadImage,
} from '../../services/api';
import { resolveMediaUrl } from '../../utils/imageUrl';

const articleImages = {
  'Family-Car.webp': familyCar,
  'article1.webp': article1,
  'article2.webp': article2,
  'article3.webp': article3,
  'Economy.webp': economyImg,
  'Comfort.webp': comfortImg,
  'SUV.webp': suvImg,
  'Luxury.webp': luxuryImg,
  'Services_car.webp': servicesCarImg,
  'mercedes_sedan.webp': mercedesSedanImg,
  'family-road-trip.png': familyRoadTripImg,
  'economy-car-rental-fuel-savings.png': economyFuelSavingsImg,
  'long-distance-sedan-comparison.png': longDistanceSedanImg,
  'suv-vs-sedan-rental-guide.png': suvVsSedanImg,
  'luxury-car-weddings-events.png': luxuryWeddingsImg,
  'airport-pickup-vs-doorstep-delivery.png': airportVsDoorstepImg,
  'scenic-weekend-routes-flagship-sedan.webp': scenicWeekendRoutesImg,
};

const emptyForm = {
  title: '',
  subtitle: '',
  category: 'Guides',
  readTime: '4 Min',
  content: '',
  image: 'article1.webp',
  featured: false,
};

function contentToText(content) {
  if (Array.isArray(content)) return content.join('\n\n');
  return content ? String(content) : '';
}

export function ManageArticles() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingArticle, setEditingArticle] = useState(null);
  const [formData, setFormData] = useState(emptyForm);
  const [imageFile, setImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);

  async function loadArticles() {
    try {
      setLoading(true);
      setError('');
      const data = await getArticles();
      setArticles(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || 'Failed to load articles.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(function () {
    loadArticles();
  }, []);

  useEffect(function () {
    return function () {
      if (previewUrl && previewUrl.startsWith('blob:')) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  function openAddModal() {
    setEditingArticle(null);
    setFormData(emptyForm);
    setImageFile(null);
    setPreviewUrl('');
    setFormError('');
    setShowModal(true);
  }

  function openEditModal(article) {
    setEditingArticle(article);
    setFormData({
      title: article.title || '',
      subtitle: article.subtitle || article.excerpt || '',
      category: article.category || 'Guides',
      readTime: article.readTime || '4 Min',
      content: contentToText(article.content),
      image: article.image || 'article1.webp',
      featured: Boolean(article.featured),
    });
    setImageFile(null);
    setPreviewUrl('');
    setFormError('');
    setShowModal(true);
  }

  function handleFieldChange(field) {
    return function (e) {
      const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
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

    if (!formData.title.trim()) {
      setFormError('Article title is required.');
      return;
    }

    try {
      setSaving(true);
      let imagePath = formData.image ? formData.image.trim() : 'article1.webp';

      if (imageFile) {
        setUploading(true);
        const uploadRes = await uploadImage('articles', imageFile);
        imagePath = uploadRes.imageUrl;
        setUploading(false);
      }

      const paragraphs = formData.content
        .split(/\n+/)
        .map(function (line) { return line.trim(); })
        .filter(Boolean);

      const payload = {
        title: formData.title.trim(),
        subtitle: formData.subtitle.trim(),
        excerpt: formData.subtitle.trim(),
        category: formData.category,
        readTime: formData.readTime.trim() || '4 Min',
        content: paragraphs.length > 0 ? paragraphs : [formData.subtitle.trim()],
        image: imagePath,
        featured: formData.featured,
      };

      if (editingArticle) {
        await updateArticle(editingArticle.id, payload);
        setNotice(`Updated "${payload.title}".`);
      } else {
        await createArticle(payload);
        setNotice(`Published "${payload.title}".`);
      }

      setShowModal(false);
      setImageFile(null);
      setPreviewUrl('');
      await loadArticles();
    } catch (err) {
      setUploading(false);
      setFormError(err.message || 'Failed to save article.');
    } finally {
      setSaving(false);
    }
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    try {
      setError('');
      await deleteArticle(deleteTarget.id);
      setNotice(`Deleted "${deleteTarget.title}".`);
      setDeleteTarget(null);
      await loadArticles();
    } catch (err) {
      setError(err.message || 'Failed to delete article.');
      setDeleteTarget(null);
    }
  }

  function handleThumbError(e) {
    e.currentTarget.onerror = null;
    e.currentTarget.src = article1;
  }

  const modalPreviewSrc = previewUrl || resolveMediaUrl(formData.image, articleImages, article1);

  return (
    <Container fluid className="px-0">
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
        <h2 className="h5 mb-0 fw-bold">Manage Articles ({articles.length})</h2>
        <Button variant="primary" onClick={openAddModal}>
          + Add Article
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
                    <th>Banner</th>
                    <th>Title</th>
                    <th>Category</th>
                    <th>Read Time</th>
                    <th>Featured</th>
                    <th className="text-end">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {articles.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="text-center text-muted py-4">
                        No articles found.
                      </td>
                    </tr>
                  ) : (
                    articles.map(function (article) {
                      return (
                        <tr key={article.id}>
                          <td>
                            <img
                              src={resolveMediaUrl(article.image, articleImages, article1)}
                              alt={article.title}
                              className="admin-car-thumb"
                              onError={handleThumbError}
                            />
                          </td>
                          <td className="fw-semibold">{article.title}</td>
                          <td>
                            <Badge bg="info" text="dark">{article.category || 'Guides'}</Badge>
                          </td>
                          <td className="text-nowrap">{article.readTime || '4 Min'}</td>
                          <td>
                            {article.featured ? (
                              <Badge bg="warning" text="dark">Featured</Badge>
                            ) : (
                              <span className="text-muted small">No</span>
                            )}
                          </td>
                          <td className="text-end text-nowrap">
                            <Button
                              variant="outline-primary"
                              size="sm"
                              className="me-2"
                              onClick={function () { openEditModal(article); }}
                            >
                              Edit
                            </Button>
                            <Button
                              variant="outline-danger"
                              size="sm"
                              onClick={function () { setDeleteTarget(article); }}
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

      <Modal show={showModal} onHide={function () { setShowModal(false); }} centered size="lg">
        <Form onSubmit={handleSave}>
          <Modal.Header closeButton>
            <Modal.Title>{editingArticle ? 'Edit Article' : 'Add New Article'}</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {formError && <Alert variant="danger">{formError}</Alert>}
            <Row className="g-3">
              <Col xs={12}>
                <Form.Group controlId="admin-article-title">
                  <Form.Label>Title</Form.Label>
                  <Form.Control
                    name="title"
                    type="text"
                    value={formData.title}
                    onChange={handleFieldChange('title')}
                    placeholder="e.g. Best Family Cars for Summer Trips"
                    required
                  />
                </Form.Group>
              </Col>
              <Col xs={12}>
                <Form.Group controlId="admin-article-subtitle">
                  <Form.Label>Subtitle / Excerpt</Form.Label>
                  <Form.Control
                    name="subtitle"
                    as="textarea"
                    rows={2}
                    value={formData.subtitle}
                    onChange={handleFieldChange('subtitle')}
                    placeholder="Short summary shown on blog cards"
                  />
                </Form.Group>
              </Col>
              <Col xs={12} sm={4}>
                <Form.Group controlId="admin-article-category">
                  <Form.Label>Category</Form.Label>
                  <Form.Select
                    name="category"
                    value={formData.category}
                    onChange={handleFieldChange('category')}
                  >
                    <option value="Tips">Tips</option>
                    <option value="Guides">Guides</option>
                    <option value="Travel">Travel</option>
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col xs={12} sm={4}>
                <Form.Group controlId="admin-article-readtime">
                  <Form.Label>Read Time</Form.Label>
                  <Form.Control
                    name="readTime"
                    type="text"
                    value={formData.readTime}
                    onChange={handleFieldChange('readTime')}
                    placeholder="e.g. 5 Min"
                  />
                </Form.Group>
              </Col>
              <Col xs={12} sm={4} className="d-flex align-items-end pb-1">
                <Form.Check
                  type="checkbox"
                  id="admin-article-featured"
                  label="Feature on Blog page"
                  checked={formData.featured}
                  onChange={handleFieldChange('featured')}
                />
              </Col>
              <Col xs={12} sm={6}>
                <Form.Group controlId="admin-article-file">
                  <Form.Label>Upload Banner Image</Form.Label>
                  <Form.Control
                    name="imageFile"
                    type="file"
                    accept="image/webp,image/png,image/jpeg"
                    onChange={handleFileChange}
                  />
                </Form.Group>
              </Col>
              <Col xs={12} sm={6}>
                <Form.Group controlId="admin-article-image">
                  <Form.Label>Or Existing Image Path</Form.Label>
                  <Form.Control
                    name="image"
                    type="text"
                    value={formData.image}
                    onChange={handleFieldChange('image')}
                    placeholder="article1.webp or /uploads/articles/..."
                  />
                </Form.Group>
              </Col>
              <Col xs={12}>
                <div className="mb-1 small text-muted">Banner Preview</div>
                <img
                  src={modalPreviewSrc}
                  alt="Article banner preview"
                  className="admin-upload-preview"
                  onError={handleThumbError}
                />
              </Col>
              <Col xs={12}>
                <Form.Group controlId="admin-article-content">
                  <Form.Label>Full Content (separate paragraphs with blank line)</Form.Label>
                  <Form.Control
                    name="content"
                    as="textarea"
                    rows={5}
                    value={formData.content}
                    onChange={handleFieldChange('content')}
                    placeholder="Write full article paragraphs here..."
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
              {uploading ? 'Uploading banner...' : (saving ? 'Saving...' : (editingArticle ? 'Save Changes' : 'Publish Article'))}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>

      <Modal show={Boolean(deleteTarget)} onHide={function () { setDeleteTarget(null); }} centered>
        <Modal.Header closeButton>
          <Modal.Title>Delete Article</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to delete <strong>{deleteTarget ? deleteTarget.title : ''}</strong>?
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={function () { setDeleteTarget(null); }}>
            Cancel
          </Button>
          <Button variant="danger" onClick={confirmDelete}>
            Delete Article
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}

export default ManageArticles;
