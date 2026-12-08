import express from 'express';
import { getAllDoctors, updateDoctorAvailability } from '../controllers/doctorController.js';
import authGuard from '../middleware/authGuard.js';
import authorize from '../middleware/authorize.js';

const router = express.Router();

// GET /api/v1/doctors - Public (with caching)
router.get('/', getAllDoctors);

// PATCH /api/v1/doctors/:id - Doctor only (invalidates cache)
router.patch('/:id', authGuard, authorize('doctor'), updateDoctorAvailability);

export default router;
