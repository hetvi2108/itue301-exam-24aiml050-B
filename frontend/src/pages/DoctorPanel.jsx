import { useState, useEffect } from 'react';
import api from '../services/api';
import './DoctorPanel.css';

/**
 * DoctorPanel - Doctor dashboard to manage all appointments
 * Single admin doctor account manages all appointments (Option 1)
 */
const DoctorPanel = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  useEffect(() => {
    fetchAllAppointments();
  }, []);

  // Fetch all appointments (doctor sees everything)
  const fetchAllAppointments = async () => {
    setLoading(true);
    setError('');
    try {
      // Doctor endpoint: Get ALL appointments in the system
      const response = await api.get('/appointments/all');
      setAppointments(response.data.appointments || []);
    } catch (err) {
      setError('Failed to load appointments');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Update appointment status
  const handleStatusUpdate = async (appointmentId, currentStatus) => {
    // Define valid next statuses
    const validTransitions = {
      'booked': 'checked-in',
      'checked-in': 'in-consultation',
      'in-consultation': 'completed'
    };

    const nextStatus = validTransitions[currentStatus];

    if (!nextStatus) {
      alert(`Cannot update from status: ${currentStatus}`);
      return;
    }

    if (!confirm(`Update status to "${nextStatus}"?`)) {
      return;
    }

    try {
      const response = await api.patch(`/appointments/${appointmentId}/status`, {
        status: nextStatus
      });

      // Update local state
      setAppointments(prevAppointments =>
        prevAppointments.map(apt =>
          apt._id === appointmentId
            ? { ...apt, status: response.data.appointment.status }
            : apt
        )
      );

      alert('Status updated successfully!');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update status');
    }
  };

  // Filter appointments
  const getFilteredAppointments = () => {
    if (statusFilter === 'All') return appointments;
    return appointments.filter(apt => apt.status === statusFilter);
  };

  // Get status badge class
  const getStatusClass = (status) => {
    const statusMap = {
      'booked': 'status-blue',
      'checked-in': 'status-teal',
      'in-consultation': 'status-orange',
      'completed': 'status-green',
      'cancelled': 'status-grey'
    };
    return statusMap[status] || 'status-grey';
  };

  // Get next action button text
  const getNextActionText = (status) => {
    const actionMap = {
      'booked': 'Check In',
      'checked-in': 'Start Consultation',
      'in-consultation': 'Complete'
    };
    return actionMap[status];
  };

  // Can update status?
  const canUpdateStatus = (status) => {
    return ['booked', 'checked-in', 'in-consultation'].includes(status);
  };

  const filteredAppointments = getFilteredAppointments();

  if (loading) {
    return (
      <div className="container">
        <div className="loading">
          <div className="spinner"></div>
          Loading appointments...
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="doctor-panel">
        <div className="panel-header">
          <div>
            <h1>👨‍⚕️ Doctor Dashboard</h1>
            <p className="text-muted">Manage all clinic appointments</p>
          </div>
          <div className="panel-stats">
            <div className="stat-card">
              <span className="stat-number">{appointments.length}</span>
              <span className="stat-label">Total Appointments</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">
                {appointments.filter(a => a.status === 'booked').length}
              </span>
              <span className="stat-label">Pending</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">
                {appointments.filter(a => a.status === 'completed').length}
              </span>
              <span className="stat-label">Completed</span>
            </div>
          </div>
        </div>

        {error && (
          <div className="alert alert-error">
            {error}
          </div>
        )}

        {/* Status Filter */}
        <div className="panel-filters">
          <label>Filter by Status:</label>
          <select
            className="form-control"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            style={{ maxWidth: '250px' }}
          >
            <option value="All">All Appointments</option>
            <option value="booked">Booked</option>
            <option value="checked-in">Checked In</option>
            <option value="in-consultation">In Consultation</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>

        {/* Appointments List */}
        {filteredAppointments.length === 0 ? (
          <div className="empty-state">
            <h2>No appointments found</h2>
            <p>
              {appointments.length === 0
                ? 'No appointments have been booked yet.'
                : 'No appointments match the selected filter.'}
            </p>
          </div>
        ) : (
          <div className="appointments-grid">
            {filteredAppointments.map(appointment => (
              <div key={appointment._id} className="appointment-card-doctor">
                <div className="card-header-doctor">
                  <div>
                    <h3>#{appointment.appointmentNo}</h3>
                    <p className="patient-name">
                      Patient: <strong>{appointment.patientId?.name || 'N/A'}</strong>
                    </p>
                  </div>
                  <span className={`status-badge ${getStatusClass(appointment.status)}`}>
                    {appointment.status}
                  </span>
                </div>

                <div className="card-details-doctor">
                  <div className="detail-row">
                    <span className="label">👨‍⚕️ Doctor:</span>
                    <span className="value">
                      {appointment.doctorId?.name || 'N/A'}
                    </span>
                  </div>

                  <div className="detail-row">
                    <span className="label">🏥 Specialization:</span>
                    <span className="value">
                      {appointment.doctorId?.specialization || 'N/A'}
                    </span>
                  </div>

                  <div className="detail-row">
                    <span className="label">📅 Date:</span>
                    <span className="value">
                      {new Date(appointment.date).toLocaleDateString('en-GB')}
                    </span>
                  </div>

                  <div className="detail-row">
                    <span className="label">🕒 Time:</span>
                    <span className="value">{appointment.timeSlot}</span>
                  </div>

                  <div className="detail-row">
                    <span className="label">📋 Visit Type:</span>
                    <span className="value">
                      {appointment.visitType}
                      {appointment.visitType === 'video' && (
                        <span className="video-badge">VIDEO</span>
                      )}
                    </span>
                  </div>

                  <div className="detail-row">
                    <span className="label">💰 Fee:</span>
                    <span className="value">₹{appointment.fee}</span>
                  </div>
                </div>

                {canUpdateStatus(appointment.status) && (
                  <div className="card-actions">
                    <button
                      className="btn btn-primary btn-block"
                      onClick={() => handleStatusUpdate(appointment._id, appointment.status)}
                    >
                      {getNextActionText(appointment.status)} →
                    </button>
                  </div>
                )}

                {appointment.status === 'completed' && (
                  <div className="completed-badge">
                    ✅ Consultation Completed
                  </div>
                )}

                {appointment.status === 'cancelled' && (
                  <div className="cancelled-badge">
                    ❌ Appointment Cancelled
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        <div className="panel-footer">
          <p>
            Showing {filteredAppointments.length} of {appointments.length} appointment(s)
          </p>
        </div>
      </div>
    </div>
  );
};

export default DoctorPanel;
