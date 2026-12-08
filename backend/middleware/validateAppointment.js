import mongoose from 'mongoose';

/**
 * Appointment Validation Middleware
 * Validates appointment booking input BEFORE database operations
 * Checks: doctorId, date, timeSlot, visitType
 * Returns 400 for invalid input
 */

// Allowed time slots as per requirements
const ALLOWED_TIME_SLOTS = [
  '09:00',
  '09:30',
  '10:00',
  '10:30',
  '11:00',
  '11:30',
  '12:00',
  '12:30'
];

// Allowed visit types
const ALLOWED_VISIT_TYPES = ['in-person', 'video'];

const validateAppointment = (req, res, next) => {
  const { doctorId, date, timeSlot, visitType } = req.body;

  // Validate doctorId
  if (!doctorId || !mongoose.Types.ObjectId.isValid(doctorId)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid doctor ID provided.'
    });
  }

  // Validate date
  if (!date) {
    return res.status(400).json({
      success: false,
      message: 'Appointment date is required.'
    });
  }

  const appointmentDate = new Date(date);
  if (isNaN(appointmentDate.getTime())) {
    return res.status(400).json({
      success: false,
      message: 'Invalid date format.'
    });
  }

  // Check if date is not in the past
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  appointmentDate.setHours(0, 0, 0, 0);

  if (appointmentDate < today) {
    return res.status(400).json({
      success: false,
      message: 'Cannot book appointments for past dates.'
    });
  }

  // Validate time slot
  if (!timeSlot) {
    return res.status(400).json({
      success: false,
      message: 'Time slot is required.'
    });
  }

  if (!ALLOWED_TIME_SLOTS.includes(timeSlot)) {
    return res.status(400).json({
      success: false,
      message: `Invalid time slot. Allowed slots: ${ALLOWED_TIME_SLOTS.join(', ')}`
    });
  }

  // Validate visit type
  if (!visitType) {
    return res.status(400).json({
      success: false,
      message: 'Visit type is required.'
    });
  }

  if (!ALLOWED_VISIT_TYPES.includes(visitType)) {
    return res.status(400).json({
      success: false,
      message: 'Visit type must be either "in-person" or "video".'
    });
  }

  next();
};

export default validateAppointment;
