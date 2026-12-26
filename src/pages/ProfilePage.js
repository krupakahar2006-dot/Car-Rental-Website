import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Alert from 'react-bootstrap/Alert';
import Badge from 'react-bootstrap/Badge';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Col from 'react-bootstrap/Col';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import Spinner from 'react-bootstrap/Spinner';
import Navbar from '../Component/Navbar';
import Footer from '../Component/Footer';
import { useAuth } from '../context/AuthContext';
import { changePassword, getProfile, updateProfile, uploadAvatar } from '../services/api';
import { resolveMediaUrl } from '../utils/imageUrl';
import '../styles/Profile.css';

function getInitials(name) {
  if (!name) return 'U';
  return String(name)
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map(function (part) { return part.charAt(0).toUpperCase(); })
    .join('');
}

export function ProfilePage() {
  const { user, updateUserState } = useAuth();
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState({
    name: '',
    email: '',
    phone: '',
    avatar: '',
    role: 'user',
    emailVerified: true,
    authProvider: 'local',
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
          role: data.user.role || 'user',
          emailVerified: data.user.emailVerified !== false,
          authProvider: data.user.authProvider || 'local',
          createdAt: data.user.createdAt || '',
        });
      } catch (err) {
        if (isMounted && user) {
          setProfile({
            name: user.name || '',
            email: user.email || '',
            phone: user.phone || '',
            avatar: user.avatar || '',
            role: user.role || 'user',
            emailVerified: user.emailVerified !== false,
            authProvider: user.authProvider || 'local',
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
      setProfileStatus({ type: 'error', message: 'Full name and email are required.' });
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
      setProfileStatus({ type: 'success', message: 'Profile updated successfully.' });
    } catch (err) {
      setProfileStatus({ type: 'error', message: err.message || 'Could not update profile.' });
    } finally {
      setSavingProfile(false);
    }
  }

  async function handleChangePassword(e) {
    e.preventDefault();
    setPasswordStatus({ type: '', message: '' });

    if (profile.authProvider !== 'google' && !passwords.currentPassword) {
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

  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      <div className="bg-dark pb-4">
        <Navbar />
        <Container className="pt-4 text-white">
          <p className="mb-1 small">
            <Link to="/home" className="text-warning text-decoration-none">Home</Link>
            <span> / My Profile</span>
          </p>
          <h1 className="h3 fw-bold mb-1">My Profile</h1>
          <p className="text-white-50 mb-0">
            Manage your account details, profile photo, and security settings.
          </p>
        </Container>
      </div>

      <main className="flex-grow-1 py-5">
        <Container>
          {loading ? (
            <div className="d-flex justify-content-center py-5">
              <Spinner animation="border" variant="primary" />
            </div>
          ) : (
            <Row className="g-4">
              {/* Profile Details Card */}
              <Col xs={12} lg={7}>
                <Card className="profile-card h-100">
                  <Card.Header className="bg-white py-3 rounded-top-4">
                    <h2 className="h6 mb-0 fw-bold">Personal Information</h2>
                  </Card.Header>
                  <Card.Body className="p-4">
                    <div className="profile-avatar-section mb-4 pb-3 border-bottom">
                      <div className="profile-avatar-circle">
                        {displayAvatar ? (
                          <img
                            src={displayAvatar}
                            alt={profile.name || 'Profile avatar'}
                            className="profile-avatar-img"
                            onError={function (e) { e.currentTarget.style.display = 'none'; }}
                          />
                        ) : (
                          getInitials(profile.name)
                        )}
                      </div>
                      <div className="profile-avatar-meta">
                        <h2>{profile.name || 'Customer'}</h2>
                        <p>
                          {profile.email}{' '}
                          {profile.emailVerified && (
                            <Badge bg="success" className="ms-1">Verified</Badge>
                          )}
                          {profile.authProvider === 'google' && (
                            <Badge bg="info" text="dark" className="ms-1">Google</Badge>
                          )}
                        </p>
                        <div className="d-flex align-items-center gap-2 flex-wrap">
                          <label htmlFor="customer-avatar-upload" className="profile-upload-label">
                            Change Photo
                          </label>
                          <input
                            id="customer-avatar-upload"
                            name="avatarFile"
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
                          <Form.Group controlId="profile-full-name">
                            <Form.Label>Full Name</Form.Label>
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
                          <Form.Group controlId="profile-phone">
                            <Form.Label>Phone Number</Form.Label>
                            <Form.Control
                              name="phone"
                              type="tel"
                              value={profile.phone}
                              onChange={function (e) {
                                const val = e.target.value;
                                setProfile(function (prev) { return { ...prev, phone: val }; });
                              }}
                              placeholder="09xx xxx xxxx"
                            />
                          </Form.Group>
                        </Col>
                        <Col xs={12}>
                          <Form.Group controlId="profile-email">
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
                        {profile.createdAt && (
                          <Col xs={12}>
                            <p className="small text-muted mb-0">
                              Member since {new Date(profile.createdAt).toLocaleDateString()}
                            </p>
                          </Col>
                        )}
                      </Row>

                      <div className="d-flex justify-content-end gap-2 mt-4">
                        <Link to="/my-bookings" className="btn btn-outline-secondary">
                          View My Bookings
                        </Link>
                        <Button variant="primary" type="submit" disabled={savingProfile}>
                          {savingProfile ? 'Saving...' : 'Save Changes'}
                        </Button>
                      </div>
                    </Form>
                  </Card.Body>
                </Card>
              </Col>

              {/* Change Password Card */}
              <Col xs={12} lg={5}>
                <Card className="profile-card h-100">
                  <Card.Header className="bg-white py-3 rounded-top-4">
                    <h2 className="h6 mb-0 fw-bold">Change Password</h2>
                  </Card.Header>
                  <Card.Body className="p-4">
                    {profile.authProvider === 'google' && (
                      <Alert variant="info" className="small">
                        You signed in with Google. You can optionally set a password below to also sign in with email.
                      </Alert>
                    )}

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
                      {profile.authProvider !== 'google' && (
                        <Form.Group className="mb-3" controlId="profile-current-password">
                          <Form.Label>Current Password</Form.Label>
                          <Form.Control
                            name="currentPassword"
                            type="password"
                            value={passwords.currentPassword}
                            onChange={function (e) {
                              const val = e.target.value;
                              setPasswords(function (prev) { return { ...prev, currentPassword: val }; });
                            }}
                            placeholder="Enter current password"
                            required
                          />
                        </Form.Group>
                      )}
                      <Form.Group className="mb-3" controlId="profile-new-password">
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
                      <Form.Group className="mb-4" controlId="profile-confirm-password">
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

                      <Button
                        variant="warning"
                        type="submit"
                        className="w-100 fw-semibold"
                        disabled={savingPassword}
                      >
                        {savingPassword ? 'Updating Password...' : 'Update Password'}
                      </Button>
                    </Form>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          )}
        </Container>
      </main>

      <Footer />
    </div>
  );
}

export default ProfilePage;
