import fs from 'fs';
import path from 'path';

export const notifyAdminAboutFlaggedQuery = async ({ userId, queryText, riskLevel, detectedKeyword }) => {
  const logDirectory = path.resolve('logs');
  const logPath = path.join(logDirectory, 'admin-alerts.log');
  const entry = JSON.stringify({
    type: 'FLAGGED_QUERY',
    userId,
    queryText,
    riskLevel,
    detectedKeyword,
    createdAt: new Date().toISOString(),
  });

  await fs.promises.mkdir(logDirectory, { recursive: true });
  await fs.promises.appendFile(logPath, `${entry}\n`, 'utf8');
};
