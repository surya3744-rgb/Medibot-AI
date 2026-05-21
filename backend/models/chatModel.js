import { pool } from '../config/db.js';

export const createChatHistory = async ({ userId, message, aiResponse }) => {
  const [result] = await pool.execute(
    'INSERT INTO chat_history (user_id, message, ai_response) VALUES (?, ?, ?)',
    [userId, message, aiResponse],
  );

  return { id: result.insertId, user_id: userId, message, ai_response: aiResponse };
};

export const listChatHistoryByUser = async (userId) => {
  const [rows] = await pool.execute(
    'SELECT id, message, ai_response, created_at FROM chat_history WHERE user_id = ? ORDER BY created_at DESC',
    [userId],
  );
  return rows;
};

export const listAllChatHistory = async () => {
  const [rows] = await pool.execute(
    `SELECT ch.id, ch.user_id, u.name, u.email, ch.message, ch.ai_response, ch.created_at
     FROM chat_history ch
     INNER JOIN users u ON u.id = ch.user_id
     ORDER BY ch.created_at DESC`,
  );
  return rows;
};
