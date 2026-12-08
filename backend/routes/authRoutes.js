import express from 'express';
import { register, login } from '../controllers/authController.js';

const router = express.Router();

// POST /api/v1/auth/register - Public
router.post('/register', register);

// POST /api/v1/auth/login - Public
router.post('/login', login);

export default router;
