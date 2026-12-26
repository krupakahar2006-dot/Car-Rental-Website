import { useEffect, useState } from 'react';
import Alert from 'react-bootstrap/Alert';
import Badge from 'react-bootstrap/Badge';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Col from 'react-bootstrap/Col';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import Spinner from 'react-bootstrap/Spinner';
import { useAuth } from '../../context/AuthContext';
import { changePassword, getProfile, updateProfile, uploadAvatar } from '../../services/api';
import { resolveMediaUrl } from '../../utils/imageUrl';
import '../../styles/Profile.css';

function getInitials(name) {
  if (!name) return 'A';
  return String(name)
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map(function (part) { return part.charAt(0).toUpperCase(); })
    .join('');
}

export function AdminProfile() {
  const { user, updateUserState } = useAuth();
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState({
    name: '',
    email: '',
    phone: '',
    avatar: '',
    role: 'admin',
    createdAt: '',
  });
  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState('');
  const [profileStatus, setProfileStatus] = useState({ type: '', message: '' });
  const [savingProfile, setSavingProfile] = useState(false);

  const [passwords, setPasswords] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [passwordStatus, setPasswordStatus] = useState({ type: '', message: '' });
  const [savingPassword, setSavingPassword] = useState(false);

  useEffect(function () {
    let isMounted = true;
    async function loadProfile() {
      try {
        setLoading(true);
        const data = await getProfile();
        if (!isMounted || !data || !data.user) return;
        setProfile({
          name: data.user.name || '',
          email: data.user.email || '',
          phone: data.user.phone || '',
          avatar: data.user.avatar || '',
          role: data.user.role || 'admin',
          createdAt: data.user.createdAt || '',
        });
      } catch {
        if (isMounted && user) {
          setProfile({
            name: user.name || '',
            email: user.email || '',
            phone: user.phone || '',
            avatar: user.avatar || '',
            role: user.role || 'admin',
            createdAt: user.createdAt || '',
          });
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    loadProfile();

    return function () {
      isMounted = false;
    };
  }, [user]);

  useEffect(function () {
    return function () {
      if (avatarPreview && avatarPreview.startsWith('blob:')) {
        URL.revokeObjectURL(avatarPreview);
      }
    };
  }, [avatarPreview]);

  function handleAvatarSelect(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    if (avatarPreview && avatarPreview.startsWith('blob:')) {
      URL.revokeObjectURL(avatarPreview);
    }
    setAvatarFile(file);
    setAvatarPreview(URL.createObjectURL(file));
    setProfileStatus({ type: '', message: '' });
  }

  async function handleSaveProfile(e) {
    e.preventDefault();
    setProfileStatus({ type: '', message: '' });

    if (!profile.name.trim() || !profile.email.trim()) {
      setProfileStatus({ type: 'error', message: 'Username and email are required.' });
      return;
    }

    try {
      setSavingProfile(true);
      let nextAvatar = profile.avatar || '';
      if (avatarFile) {
        const uploadRes = await uploadAvatar(avatarFile);
        nextAvatar = uploadRes.imageUrl;
      }

      const result = await updateProfile({
        name: profile.name.trim(),
        email: profile.email.trim(),
        phone: profile.phone.trim(),
        avatar: nextAvatar,
      });

      if (result && result.user) {
        setProfile(function (prev) {
          return {
            ...prev,
            name: result.user.name || '',
            email: result.user.email || '',
            phone: result.user.phone || '',
            avatar: result.user.avatar || '',
          };
        });
        updateUserState(result.user);
      }
      setAvatarFile(null);
      setAvatarPreview('');
      setProfileStatus({ type: 'success', message: 'Admin profile updated successfully.' });
    } catch (err) {
      setProfileStatus({ type: 'error', message: err.message || 'Could not update profile.' });
    } finally {
      setSavingProfile(false);
    }
  }

  async function handleChangePassword(e) {
    e.preventDefault();
    setPasswordStatus({ type: '', message: '' });

    if (!passwords.currentPassword) {
      setPasswordStatus({ type: 'error', message: 'Please enter your current password.' });
      return;
    }
    if (!passwords.newPassword || passwords.newPassword.length < 6) {
      setPasswordStatus({ type: 'error', message: 'New password must be at least 6 characters.' });
      return;
    }
    if (passwords.newPassword !== passwords.confirmPassword) {
      setPasswordStatus({ type: 'error', message: 'New passwords do not match.' });
      return;
    }

    try {
      setSavingPassword(true);
      const result = await changePassword({
        currentPassword: passwords.currentPassword,
        newPassword: passwords.newPassword,
      });
      setPasswords({ currentPassword: '', newPassword: '', confirmPassword: '' });
      setPasswordStatus({
        type: 'success',
        message: result.message || 'Password updated successfully.',
      });
    } catch (err) {
      setPasswordStatus({ type: 'error', message: err.message || 'Failed to change password.' });
    } finally {
      setSavingPassword(false);
    }
  }

  const displayAvatar = avatarPreview || resolveMediaUrl(profile.avatar, null, '');

  if (loading) {
    return (
      <div className="d-flex justify-content-center py-5">
        <Spinner animation="border" variant="primary" />
      </div>
    );
  }

  return (
    <Container fluid className="px-0">
      <div className="mb-3">
        <h2 className="h5 mb-0 fw-bold">My Profile</h2>
      </div>

      <Row className="g-4">
        <Col xs={12} lg={7}>
          <Card className="admin-panel-card h-100">
            <Card.Header className="bg-white py-3">
              <h3 className="h6 mb-0 fw-bold">Admin Account Details</h3>
            </Card.Header>
            <Card.Body className="p-4">
              <div className="profile-avatar-section mb-4 pb-3 border-bottom">
                <div className="profile-avatar-circle">
                  {displayAvatar ? (
                    <img
                      src={displayAvatar}
                      alt={profile.name || 'Admin avatar'}
                      className="profile-avatar-img"
                      onError={function (e) { e.currentTarget.style.display = 'none'; }}
                    />
                  ) : (
                    getInitials(profile.name)
                  )}
                </div>
                <div className="profile-avatar-meta">
                  <h2>{profile.name || 'Admin'}</h2>
                  <p>
                    {profile.email}{' '}
                    <Badge bg="dark" className="ms-1">Admin</Badge>
                  </p>
                  <div className="d-flex align-items-center gap-2 flex-wrap">
                    <label htmlFor="admin-avatar-upload" className="profile-upload-label">
                      Change Photo
                    </label>
                    <input
                      id="admin-avatar-upload"
                      name="adminAvatarFile"
                      type="file"
                      accept="image/webp,image/png,image/jpeg"
                      className="profile-file-input"
                      onChange={handleAvatarSelect}
                    />
                    {profile.avatar && !avatarFile && (
                      <Button
                        variant="outline-secondary"
                        size="sm"
                        onClick={function () {
                          setProfile(function (prev) { return { ...prev, avatar: '' }; });
                        }}
                      >
                        Remove Photo
                      </Button>
                    )}
                  </div>
                </div>
              </div>

              {profileStatus.message && (
                <Alert
                  variant={profileStatus.type === 'success' ? 'success' : 'danger'}
                  dismissible
                  onClose={function () { setProfileStatus({ type: '', message: '' }); }}
                >
                  {profileStatus.message}
                </Alert>
              )}

              <Form onSubmit={handleSaveProfile}>
                <Row className="g-3">
                  <Col xs={12} sm={6}>
                    <Form.Group controlId="admin-profile-name">
                      <Form.Label>Username / Full Name</Form.Label>
                      <Form.Control
                        name="name"
                        type="text"
                        value={profile.name}
                        onChange={function (e) {
                          const val = e.target.value;
                          setProfile(function (prev) { return { ...prev, name: val }; });
                        }}
                        required
                      />
                    </Form.Group>
                  </Col>
                  <Col xs={12} sm={6}>
                    <Form.Group controlId="admin-profile-phone">
                      <Form.Label>Phone Number</Form.Label>
                      <Form.Control
                        name="phone"
                        type="tel"
                        value={profile.phone}
                        onChange={function (e) {
                          const val = e.target.value;
                          setProfile(function (prev) { return { ...prev, phone: val }; });
                        }}
                      />
                    </Form.Group>
                  </Col>
                  <Col xs={12}>
                    <Form.Group controlId="admin-profile-email">
                      <Form.Label>Email Address</Form.Label>
                      <Form.Control
                        name="email"
                        type="email"
                        value={profile.email}
                        onChange={function (e) {
                          const val = e.target.value;
                          setProfile(function (prev) { return { ...prev, email: val }; });
                        }}
                        required
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <div className="d-flex justify-content-end mt-4">
                  <Button variant="primary" type="submit" disabled={savingProfile}>
                    {savingProfile ? 'Saving...' : 'Save Changes'}
                  </Button>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>

        <Col xs={12} lg={5}>
          <Card className="admin-panel-card h-100">
            <Card.Header className="bg-white py-3">
              <h3 className="h6 mb-0 fw-bold">Change Password</h3>
            </Card.Header>
            <Card.Body className="p-4">
              {passwordStatus.message && (
                <Alert
                  variant={passwordStatus.type === 'success' ? 'success' : 'danger'}
                  dismissible
                  onClose={function () { setPasswordStatus({ type: '', message: '' }); }}
                >
                  {passwordStatus.message}
                </Alert>
              )}

              <Form onSubmit={handleChangePassword}>
                <Form.Group className="mb-3" controlId="admin-current-password">
                  <Form.Label>Current Password</Form.Label>
                  <Form.Control
                    name="currentPassword"
                    type="password"
                    value={passwords.currentPassword}
                    onChange={function (e) {
                      const val = e.target.value;
                      setPasswords(function (prev) { return { ...prev, currentPassword: val }; });
                    }}
                    required
                  />
                </Form.Group>
                <Form.Group className="mb-3" controlId="admin-new-password">
                  <Form.Label>New Password</Form.Label>
                  <Form.Control
                    name="newPassword"
                    type="password"
                    value={passwords.newPassword}
                    onChange={function (e) {
                      const val = e.target.value;
                      setPasswords(function (prev) { return { ...prev, newPassword: val }; });
                    }}
                    placeholder="Minimum 6 characters"
                    required
                  />
                </Form.Group>
                <Form.Group className="mb-4" controlId="admin-confirm-password">
                  <Form.Label>Confirm New Password</Form.Label>
                  <Form.Control
                    name="confirmPassword"
                    type="password"
                    value={passwords.confirmPassword}
                    onChange={function (e) {
                      const val = e.target.value;
                      setPasswords(function (prev) { return { ...prev, confirmPassword: val }; });
                    }}
                    placeholder="Re-enter new password"
                    required
                  />
                </Form.Group>

                <Button variant="warning" type="submit" className="w-100 fw-semibold" disabled={savingPassword}>
                  {savingPassword ? 'Updating Password...' : 'Update Password'}
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default AdminProfile;
