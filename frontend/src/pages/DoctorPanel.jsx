import './DoctorPanel.css';

/**
 * DoctorPanel - Doctor-only dashboard (will be lazy loaded)
 * This component is restricted to users with doctor role
 */
const DoctorPanel = () => {
  return (
    <div className="container">
      <div className="doctor-panel">
        <h1>👨‍⚕️ Doctor Dashboard</h1>

        <div className="card">
          <h2>Welcome to the Doctor Panel</h2>
          <p>This is the doctor's control panel for managing appointments.</p>

          <div className="panel-section">
            <h3>Appointment Status Updates</h3>
            <p>Update patient appointment statuses through the workflow:</p>
            <ul className="status-workflow">
              <li>Booked → Checked In</li>
              <li>Checked In → In Consultation</li>
              <li>In Consultation → Completed</li>
            </ul>
          </div>

          <div className="panel-section">
            <h3>Tools and Features</h3>
            <ul className="features-list">
              <li>✅ View all appointments</li>
              <li>✅ Update appointment statuses</li>
              <li>✅ Manage patient flow</li>
              <li>✅ View consultation history</li>
            </ul>
          </div>

          <div className="info-box">
            <p><strong>Note:</strong> This panel is lazy-loaded to optimize the initial bundle size.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorPanel;
