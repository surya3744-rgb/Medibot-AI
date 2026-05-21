import { asyncHandler } from '../utils/asyncHandler.js';
import { findUserById, updateUser } from '../models/userModel.js';

export const getProfile = asyncHandler(async (req, res) => {
  const user = await findUserById(req.user.id);
  return res.json({ user });
});

export const updateProfile = asyncHandler(async (req, res) => {
  const { name, mobile } = req.body;
  const user = await updateUser(req.user.id, { name, mobile });
  return res.json({ message: 'Profile updated', user });
});
