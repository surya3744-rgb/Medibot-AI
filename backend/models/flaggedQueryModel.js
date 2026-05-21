import { pool } from '../config/db.js';

export const createFlaggedQuery = async ({ userId, queryText, riskLevel, detectedKeyword }) => {
  const [result] = await pool.execute(
    'INSERT INTO flagged_queries (user_id, query_text, risk_level, detected_keyword) VALUES (?, ?, ?, ?)',
    [userId ?? null, queryText, riskLevel, detectedKeyword],
  );

  return {
    id: result.insertId,
    user_id: userId,
    query_text: queryText,
    risk_level: riskLevel,
    detected_keyword: detectedKeyword,
  };
};

export const listFlaggedQueries = async () => {
  const [rows] = await pool.execute(
    `SELECT fq.id, fq.user_id, u.name, u.email, fq.query_text, fq.risk_level, fq.detected_keyword, fq.created_at
     FROM flagged_queries fq
     LEFT JOIN users u ON u.id = fq.user_id
     ORDER BY fq.created_at DESC`,
  );
  return rows;
};
