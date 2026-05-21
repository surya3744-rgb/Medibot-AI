import express from 'express';
import { body } from 'express-validator';
import { chatWithAI, getMyChatHistory } from '../controllers/chatController.js';
import { authenticateJWT, requireRole } from '../middleware/authMiddleware.js';
import { validateRequest } from '../middleware/validateRequest.js';

const router = express.Router();

router.post(
  '/',
  [body('message').trim().isLength({ min: 2, max: 2000 }).withMessage('Message must be 2-2000 characters')],
  validateRequest,
  chatWithAI,
);

router.get('/history', authenticateJWT, requireRole('patient', 'admin'), getMyChatHistory);

export default router;
