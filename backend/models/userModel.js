import { pool } from '../config/db.js';

const publicUserFields = 'id, name, email, mobile, role, is_blocked, created_at';

export const createUser = async ({ name, email, mobile, password, role = 'patient' }) => {
  const [result] = await pool.execute(
    'INSERT INTO users (name, email, mobile, password, role) VALUES (?, ?, ?, ?, ?)',
    [name, email, mobile, password, role],
  );

  return findUserById(result.insertId);
};

export const findUserByEmail = async (email) => {
  const [rows] = await pool.execute('SELECT * FROM users WHERE email = ? LIMIT 1', [email]);
  return rows[0] || null;
};

export const findUserById = async (id) => {
  const [rows] = await pool.execute(`SELECT ${publicUserFields} FROM users WHERE id = ? LIMIT 1`, [id]);
  return rows[0] || null;
};

export const findUserWithPasswordById = async (id) => {
  const [rows] = await pool.execute('SELECT * FROM users WHERE id = ? LIMIT 1', [id]);
  return rows[0] || null;
};

export const listUsers = async () => {
  const [rows] = await pool.execute(`SELECT ${publicUserFields} FROM users ORDER BY created_at DESC`);
  return rows;
};

export const updateUser = async (id, { name, mobile }) => {
  await pool.execute('UPDATE users SET name = ?, mobile = ? WHERE id = ?', [name, mobile, id]);
  return findUserById(id);
};

export const setUserBlockedStatus = async (id, isBlocked) => {
  await pool.execute('UPDATE users SET is_blocked = ? WHERE id = ?', [isBlocked, id]);
  return findUserById(id);
};

export const updateUserPassword = async (id, hashedPassword) => {
  await pool.execute('UPDATE users SET password = ? WHERE id = ?', [hashedPassword, id]);
};
