import { asyncHandler } from '../utils/asyncHandler.js';
import {
  createMedicalProfile,
  findMedicalProfileByUserId,
  updateMedicalProfile,
  listAllMedicalProfiles,
} from '../models/medicalProfileModel.js';

export const getMedicalProfile = asyncHandler(async (req, res) => {
  const profile = await findMedicalProfileByUserId(req.user.id);
  if (!profile) {
    return res.status(404).json({ message: 'Medical profile not found' });
  }
  return res.json({ profile });
});

export const createMedicalProfileForUser = asyncHandler(async (req, res) => {
  const { age, bloodGroup, gender, heightCm, weightKg, allergies, chronicConditions, currentMedications, emergencyContactName, emergencyContactPhone } = req.body;
  
  // Check if profile already exists
  const existingProfile = await findMedicalProfileByUserId(req.user.id);
  if (existingProfile) {
    return res.status(409).json({ message: 'Medical profile already exists' });
  }
  
  const profile = await createMedicalProfile({
    userId: req.user.id,
    age,
    bloodGroup,
    gender,
    heightCm,
    weightKg,
    allergies,
    chronicConditions,
    currentMedications,
    emergencyContactName,
    emergencyContactPhone,
  });
  
  return res.status(201).json({ message: 'Medical profile created', profile });
});

export const updateMedicalProfileForUser = asyncHandler(async (req, res) => {
  const { age, bloodGroup, gender, heightCm, weightKg, allergies, chronicConditions, currentMedications, emergencyContactName, emergencyContactPhone } = req.body;
  
  const profile = await updateMedicalProfile(req.user.id, {
    age,
    bloodGroup,
    gender,
    heightCm,
    weightKg,
    allergies,
    chronicConditions,
    currentMedications,
    emergencyContactName,
    emergencyContactPhone,
  });
  
  if (!profile) {
    return res.status(404).json({ message: 'Medical profile not found' });
  }
  
  return res.json({ message: 'Medical profile updated', profile });
});

export const getAllMedicalProfiles = asyncHandler(async (req, res) => {
  const profiles = await listAllMedicalProfiles();
  return res.json({ profiles });
});
