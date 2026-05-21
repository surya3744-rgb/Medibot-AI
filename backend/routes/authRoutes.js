import express from 'express';
import { body } from 'express-validator';
import {
  forgotPassword,
  login,
  logout,
  register,
  resetPassword,
} from '../controllers/authController.js';
import { authRateLimiter } from '../middleware/rateLimiter.js';
import { validateRequest } from '../middleware/validateRequest.js';

const router = express.Router();

router.post(
  '/register',
  authRateLimiter,
  [
    body('name').trim().isLength({ min: 2, max: 120 }).withMessage('Name must be 2-120 characters'),
    body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
    body('mobile').trim().isLength({ min: 8, max: 20 }).withMessage('Valid mobile number is required'),
    body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters'),
  ],
  validateRequest,
  register,
);

router.post(
  '/login',
  authRateLimiter,
  [
    body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
    body('password').notEmpty().withMessage('Password is required'),
  ],
  validateRequest,
  login,
);

router.post(
  '/forgot-password',
  authRateLimiter,
  [body('email').isEmail().normalizeEmail().withMessage('Valid email is required')],
  validateRequest,
  forgotPassword,
);

router.post(
  '/reset-password',
  authRateLimiter,
  [
    body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
    body('otp').trim().isLength({ min: 4, max: 10 }).withMessage('Valid OTP is required'),
    body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters'),
  ],
  validateRequest,
  resetPassword,
);

router.post('/logout', logout);

export default router;
