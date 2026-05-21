import express from 'express';
import { body } from 'express-validator';
import { bookAppointment, getMyAppointments } from '../controllers/appointmentController.js';
import { authenticateJWT, requireRole } from '../middleware/authMiddleware.js';
import { validateRequest } from '../middleware/validateRequest.js';

const router = express.Router();

router.use(authenticateJWT, requireRole('patient', 'admin'));

router.post(
  '/',
  [
    body('doctorName').trim().isLength({ min: 2, max: 120 }).withMessage('Doctor name is required'),
    body('appointmentDate').isISO8601().withMessage('Appointment date must be a valid ISO date'),
  ],
  validateRequest,
  bookAppointment,
);
router.get('/', getMyAppointments);

export default router;
