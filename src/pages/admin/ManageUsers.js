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
import { getUsers, updateAdminProfile, updateUserByAdmin } from '../../services/api';
import { useAuth } from '../../context/AuthContext';

export function ManageUsers() {
  const { user: currentAdmin, refreshSession } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  // Edit customer modal state
  const [editingUser, setEditingUser] = useState(null);
  const [userForm, setUserForm] = useState({
    name: '',
    email: '',
    phone: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [userFormError, setUserFormError] = useState('');
  const [savingUser, setSavingUser] = useState(false);

  // Admin account modal state
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [adminForm, setAdminForm] = useState({
    name: '',
    email: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [adminFormError, setAdminFormError] = useState('');
  const [savingAdmin, setSavingAdmin] = useState(false);

  async function loadUsers() {
    try {
      setLoading(true);
      setError('');
      const data = await getUsers();
      const customers = Array.isArray(data)
        ? data.filter(function (u) { return u.role !== 'admin'; })
        : [];
      setUsers(customers);
    } catch (err) {
      setError(err.message || 'Failed to load users.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(function () {
    loadUsers();
  }, []);

  function openEditUserModal(u) {
    setEditingUser(u);
    setUserForm({
      name: u.name || '',
      email: u.email || '',
      phone: u.phone || '',
      newPassword: '',
      confirmPassword: '',
    });
    setUserFormError('');
  }

  async function handleSaveUser(e) {
    e.preventDefault();
    if (!editingUser) return;
    setUserFormError('');

    if (!userForm.name.trim() || !userForm.email.trim()) {
      setUserFormError('Username/name and email are required.');
      return;
    }

    if (userForm.newPassword) {
      if (userForm.newPassword.length < 6) {
        setUserFormError('New password must be at least 6 characters.');
        return;
      }
      if (userForm.newPassword !== userForm.confirmPassword) {
        setUserFormError('Passwords do not match.');
        return;
      }
    }

    try {
      setSavingUser(true);
      const payload = {
        name: userForm.name.trim(),
        email: userForm.email.trim(),
        phone: userForm.phone.trim(),
      };
      if (userForm.newPassword) {
        payload.newPassword = userForm.newPassword;
      }
      await updateUserByAdmin(editingUser.id, payload);
      setNotice(`Updated account for "${payload.name}".`);
      setEditingUser(null);
      await loadUsers();
    } catch (err) {
      setUserFormError(err.message || 'Failed to update user.');
    } finally {
      setSavingUser(false);
    }
  }

  function openAdminModal() {
    setAdminForm({
      name: currentAdmin && currentAdmin.name ? currentAdmin.name : '',
      email: currentAdmin && currentAdmin.email ? currentAdmin.email : '',
      newPassword: '',
      confirmPassword: '',
    });
    setAdminFormError('');
    setShowAdminModal(true);
  }

  async function handleSaveAdmin(e) {
    e.preventDefault();
    setAdminFormError('');

    if (!adminForm.name.trim() || !adminForm.email.trim()) {
      setAdminFormError('Admin username and email are required.');
      return;
    }

    if (adminForm.newPassword) {
      if (adminForm.newPassword.length < 6) {
        setAdminFormError('New password must be at least 6 characters.');
        return;
      }
      if (adminForm.newPassword !== adminForm.confirmPassword) {
        setAdminFormError('Passwords do not match.');
        return;
      }
    }

    try {
      setSavingAdmin(true);
      const payload = {
        name: adminForm.name.trim(),
        email: adminForm.email.trim(),
      };
      if (adminForm.newPassword) {
        payload.newPassword = adminForm.newPassword;
      }
      await updateAdminProfile(payload);
      if (refreshSession) {
        await refreshSession(false);
      }
      setNotice('Admin username/password updated successfully.');
      setShowAdminModal(false);
    } catch (err) {
      setAdminFormError(err.message || 'Failed to update admin account.');
    } finally {
      setSavingAdmin(false);
    }
  }

  return (
    <Container fluid className="px-0">
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
        <h2 className="h5 mb-0 fw-bold">Registered Users ({users.length})</h2>
        <div className="d-flex align-items-center gap-2 flex-wrap">
          <Button variant="primary" size="sm" onClick={openAdminModal}>
            Admin Account Settings
          </Button>
          <Button variant="outline-primary" size="sm" onClick={loadUsers}>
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
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Role</th>
                    <th>Joined</th>
                    <th className="text-end">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="text-center text-muted py-4">
                        No registered users yet.
                      </td>
                    </tr>
                  ) : (
                    users.map(function (u) {
                      return (
                        <tr key={u.id || u.email}>
                          <td className="fw-semibold">{u.name || '-'}</td>
                          <td>{u.email}</td>
                          <td>{u.phone || '-'}</td>
                          <td>
                            <Badge bg="secondary">{u.role || 'user'}</Badge>
                          </td>
                          <td className="text-nowrap">
                            {u.createdAt ? new Date(u.createdAt).toLocaleDateString() : '-'}
                          </td>
                          <td className="text-end text-nowrap">
                            <Button
                              variant="outline-primary"
                              size="sm"
                              onClick={function () { openEditUserModal(u); }}
                            >
                              Reset Name / Password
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

      {/* Edit Customer Username / Password Modal */}
      <Modal show={Boolean(editingUser)} onHide={function () { setEditingUser(null); }} centered>
        <Form onSubmit={handleSaveUser}>
          <Modal.Header closeButton>
            <Modal.Title>Edit User &amp; Reset Password</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {userFormError && <Alert variant="danger">{userFormError}</Alert>}
            <Form.Group className="mb-3" controlId="admin-edit-user-name">
              <Form.Label>Username / Full Name</Form.Label>
              <Form.Control
                name="name"
                type="text"
                value={userForm.name}
                onChange={function (e) {
                  const val = e.target.value;
                  setUserForm(function (prev) { return { ...prev, name: val }; });
                }}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="admin-edit-user-email">
              <Form.Label>Email Address</Form.Label>
              <Form.Control
                name="email"
                type="email"
                value={userForm.email}
                onChange={function (e) {
                  const val = e.target.value;
                  setUserForm(function (prev) { return { ...prev, email: val }; });
                }}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="admin-edit-user-phone">
              <Form.Label>Phone Number</Form.Label>
              <Form.Control
                name="phone"
                type="tel"
                value={userForm.phone}
                onChange={function (e) {
                  const val = e.target.value;
                  setUserForm(function (prev) { return { ...prev, phone: val }; });
                }}
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="admin-edit-user-password">
              <Form.Label>New Password (leave blank to keep current)</Form.Label>
              <Form.Control
                name="newPassword"
                type="password"
                placeholder="Minimum 6 characters"
                value={userForm.newPassword}
                onChange={function (e) {
                  const val = e.target.value;
                  setUserForm(function (prev) { return { ...prev, newPassword: val }; });
                }}
              />
            </Form.Group>
            <Form.Group controlId="admin-edit-user-confirm-password">
              <Form.Label>Confirm New Password</Form.Label>
              <Form.Control
                name="confirmPassword"
                type="password"
                placeholder="Re-enter new password"
                value={userForm.confirmPassword}
                onChange={function (e) {
                  const val = e.target.value;
                  setUserForm(function (prev) { return { ...prev, confirmPassword: val }; });
                }}
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={function () { setEditingUser(null); }}>
              Cancel
            </Button>
            <Button variant="primary" type="submit" disabled={savingUser}>
              {savingUser ? 'Saving...' : 'Save Changes'}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>

      {/* Admin Self Username / Password Modal */}
      <Modal show={showAdminModal} onHide={function () { setShowAdminModal(false); }} centered>
        <Form onSubmit={handleSaveAdmin}>
          <Modal.Header closeButton>
            <Modal.Title>Admin Account Settings</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {adminFormError && <Alert variant="danger">{adminFormError}</Alert>}
            <Form.Group className="mb-3" controlId="admin-self-name">
              <Form.Label>Admin Username</Form.Label>
              <Form.Control
                name="adminName"
                type="text"
                value={adminForm.name}
                onChange={function (e) {
                  const val = e.target.value;
                  setAdminForm(function (prev) { return { ...prev, name: val }; });
                }}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="admin-self-email">
              <Form.Label>Admin Email</Form.Label>
              <Form.Control
                name="adminEmail"
                type="email"
                value={adminForm.email}
                onChange={function (e) {
                  const val = e.target.value;
                  setAdminForm(function (prev) { return { ...prev, email: val }; });
                }}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="admin-self-password">
              <Form.Label>New Password (leave blank to keep current)</Form.Label>
              <Form.Control
                name="adminNewPassword"
                type="password"
                placeholder="Minimum 6 characters"
                value={adminForm.newPassword}
                onChange={function (e) {
                  const val = e.target.value;
                  setAdminForm(function (prev) { return { ...prev, newPassword: val }; });
                }}
              />
            </Form.Group>
            <Form.Group controlId="admin-self-confirm-password">
              <Form.Label>Confirm New Password</Form.Label>
              <Form.Control
                name="adminConfirmPassword"
                type="password"
                placeholder="Re-enter new password"
                value={adminForm.confirmPassword}
                onChange={function (e) {
                  const val = e.target.value;
                  setAdminForm(function (prev) { return { ...prev, confirmPassword: val }; });
                }}
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={function () { setShowAdminModal(false); }}>
              Cancel
            </Button>
            <Button variant="primary" type="submit" disabled={savingAdmin}>
              {savingAdmin ? 'Saving...' : 'Update Admin Account'}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </Container>
  );
}

export default ManageUsers;
