import './AppointmentCard.css';

/**
 * AppointmentCard component - Displays appointment information
 *
 * @param {object} props
 * @param {string} props.appointmentNo - Unique appointment number
 * @param {string} props.doctorName - Name of the doctor
 * @param {string} props.date - Appointment date (DD/MM/YYYY format)
 * @param {string} props.timeSlot - Appointment time slot
 * @param {string} props.visitType - Type of visit (in-person or video)
 * @param {string} props.status - Current appointment status
 * @param {number} props.fee - Appointment fee
 * @param {function} props.onCancel - Callback function for cancellation
 */
const AppointmentCard = ({
  appointmentNo,
  doctorName,
  date,
  timeSlot,
  visitType,
  status,
  fee,
  onCancel
}) => {

  // Status color mapping as per requirements
  const statusColorMap = {
    'booked': 'blue',
    'checked-in': 'teal',
    'in-consultation': 'orange',
    'completed': 'green',
    'cancelled': 'grey'
  };

  // Get the color class for current status
  const statusColor = statusColorMap[status] || 'grey';

  // Format date to DD/MM/YYYY
  const formatDate = (dateString) => {
    const dateObj = new Date(dateString);
    const day = String(dateObj.getDate()).padStart(2, '0');
    const month = String(dateObj.getMonth() + 1).padStart(2, '0');
    const year = dateObj.getFullYear();
    return `${day}/${month}/${year}`;
  };

  // Show cancel button only when status is 'booked'
  const showCancelButton = status === 'booked';

  // Show VIDEO tag only for video appointments
  const isVideoAppointment = visitType === 'video';

  return (
    <div className="appointment-card">
      <div className="appointment-header">
        <div>
          <h3 className="appointment-no">#{appointmentNo}</h3>
          <p className="doctor-name">{doctorName}</p>
        </div>
        <span className={`status-badge status-${statusColor}`}>
          {status}
        </span>
      </div>

      <div className="appointment-details">
        <div className="detail-row">
          <span className="detail-label">📅 Date:</span>
          <span className="detail-value">{formatDate(date)}</span>
        </div>

        <div className="detail-row">
          <span className="detail-label">🕒 Time:</span>
          <span className="detail-value">{timeSlot}</span>
        </div>

        <div className="detail-row">
          <span className="detail-label">📋 Visit Type:</span>
          <span className="detail-value">
            {visitType}
            {isVideoAppointment && (
              <span className="video-tag">VIDEO</span>
            )}
          </span>
        </div>

        <div className="detail-row">
          <span className="detail-label">💰 Fee:</span>
          <span className="detail-value">₹{fee}</span>
        </div>
      </div>

      {showCancelButton && (
        <div className="appointment-actions">
          <button
            onClick={() => onCancel(appointmentNo)}
            className="btn btn-danger btn-cancel"
          >
            Cancel Appointment
          </button>
        </div>
      )}
    </div>
  );
};

export default AppointmentCard;
