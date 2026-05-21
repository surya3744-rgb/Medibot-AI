import dotenv from 'dotenv';
import app from './app.js';
import { testDatabaseConnection } from './config/db.js';

dotenv.config();

const port = Number(process.env.PORT || 5000);

const startServer = async () => {
  try {
    await testDatabaseConnection();
    console.log('Database connected successfully.');
  } catch (dbError) {
    console.warn('Database connection failed. Running in limited mode (chat-only).');
    console.warn('DB Error:', dbError.message);
  }

  app.listen(port, () => {
    console.log(`MediBot AI backend running on http://localhost:${port}`);
  });
};

startServer().catch((error) => {
  console.error('Failed to start MediBot AI backend:', error);
  process.exit(1);
});
