import { apiClient } from './client';

export const getMedicalProfile = async () => {
  const { data } = await apiClient.get('/medical-profile');
  return data.profile;
};

export const createMedicalProfile = async (profileData) => {
  const { data } = await apiClient.post('/medical-profile', profileData);
  return data.profile;
};

export const updateMedicalProfile = async (profileData) => {
  const { data } = await apiClient.put('/medical-profile', profileData);
  return data.profile;
};
