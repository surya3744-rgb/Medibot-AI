import { pool } from '../config/db.js';

export const getDashboardStats = async () => {
  const [[userStats]] = await pool.execute(
    `SELECT
      COUNT(*) AS totalUsers,
      SUM(role = 'admin') AS adminUsers,
      SUM(role = 'patient') AS patientUsers,
      SUM(is_blocked = 1) AS blockedUsers
     FROM users`,
  );
  const [[chatStats]] = await pool.execute('SELECT COUNT(*) AS totalChats FROM chat_history');
  const [[flaggedStats]] = await pool.execute('SELECT COUNT(*) AS totalFlaggedQueries FROM flagged_queries');
  const [[appointmentStats]] = await pool.execute('SELECT COUNT(*) AS totalAppointments FROM appointments');

  return {
    totalUsers: Number(userStats.totalUsers || 0),
    adminUsers: Number(userStats.adminUsers || 0),
    patientUsers: Number(userStats.patientUsers || 0),
    blockedUsers: Number(userStats.blockedUsers || 0),
    totalChats: Number(chatStats.totalChats || 0),
    totalFlaggedQueries: Number(flaggedStats.totalFlaggedQueries || 0),
    totalAppointments: Number(appointmentStats.totalAppointments || 0),
  };
};
