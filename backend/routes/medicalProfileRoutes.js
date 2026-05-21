import express from 'express';
import { body } from 'express-validator';
import {
  getMedicalProfile,
  createMedicalProfileForUser,
  updateMedicalProfileForUser,
} from '../controllers/medicalProfileController.js';
import { authenticateJWT, requireRole } from '../middleware/authMiddleware.js';
import { validateRequest } from '../middleware/validateRequest.js';

const router = express.Router();

router.use(authenticateJWT, requireRole('patient', 'admin'));

router.get('/', getMedicalProfile);

router.post(
  '/',
  [
    body('age').optional().isInt({ min: 0, max: 150 }).withMessage('Age must be 0-150'),
    body('bloodGroup').optional().trim().isLength({ max: 10 }).withMessage('Blood group must be at most 10 characters'),
    body('gender').optional().isIn(['male', 'female', 'other']).withMessage('Gender must be male, female, or other'),
    body('heightCm').optional().isFloat({ min: 0, max: 300 }).withMessage('Height must be 0-300 cm'),
    body('weightKg').optional().isFloat({ min: 0, max: 500 }).withMessage('Weight must be 0-500 kg'),
    body('allergies').optional().trim().isLength({ max: 2000 }).withMessage('Allergies must be at most 2000 characters'),
    body('chronicConditions').optional().trim().isLength({ max: 2000 }).withMessage('Chronic conditions must be at most 2000 characters'),
    body('currentMedications').optional().trim().isLength({ max: 2000 }).withMessage('Current medications must be at most 2000 characters'),
    body('emergencyContactName').optional().trim().isLength({ max: 120 }).withMessage('Emergency contact name must be at most 120 characters'),
    body('emergencyContactPhone').optional().trim().isLength({ max: 20 }).withMessage('Emergency contact phone must be at most 20 characters'),
  ],
  validateRequest,
  createMedicalProfileForUser,
);

router.put(
  '/',
  [
    body('age').optional().isInt({ min: 0, max: 150 }).withMessage('Age must be 0-150'),
    body('bloodGroup').optional().trim().isLength({ max: 10 }).withMessage('Blood group must be at most 10 characters'),
    body('gender').optional().isIn(['male', 'female', 'other']).withMessage('Gender must be male, female, or other'),
    body('heightCm').optional().isFloat({ min: 0, max: 300 }).withMessage('Height must be 0-300 cm'),
    body('weightKg').optional().isFloat({ min: 0, max: 500 }).withMessage('Weight must be 0-500 kg'),
    body('allergies').optional().trim().isLength({ max: 2000 }).withMessage('Allergies must be at most 2000 characters'),
    body('chronicConditions').optional().trim().isLength({ max: 2000 }).withMessage('Chronic conditions must be at most 2000 characters'),
    body('currentMedications').optional().trim().isLength({ max: 2000 }).withMessage('Current medications must be at most 2000 characters'),
    body('emergencyContactName').optional().trim().isLength({ max: 120 }).withMessage('Emergency contact name must be at most 120 characters'),
    body('emergencyContactPhone').optional().trim().isLength({ max: 20 }).withMessage('Emergency contact phone must be at most 20 characters'),
  ],
  validateRequest,
  updateMedicalProfileForUser,
);

export default router;
