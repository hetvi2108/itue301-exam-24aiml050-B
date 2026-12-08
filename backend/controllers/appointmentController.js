import Appointment from '../models/Appointment.js';
import Doctor from '../models/Doctor.js';
import { appointmentEmitter } from '../events/appointmentEvents.js';

/**
 * Generate unique appointment number
 * Format: MS + timestamp + random digits
 */
const generateAppointmentNo = () => {
  const timestamp = Date.now().toString().slice(-8);
  const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
  return `MS${timestamp}${random}`;
};

/**
 * Create a new appointment
 * POST /api/v1/appointments
 * Patient access
 */
export const createAppointment = async (req, res, next) => {
  try {
    const { doctorId, date, timeSlot, visitType } = req.body;
    const patientId = req.user.id;

    // Check if doctor exists
    const doctor = await Doctor.findById(doctorId);
    if (!doctor) {
      return res.status(400).json({
        success: false,
        message: 'Doctor not found'
      });
    }

    // Check if doctor is available
    if (!doctor.isAvailable) {
      return res.status(400).json({
        success: false,
        message: 'Doctor is currently unavailable for appointments'
      });
    }

    // Normalize date to midnight UTC for consistent comparison
    const appointmentDate = new Date(date);
    appointmentDate.setUTCHours(0, 0, 0, 0);

    // Check for slot clash (non-cancelled appointments)
    const existingAppointment = await Appointment.findOne({
      doctorId,
      date: appointmentDate,
      timeSlot,
      status: { $ne: 'cancelled' }
    });

    if (existingAppointment) {
      return res.status(409).json({
        success: false,
        message: 'This slot is already booked. Please choose another time slot.'
      });
    }

    // Calculate fee on server (ignore any client-provided fee)
    const baseFee = doctor.consultationFee;
    const fee = visitType === 'video'
      ? Math.round(baseFee * 0.80)
      : baseFee;

    // Generate unique appointment number
    const appointmentNo = generateAppointmentNo();

    // Create appointment
    const appointment = await Appointment.create({
      appointmentNo,
      patientId,
      doctorId,
      date: appointmentDate,
      timeSlot,
      visitType,
      fee,
      status: 'booked'
    });

    // Emit appointment-booked event (asynchronous reminder processing)
    appointmentEmitter.emit('appointment-booked', {
      appointmentNo: appointment.appointmentNo,
      doctorName: doctor.name,
      date: appointmentDate.toISOString().split('T')[0],
      timeSlot: appointment.timeSlot
    });

    res.status(201).json({
      success: true,
      message: 'Appointment booked successfully',
      appointment
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get patient's appointments
 * GET /api/v1/appointments/my
 * Patient access
 */
export const getMyAppointments = async (req, res, next) => {
  try {
    const patientId = req.user.id;

    const appointments = await Appointment.find({ patientId })
      .populate('doctorId', 'name specialization')
      .sort({ date: -1 });

    res.status(200).json({
      success: true,
      count: appointments.length,
      appointments
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get all appointments (for doctors)
 * GET /api/v1/appointments/all
 * Doctor access only
 */
export const getAllAppointments = async (req, res, next) => {
  try {
    const appointments = await Appointment.find()
      .populate('doctorId', 'name specialization')
      .populate('patientId', 'name phone')
      .sort({ date: -1, timeSlot: 1 });

    res.status(200).json({
      success: true,
      count: appointments.length,
      appointments
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Cancel appointment
 * PATCH /api/v1/appointments/:id/cancel
 * Owner only
 */
export const cancelAppointment = async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const appointment = await Appointment.findById(id);

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: 'Appointment not found'
      });
    }

    // Check ownership
    if (appointment.patientId.toString() !== userId) {
      return res.status(403).json({
        success: false,
        message: 'You can only cancel your own appointments'
      });
    }

    // Only 'booked' appointments can be cancelled
    if (appointment.status !== 'booked') {
      return res.status(400).json({
        success: false,
        message: `Cannot cancel appointment with status: ${appointment.status}. Only booked appointments can be cancelled.`
      });
    }

    // Update status to cancelled
    appointment.status = 'cancelled';
    await appointment.save();

    res.status(200).json({
      success: true,
      message: 'Appointment cancelled successfully',
      appointment
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Update appointment status
 * PATCH /api/v1/appointments/:id/status
 * Doctor access only
 */
export const updateAppointmentStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const appointment = await Appointment.findById(id);

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: 'Appointment not found'
      });
    }

    // Define valid status transitions
    const validTransitions = {
      'booked': ['checked-in'],
      'checked-in': ['in-consultation'],
      'in-consultation': ['completed']
    };

    const currentStatus = appointment.status;
    const allowedNextStatuses = validTransitions[currentStatus] || [];

    // Check if transition is valid
    if (!allowedNextStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Invalid status transition from '${currentStatus}' to '${status}'. Allowed transitions: ${allowedNextStatuses.join(', ') || 'none'}`
      });
    }

    // Update status
    appointment.status = status;
    await appointment.save();

    res.status(200).json({
      success: true,
      message: 'Appointment status updated successfully',
      appointment
    });
  } catch (error) {
    next(error);
  }
};
