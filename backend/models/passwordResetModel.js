import { pool } from '../config/db.js';

export const createPasswordReset = async ({ userId, otp, expiresAt }) => {
  await pool.execute('DELETE FROM password_resets WHERE user_id = ?', [userId]);
  const [result] = await pool.execute(
    'INSERT INTO password_resets (user_id, otp, expires_at) VALUES (?, ?, ?)',
    [userId, otp, expiresAt],
  );
  return { id: result.insertId, user_id: userId, otp, expires_at: expiresAt };
};

export const findValidPasswordReset = async ({ userId, otp }) => {
  const [rows] = await pool.execute(
    'SELECT * FROM password_resets WHERE user_id = ? AND otp = ? AND expires_at > NOW() ORDER BY id DESC LIMIT 1',
    [userId, otp],
  );
  return rows[0] || null;
};

export const deletePasswordResetsForUser = async (userId) => {
  await pool.execute('DELETE FROM password_resets WHERE user_id = ?', [userId]);
};
