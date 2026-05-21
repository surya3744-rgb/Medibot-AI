import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { asyncHandler } from '../utils/asyncHandler.js';
import {
  createUser,
  findUserByEmail,
  updateUserPassword,
} from '../models/userModel.js';
import {
  createPasswordReset,
  deletePasswordResetsForUser,
  findValidPasswordReset,
} from '../models/passwordResetModel.js';

const signToken = (user) => jwt.sign(
  { id: user.id, role: user.role },
  process.env.JWT_SECRET,
  { expiresIn: process.env.JWT_EXPIRES_IN || '1d' },
);

export const register = asyncHandler(async (req, res) => {
  const { name, email, mobile, password } = req.body;
  const existingUser = await findUserByEmail(email);

  if (existingUser) {
    return res.status(409).json({ message: 'Email is already registered' });
  }

  const hashedPassword = await bcrypt.hash(password, 12);
  const user = await createUser({ name, email, mobile, password: hashedPassword });
  const token = signToken(user);

  req.session.userId = user.id;
  req.session.role = user.role;

  return res.status(201).json({ message: 'Registration successful', token, user });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await findUserByEmail(email);

  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ message: 'Invalid email or password' });
  }

  if (user.is_blocked) {
    return res.status(403).json({ message: 'Your account is blocked. Please contact support.' });
  }

  const publicUser = {
    id: user.id,
    name: user.name,
    email: user.email,
    mobile: user.mobile,
    role: user.role,
    is_blocked: user.is_blocked,
    created_at: user.created_at,
  };
  const token = signToken(user);

  req.session.userId = user.id;
  req.session.role = user.role;

  return res.json({ message: 'Login successful', token, user: publicUser });
});

export const forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body;
  const user = await findUserByEmail(email);

  if (!user) {
    return res.json({ message: 'If the email exists, an OTP has been generated.' });
  }

  const otp = String(Math.floor(100000 + Math.random() * 900000));
  const expiresAt = new Date(Date.now() + 10 * 60 * 1000);
  await createPasswordReset({ userId: user.id, otp, expiresAt });

  return res.json({
    message: 'Password reset OTP generated. Connect an email/SMS provider before production.',
    otp: process.env.NODE_ENV === 'production' ? undefined : otp,
  });
});

export const resetPassword = asyncHandler(async (req, res) => {
  const { email, otp, password } = req.body;
  const user = await findUserByEmail(email);

  if (!user) {
    return res.status(400).json({ message: 'Invalid reset request' });
  }

  const resetRecord = await findValidPasswordReset({ userId: user.id, otp });
  if (!resetRecord) {
    return res.status(400).json({ message: 'Invalid or expired OTP' });
  }

  const hashedPassword = await bcrypt.hash(password, 12);
  await updateUserPassword(user.id, hashedPassword);
  await deletePasswordResetsForUser(user.id);

  return res.json({ message: 'Password reset successful' });
});

export const logout = asyncHandler(async (req, res) => {
  req.session.destroy((error) => {
    if (error) {
      return res.status(500).json({ message: 'Logout failed' });
    }

    res.clearCookie('medibot.sid');
    return res.json({ message: 'Logout successful' });
  });
});
