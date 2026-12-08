import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import './BookAppointmentPage.css';

/**
 * BookAppointmentPage - Allows patients to book appointments
 * Includes live payable fee calculation based on visit type
 */
const BookAppointmentPage = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [bookingLoading, setBookingLoading] = useState(false);

  const [formData, setFormData] = useState({
    doctorId: '',
    date: '',
    timeSlot: '',
    visitType: 'in-person'
  });

  const navigate = useNavigate();

  // Allowed time slots as per requirements
  const timeSlots = [
    '09:00',
    '09:30',
    '10:00',
    '10:30',
    '11:00',
    '11:30',
    '12:00',
    '12:30'
  ];

  // Fetch doctors on component mount
  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      const response = await api.get('/doctors');
      setDoctors(response.data.doctors || []);
    } catch (err) {
      setError('Failed to load doctors. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
    setSuccess('');
  };

  // Calculate payable fee during rendering (not stored in state)
  const getPayableFee = () => {
    if (!formData.doctorId) return 0;

    const selectedDoctor = doctors.find(doc => doc._id === formData.doctorId);
    if (!selectedDoctor) return 0;

    const baseFee = selectedDoctor.consultationFee;

    // Business rule: in-person = 100%, video = 80% (rounded)
    if (formData.visitType === 'video') {
      return Math.round(baseFee * 0.80);
    }

    return baseFee;
  };

  // Get selected doctor details
  const getSelectedDoctor = () => {
    return doctors.find(doc => doc._id === formData.doctorId);
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setBookingLoading(true);

    // Validation
    if (!formData.doctorId || !formData.date || !formData.timeSlot) {
      setError('Please fill all fields');
      setBookingLoading(false);
      return;
    }

    try {
      const response = await api.post('/appointments', {
        doctorId: formData.doctorId,
        date: formData.date,
        timeSlot: formData.timeSlot,
        visitType: formData.visitType
      });

      const appointmentNo = response.data.appointment?.appointmentNo;
      setSuccess(`Appointment booked successfully! Your appointment number is: ${appointmentNo}`);

      // Reset form
      setFormData({
        doctorId: '',
        date: '',
        timeSlot: '',
        visitType: 'in-person'
      });

      // Redirect to appointments after 2 seconds
      setTimeout(() => {
        navigate('/my-appointments');
      }, 2000);

    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Failed to book appointment. Please try again.';
      setError(errorMsg);
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container">
        <div className="loading">
          <div className="spinner"></div>
          Loading doctors...
        </div>
      </div>
    );
  }

  const selectedDoctor = getSelectedDoctor();
  const payableFee = getPayableFee();

  return (
    <div className="container">
      <h1>📅 Book Appointment</h1>

      <div className="card">
        {error && (
          <div className="alert alert-error">
            {error}
          </div>
        )}

        {success && (
          <div className="alert alert-success">
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Select Doctor *</label>
            <select
              name="doctorId"
              className="form-control"
              value={formData.doctorId}
              onChange={handleChange}
              required
            >
              <option value="">-- Choose a doctor --</option>
              {doctors.map(doctor => (
                <option key={doctor._id} value={doctor._id}>
                  {doctor.name} - {doctor.specialization} (₹{doctor.consultationFee})
                </option>
              ))}
            </select>
          </div>

          {selectedDoctor && (
            <div className="doctor-info">
              <p><strong>Specialization:</strong> {selectedDoctor.specialization}</p>
              <p><strong>Consultation Fee:</strong> ₹{selectedDoctor.consultationFee}</p>
            </div>
          )}

          <div className="form-group">
            <label>Appointment Date *</label>
            <input
              type="date"
              name="date"
              className="form-control"
              value={formData.date}
              onChange={handleChange}
              min={new Date().toISOString().split('T')[0]}
              required
            />
          </div>

          <div className="form-group">
            <label>Time Slot *</label>
            <select
              name="timeSlot"
              className="form-control"
              value={formData.timeSlot}
              onChange={handleChange}
              required
            >
              <option value="">-- Choose a time slot --</option>
              {timeSlots.map(slot => (
                <option key={slot} value={slot}>{slot}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Visit Type *</label>
            <select
              name="visitType"
              className="form-control"
              value={formData.visitType}
              onChange={handleChange}
              required
            >
              <option value="in-person">In-Person Visit</option>
              <option value="video">Video Consultation</option>
            </select>
          </div>

          {payableFee > 0 && (
            <div className="fee-display">
              <h3>Payable Fee: ₹{payableFee}</h3>
              {formData.visitType === 'video' && (
                <p className="fee-note">
                  (80% of consultation fee for video consultation)
                </p>
              )}
            </div>
          )}

          <button
            type="submit"
            className="btn btn-primary btn-block"
            disabled={bookingLoading}
          >
            {bookingLoading ? 'Booking...' : 'Book Appointment'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default BookAppointmentPage;
