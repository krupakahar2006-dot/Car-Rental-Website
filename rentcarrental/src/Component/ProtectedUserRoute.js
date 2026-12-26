import { Navigate } from 'react-router-dom';
import Spinner from 'react-bootstrap/Spinner';
import { useAuth } from '../context/AuthContext';

export function ProtectedUserRoute(props) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ minHeight: '100vh' }}
      >
        <Spinner animation="border" variant="primary" role="status">
          <span className="visually-hidden">Checking session...</span>
        </Spinner>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return props.children;
}

export default ProtectedUserRoute;
