import express from 'express';
import {
  createAppointment,
  getMyAppointments,
  getAllAppointments,
  cancelAppointment,
  updateAppointmentStatus
} from '../controllers/appointmentController.js';
import authGuard from '../middleware/authGuard.js';
import authorize from '../middleware/authorize.js';
import validateAppointment from '../middleware/validateAppointment.js';

const router = express.Router();

// POST /api/v1/appointments - Patient (with validation)
router.post('/', authGuard, validateAppointment, createAppointment);

// GET /api/v1/appointments/all - Doctor only (MUST be before /my)
router.get('/all', authGuard, authorize('doctor'), getAllAppointments);

// GET /api/v1/appointments/my - Patient
router.get('/my', authGuard, getMyAppointments);

// PATCH /api/v1/appointments/:id/cancel - Owner only
router.patch('/:id/cancel', authGuard, cancelAppointment);

// PATCH /api/v1/appointments/:id/status - Doctor only
router.patch('/:id/status', authGuard, authorize('doctor'), updateAppointmentStatus);

export default router;
