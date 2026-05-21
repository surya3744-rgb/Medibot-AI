import { apiClient } from './client';

export const bookAppointment = async ({ doctorName, appointmentDate }) => {
  const { data } = await apiClient.post('/appointments', { doctorName, appointmentDate });
  return data.appointment;
};

export const getAppointments = async () => {
  const { data } = await apiClient.get('/appointments');
  return data.appointments;
};
