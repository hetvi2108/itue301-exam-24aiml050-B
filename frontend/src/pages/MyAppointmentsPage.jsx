import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import AppointmentCard from '../components/AppointmentCard';
import './MyAppointmentsPage.css';

/**
 * MyAppointmentsPage - Displays patient's appointments with filters
 */
const MyAppointmentsPage = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Filter states
  const [statusFilter, setStatusFilter] = useState('All');
  const [visitTypeFilter, setVisitTypeFilter] = useState('All');

  const { logout } = useAuth();

  // Fetch appointments on mount
  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await api.get('/appointments/my');
      setAppointments(response.data.appointments || []);
    } catch (err) {
      if (err.response?.status === 401) {
        // Token expired - logout and redirect
        logout();
      } else {
        setError('Unable to load your appointments. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  // Handle cancellation
  const handleCancel = async (appointmentNo) => {
    if (!window.confirm('Are you sure you want to cancel this appointment?')) {
      return;
    }

    try {
      // Find the appointment by appointmentNo
      const appointment = appointments.find(apt => apt.appointmentNo === appointmentNo);
      if (!appointment) return;

      const response = await api.patch(`/appointments/${appointment._id}/cancel`);

      // Update the specific appointment in state
      setAppointments(prevAppointments =>
        prevAppointments.map(apt =>
          apt._id === appointment._id
            ? { ...apt, status: response.data.appointment.status }
            : apt
        )
      );

      alert('Appointment cancelled successfully');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to cancel appointment');
    }
  };

  // Combined filter logic
  const getFilteredAppointments = () => {
    return appointments.filter(appointment => {
      const matchesStatus = statusFilter === 'All' || appointment.status === statusFilter;
      const matchesVisitType = visitTypeFilter === 'All' || appointment.visitType === visitTypeFilter;
      return matchesStatus && matchesVisitType;
    });
  };

  const filteredAppointments = getFilteredAppointments();

  if (loading) {
    return (
      <div className="container">
        <div className="loading">
          <div className="spinner"></div>
          Loading your appointments...
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>📋 My Appointments</h1>

      {error && (
        <div className="alert alert-error">
          {error}
        </div>
      )}

      {/* Filters */}
      <div className="filters-container">
        <div className="filter-group">
          <label>Filter by Status:</label>
          <select
            className="form-control filter-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All</option>
            <option value="booked">Booked</option>
            <option value="checked-in">Checked In</option>
            <option value="in-consultation">In Consultation</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>

        <div className="filter-group">
          <label>Filter by Visit Type:</label>
          <select
            className="form-control filter-select"
            value={visitTypeFilter}
            onChange={(e) => setVisitTypeFilter(e.target.value)}
          >
            <option value="All">All</option>
            <option value="in-person">In-Person</option>
            <option value="video">Video</option>
          </select>
        </div>
      </div>

      {/* Appointments List */}
      {filteredAppointments.length === 0 ? (
        <div className="empty-state">
          <h2>No appointments found</h2>
          <p>
            {appointments.length === 0
              ? 'You have not booked any appointments yet.'
              : 'No appointments match your selected filters.'}
          </p>
        </div>
      ) : (
        <div className="appointments-list">
          {filteredAppointments.map(appointment => (
            <AppointmentCard
              key={appointment._id}
              appointmentNo={appointment.appointmentNo}
              doctorName={appointment.doctorId?.name || 'N/A'}
              date={appointment.date}
              timeSlot={appointment.timeSlot}
              visitType={appointment.visitType}
              status={appointment.status}
              fee={appointment.fee}
              onCancel={handleCancel}
            />
          ))}
        </div>
      )}

      <div className="appointments-summary">
        <p>
          Showing {filteredAppointments.length} of {appointments.length} appointment(s)
        </p>
      </div>
    </div>
  );
};

export default MyAppointmentsPage;
