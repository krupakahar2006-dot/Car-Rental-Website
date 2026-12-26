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
import car1 from '../../assets/car1.webp';
import car2 from '../../assets/car2.webp';
import car3 from '../../assets/car3.webp';
import car4 from '../../assets/car4.webp';
import car5 from '../../assets/car5.webp';
import car6 from '../../assets/car6.webp';
import mercedesSedan from '../../assets/mercedes_sedan.webp';
import { createCar, deleteCar, getCars, updateCar, uploadImage } from '../../services/api';
import { resolveMediaUrl } from '../../utils/imageUrl';

const carImageMap = {
  'car1.webp': car1,
  'car2.webp': car2,
  'car3.webp': car3,
  'car4.webp': car4,
  'car5.webp': car5,
  'car6.webp': car6,
  'mercedes_sedan.webp': mercedesSedan,
};

const emptyForm = {
  name: '',
  brand: '',
  model: '2024',
  category: 'Economy',
  price: '',
  deposit: '',
  status: 'Available',
  image: 'car1.webp',
  description: '',
};

export function ManageCars() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingCar, setEditingCar] = useState(null);
  const [formData, setFormData] = useState(emptyForm);
  const [imageFile, setImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [uploading, setUploading] = useState(false);
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  async function loadCars() {
    try {
      setLoading(true);
      setError('');
      const data = await getCars('all', { includeAll: true });
      setCars(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || 'Failed to load cars.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(function () {
    loadCars();
  }, []);

  useEffect(function () {
    return function () {
      if (previewUrl && previewUrl.startsWith('blob:')) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  function openAddModal() {
    setEditingCar(null);
    setFormData(emptyForm);
    setImageFile(null);
    setPreviewUrl('');
    setFormError('');
    setShowModal(true);
  }

  function openEditModal(car) {
    setEditingCar(car);
    setFormData({
      name: car.name || '',
      brand: car.brand || '',
      model: car.model || '2024',
      category: car.category || 'Economy',
      price: car.price || '',
      deposit: car.deposit || '',
      status: car.status || 'Available',
      image: car.image || 'car1.webp',
      description: car.description || '',
    });
    setImageFile(null);
    setPreviewUrl('');
    setFormError('');
    setShowModal(true);
  }

  function handleFieldChange(field) {
    return function (e) {
      const value = e.target.value;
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

    if (!formData.name.trim() || !formData.category.trim() || !String(formData.price).trim()) {
      setFormError('Car name, category, and daily price are required.');
      return;
    }

    try {
      setSaving(true);
      let imagePath = formData.image ? formData.image.trim() : 'car1.webp';

      if (imageFile) {
        setUploading(true);
        const uploadRes = await uploadImage('cars', imageFile);
        imagePath = uploadRes.imageUrl;
        setUploading(false);
      }

      const payload = {
        ...formData,
        name: formData.name.trim(),
        image: imagePath,
      };

      if (editingCar) {
        await updateCar(editingCar.id, payload);
        setNotice(`Updated "${payload.name}" successfully.`);
      } else {
        await createCar(payload);
        setNotice(`Added "${payload.name}" successfully.`);
      }

      setShowModal(false);
      setImageFile(null);
      setPreviewUrl('');
      await loadCars();
    } catch (err) {
      setUploading(false);
      setFormError(err.message || 'Failed to save car.');
    } finally {
      setSaving(false);
    }
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    try {
      setError('');
      await deleteCar(deleteTarget.id);
      setNotice(`Deleted "${deleteTarget.name}".`);
      setDeleteTarget(null);
      await loadCars();
    } catch (err) {
      setError(err.message || 'Failed to delete car.');
      setDeleteTarget(null);
    }
  }

  function handleThumbError(e) {
    e.currentTarget.onerror = null;
    e.currentTarget.src = car1;
  }

  const modalPreviewSrc = previewUrl || resolveMediaUrl(formData.image, carImageMap, car1);

  return (
    <Container fluid className="px-0">
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
        <h2 className="h5 mb-0 fw-bold">Manage Fleet ({cars.length})</h2>
        <Button variant="primary" onClick={openAddModal}>
          + Add Car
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
                    <th>Image</th>
                    <th>Name</th>
                    <th>Category</th>
                    <th>Price / Day</th>
                    <th>Deposit</th>
                    <th>Status</th>
                    <th className="text-end">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {cars.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="text-center text-muted py-4">
                        No cars found.
                      </td>
                    </tr>
                  ) : (
                    cars.map(function (car) {
                      const status = car.status || 'Available';
                      return (
                        <tr key={car.id}>
                          <td>
                            <img
                              src={resolveMediaUrl(car.image, carImageMap, car1)}
                              alt={car.shortName || car.name}
                              className="admin-car-thumb"
                              onError={handleThumbError}
                            />
                          </td>
                          <td className="fw-semibold">{car.name}</td>
                          <td>
                            <Badge bg="secondary">{car.category}</Badge>
                          </td>
                          <td className="text-nowrap">{car.price}</td>
                          <td className="text-nowrap">{car.deposit}</td>
                          <td>
                            <Badge
                              bg={status === 'Available' ? 'success' : 'warning'}
                              text={status === 'Available' ? 'light' : 'dark'}
                            >
                              {status}
                            </Badge>
                          </td>
                          <td className="text-end text-nowrap">
                            <Button
                              variant="outline-primary"
                              size="sm"
                              className="me-2"
                              onClick={function () { openEditModal(car); }}
                            >
                              Edit
                            </Button>
                            <Button
                              variant="outline-danger"
                              size="sm"
                              onClick={function () { setDeleteTarget(car); }}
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

      {/* Add / Edit Car Modal */}
      <Modal show={showModal} onHide={function () { setShowModal(false); }} centered size="lg">
        <Form onSubmit={handleSave}>
          <Modal.Header closeButton>
            <Modal.Title>{editingCar ? 'Edit Car' : 'Add New Car'}</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {formError && <Alert variant="danger">{formError}</Alert>}
            <Row className="g-3">
              <Col xs={12}>
                <Form.Group controlId="admin-car-name">
                  <Form.Label>Car Name</Form.Label>
                  <Form.Control
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleFieldChange('name')}
                    placeholder="e.g. Toyota Corolla 2024"
                    required
                  />
                </Form.Group>
              </Col>
              <Col xs={12} sm={6}>
                <Form.Group controlId="admin-car-brand">
                  <Form.Label>Brand</Form.Label>
                  <Form.Control
                    name="brand"
                    type="text"
                    value={formData.brand}
                    onChange={handleFieldChange('brand')}
                    placeholder="e.g. Toyota"
                  />
                </Form.Group>
              </Col>
              <Col xs={12} sm={6}>
                <Form.Group controlId="admin-car-model">
                  <Form.Label>Model Year</Form.Label>
                  <Form.Control
                    name="model"
                    type="text"
                    value={formData.model}
                    onChange={handleFieldChange('model')}
                    placeholder="e.g. 2024"
                  />
                </Form.Group>
              </Col>
              <Col xs={12} sm={6}>
                <Form.Group controlId="admin-car-category">
                  <Form.Label>Category</Form.Label>
                  <Form.Select
                    name="category"
                    value={formData.category}
                    onChange={handleFieldChange('category')}
                  >
                    <option value="Economy">Economy</option>
                    <option value="Popular">Popular</option>
                    <option value="Luxury">Luxury</option>
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col xs={12} sm={6}>
                <Form.Group controlId="admin-car-status">
                  <Form.Label>Status</Form.Label>
                  <Form.Select
                    name="status"
                    value={formData.status}
                    onChange={handleFieldChange('status')}
                  >
                    <option value="Available">Available</option>
                    <option value="Booked">Booked</option>
                    <option value="Maintenance">Maintenance</option>
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col xs={12} sm={6}>
                <Form.Group controlId="admin-car-price">
                  <Form.Label>Daily Price</Form.Label>
                  <Form.Control
                    name="price"
                    type="text"
                    value={formData.price}
                    onChange={handleFieldChange('price')}
                    placeholder="e.g. 8,500,000"
                    required
                  />
                </Form.Group>
              </Col>
              <Col xs={12} sm={6}>
                <Form.Group controlId="admin-car-deposit">
                  <Form.Label>Bail / Deposit</Form.Label>
                  <Form.Control
                    name="deposit"
                    type="text"
                    value={formData.deposit}
                    onChange={handleFieldChange('deposit')}
                    placeholder="e.g. 80 Million Tomans"
                  />
                </Form.Group>
              </Col>
              <Col xs={12} sm={6}>
                <Form.Group controlId="admin-car-image-file">
                  <Form.Label>Upload Photo (.webp, .jpg, .png)</Form.Label>
                  <Form.Control
                    name="imageFile"
                    type="file"
                    accept="image/webp,image/png,image/jpeg"
                    onChange={handleFileChange}
                  />
                </Form.Group>
              </Col>
              <Col xs={12} sm={6}>
                <Form.Group controlId="admin-car-image">
                  <Form.Label>Or Existing Image Path</Form.Label>
                  <Form.Control
                    name="image"
                    type="text"
                    value={formData.image}
                    onChange={handleFieldChange('image')}
                    placeholder="car1.webp or /uploads/cars/..."
                  />
                </Form.Group>
              </Col>
              <Col xs={12}>
                <div className="mb-1 small text-muted">Image Preview</div>
                <img
                  src={modalPreviewSrc}
                  alt="Car preview"
                  className="admin-upload-preview"
                  onError={handleThumbError}
                />
              </Col>
              <Col xs={12}>
                <Form.Group controlId="admin-car-description">
                  <Form.Label>Description</Form.Label>
                  <Form.Control
                    name="description"
                    as="textarea"
                    rows={3}
                    value={formData.description}
                    onChange={handleFieldChange('description')}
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
              {uploading ? 'Uploading photo...' : (saving ? 'Saving...' : (editingCar ? 'Save Changes' : 'Add Car'))}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal show={Boolean(deleteTarget)} onHide={function () { setDeleteTarget(null); }} centered>
        <Modal.Header closeButton>
          <Modal.Title>Confirm Delete</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to delete <strong>{deleteTarget ? deleteTarget.name : ''}</strong>?
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={function () { setDeleteTarget(null); }}>
            Cancel
          </Button>
          <Button variant="danger" onClick={confirmDelete}>
            Delete Car
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}

export default ManageCars;
