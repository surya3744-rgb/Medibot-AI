import express from 'express';
import { body } from 'express-validator';
import { getProfile, updateProfile } from '../controllers/patientController.js';
import { getMyChatHistory } from '../controllers/chatController.js';
import { authenticateJWT, requireRole } from '../middleware/authMiddleware.js';
import { validateRequest } from '../middleware/validateRequest.js';

const router = express.Router();

router.use(authenticateJWT, requireRole('patient', 'admin'));

router.get('/profile', getProfile);
router.put(
  '/profile',
  [
    body('name').trim().isLength({ min: 2, max: 120 }).withMessage('Name must be 2-120 characters'),
    body('mobile').trim().isLength({ min: 8, max: 20 }).withMessage('Valid mobile number is required'),
  ],
  validateRequest,
  updateProfile,
);
router.get('/chat-history', getMyChatHistory);

export default router;
