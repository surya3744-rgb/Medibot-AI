import { asyncHandler } from '../utils/asyncHandler.js';
import { createAppointment, listAppointmentsByUser } from '../models/appointmentModel.js';

export const bookAppointment = asyncHandler(async (req, res) => {
  const { doctorName, appointmentDate } = req.body;
  const appointment = await createAppointment({
    userId: req.user.id,
    doctorName,
    appointmentDate,
  });

  return res.status(201).json({ message: 'Appointment booked', appointment });
});

export const getMyAppointments = asyncHandler(async (req, res) => {
  const appointments = await listAppointmentsByUser(req.user.id);
  return res.json({ appointments });
});
