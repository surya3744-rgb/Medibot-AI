import { asyncHandler } from '../utils/asyncHandler.js';
import { listUsers, setUserBlockedStatus } from '../models/userModel.js';
import { listAllChatHistory } from '../models/chatModel.js';
import { listFlaggedQueries } from '../models/flaggedQueryModel.js';
import { listAllAppointments } from '../models/appointmentModel.js';
import { getDashboardStats } from '../models/statsModel.js';
import { listAllMedicalProfiles } from '../models/medicalProfileModel.js';

export const getUsers = asyncHandler(async (req, res) => {
  const users = await listUsers();
  return res.json({ users });
});

export const blockOrUnblockUser = asyncHandler(async (req, res) => {
  const isBlocked = Boolean(req.body.isBlocked);
  const user = await setUserBlockedStatus(req.params.id, isBlocked);

  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  return res.json({ message: isBlocked ? 'User blocked' : 'User unblocked', user });
});

export const getAllChats = asyncHandler(async (req, res) => {
  const chats = await listAllChatHistory();
  return res.json({ chats });
});

export const getFlaggedQueries = asyncHandler(async (req, res) => {
  const flaggedQueries = await listFlaggedQueries();
  return res.json({ flaggedQueries });
});

export const getAppointments = asyncHandler(async (req, res) => {
  const appointments = await listAllAppointments();
  return res.json({ appointments });
});

export const getStats = asyncHandler(async (req, res) => {
  const stats = await getDashboardStats();
  return res.json({ stats });
});

export const getMedicalProfiles = asyncHandler(async (req, res) => {
  const profiles = await listAllMedicalProfiles();
  return res.json({ profiles });
});
