import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import './LoginPage.css';

/**
 * LoginPage - Handles user authentication (login and registration)
 */
const LoginPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    phone: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login, user } = useAuth();
  const navigate = useNavigate();

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError(''); // Clear error on input change
  };

  // Handle login
  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await api.post('/auth/login', {
        email: formData.email,
        password: formData.password
      });

      const { token, user } = response.data;

      // Store auth data using AuthContext
      login(token, user, user.role);

      // Redirect based on role
      if (user.role === 'doctor') {
        navigate('/doctor');
      } else {
        navigate('/book');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Handle registration
  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Basic validation
    if (!formData.name || !formData.email || !formData.password || !formData.phone) {
      setError('All fields are required');
      setLoading(false);
      return;
    }

    // Phone validation (10 digits)
    if (!/^\d{10}$/.test(formData.phone)) {
      setError('Phone number must be exactly 10 digits');
      setLoading(false);
      return;
    }

    try {
      const response = await api.post('/auth/register', {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        phone: formData.phone
      });

      const { token, user } = response.data;

      // Store auth data using AuthContext
      login(token, user, user.role);

      // Redirect to booking page
      navigate('/book');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      {/* Hero Section */}
      {!user && (
        <div className="hero-section">
          <div className="hero-content">
            <div className="hero-badge">
              <span>⚕️</span>
              Trusted Care. Better Health. Brighter You.
            </div>

            <h1 className="hero-title">
              Your Health, <br />
              <span className="highlight">Our Priority</span>
            </h1>

            <p className="hero-description">
              Book appointments with expert doctors online. Easy, fast, and secure healthcare appointment booking at your fingertips.
            </p>

            <div className="hero-features">
              <div className="feature-item">
                <div className="feature-icon">👨‍⚕️</div>
                <div className="feature-text">
                  <strong>Expert Doctors</strong>
                  <span>Qualified specialists</span>
                </div>
              </div>
              <div className="feature-item">
                <div className="feature-icon">⚡</div>
                <div className="feature-text">
                  <strong>Easy Booking</strong>
                  <span>Book in minutes</span>
                </div>
              </div>
            </div>

            <div className="hero-stats">
              <div className="stat-item">
                <span className="stat-number">10,000+</span>
                <span className="stat-label">Patients Trust Us</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">15+</span>
                <span className="stat-label">Years of Experience</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">Same-Day</span>
                <span className="stat-label">Appointments</span>
              </div>
            </div>
          </div>

          <div className="hero-image">
            <div className="doctor-image-container">
              <img
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600&h=800&fit=crop"
                alt="Professional Doctor"
                className="doctor-image"
              />
              <div className="floating-card floating-card-1">
                <div className="card-icon">📅</div>
                <div className="card-content">
                  <h4>Same-Day</h4>
                  <p>Appointments Available</p>
                </div>
              </div>
              <div className="floating-card floating-card-2">
                <div className="card-icon">💚</div>
                <div className="card-content">
                  <h4>Personalized Care</h4>
                  <p>Every patient matters</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Login/Register Card */}
      <div className="login-card-container" style={{ maxWidth: '450px', margin: '2rem auto 4rem' }}>
        <div className="login-tabs">
          <button
            className={`tab ${isLogin ? 'active' : ''}`}
            onClick={() => {
              setIsLogin(true);
              setError('');
            }}
          >
            Login
          </button>
          <button
            className={`tab ${!isLogin ? 'active' : ''}`}
            onClick={() => {
              setIsLogin(false);
              setError('');
            }}
          >
            Register
          </button>
        </div>

        {error && (
          <div className="alert alert-error" style={{ margin: '1.5rem 1.5rem 0' }}>
            {error}
          </div>
        )}

        {isLogin ? (
          <form onSubmit={handleLogin}>
            <div className="form-header">
              <h2>Welcome Back</h2>
              <p>Login to book your appointment</p>
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                className="form-control"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                name="password"
                className="form-control"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-block"
              disabled={loading}
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleRegister}>
            <div className="form-header">
              <h2>Create Account</h2>
              <p>Register as a new patient</p>
            </div>

            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                className="form-control"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                className="form-control"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                className="form-control"
                placeholder="10-digit mobile number"
                value={formData.phone}
                onChange={handleChange}
                pattern="\d{10}"
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                name="password"
                className="form-control"
                placeholder="Create a password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-block"
              disabled={loading}
            >
              {loading ? 'Registering...' : 'Register as Patient'}
            </button>
          </form>
        )}

        <div className="info-text">
          {isLogin
            ? 'New patient? Switch to Register tab above.'
            : 'Already have an account? Switch to Login tab above.'}
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
