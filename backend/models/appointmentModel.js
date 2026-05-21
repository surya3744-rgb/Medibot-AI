import { pool } from '../config/db.js';

export const createAppointment = async ({ userId, doctorName, appointmentDate }) => {
  const [result] = await pool.execute(
    'INSERT INTO appointments (user_id, doctor_name, appointment_date) VALUES (?, ?, ?)',
    [userId, doctorName, appointmentDate],
  );

  return { id: result.insertId, user_id: userId, doctor_name: doctorName, appointment_date: appointmentDate, status: 'pending' };
};

export const listAppointmentsByUser = async (userId) => {
  const [rows] = await pool.execute(
    'SELECT id, doctor_name, appointment_date, status FROM appointments WHERE user_id = ? ORDER BY appointment_date DESC',
    [userId],
  );
  return rows;
};

export const listAllAppointments = async () => {
  const [rows] = await pool.execute(
    `SELECT a.id, a.user_id, u.name, u.email, a.doctor_name, a.appointment_date, a.status
     FROM appointments a
     INNER JOIN users u ON u.id = a.user_id
     ORDER BY a.appointment_date DESC`,
  );
  return rows;
};
