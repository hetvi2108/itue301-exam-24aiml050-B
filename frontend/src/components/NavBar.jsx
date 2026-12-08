import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './NavBar.css';

/**
 * NavBar component - Main navigation header
 */
const NavBar = () => {
  const { user, role, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <span className="brand-icon">⚕️</span>
          <div className="brand-text">
            <span className="brand-name">MediSlot</span>
            <span className="brand-tagline">HEALTHCARE CLINIC</span>
          </div>
        </Link>

        {user && (
          <div className="navbar-menu">
            <span className="navbar-user">
              Welcome, <strong>{user.name}</strong>
            </span>

            <Link to="/book" className="navbar-link">
              📅 Book Appointment
            </Link>

            <Link to="/my-appointments" className="navbar-link">
              📋 My Appointments
            </Link>

            {role === 'doctor' && (
              <Link to="/doctor" className="navbar-link">
                👨‍⚕️ Doctor Panel
              </Link>
            )}

            <button onClick={handleLogout} className="btn-logout">
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default NavBar;
