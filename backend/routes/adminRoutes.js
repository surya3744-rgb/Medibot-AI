import express from 'express';
import { body, param } from 'express-validator';
import {
  blockOrUnblockUser,
  getAllChats,
  getAppointments,
  getFlaggedQueries,
  getMedicalProfiles,
  getStats,
  getUsers,
} from '../controllers/adminController.js';
import { authenticateJWT, requireRole } from '../middleware/authMiddleware.js';
import { validateRequest } from '../middleware/validateRequest.js';

const router = express.Router();

router.use(authenticateJWT, requireRole('admin'));

router.get('/users', getUsers);
router.get('/chats', getAllChats);
router.get('/flagged', getFlaggedQueries);
router.get('/appointments', getAppointments);
router.get('/medical-profiles', getMedicalProfiles);
router.get('/stats', getStats);
router.put(
  '/block-user/:id',
  [
    param('id').isInt({ min: 1 }).withMessage('Valid user id is required'),
    body('isBlocked').isBoolean().withMessage('isBlocked must be true or false'),
  ],
  validateRequest,
  blockOrUnblockUser,
);

export default router;
