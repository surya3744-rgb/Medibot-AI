import session from 'express-session';
import MySQLStoreFactory from 'express-mysql-session';
import { pool } from './db.js';

const MySQLStore = MySQLStoreFactory(session);

export const createSessionMiddleware = () => {
  let store;
  try {
    store = new MySQLStore({} , pool);
  } catch {
    store = undefined;
  }

  return session({
    name: 'medibot.sid',
    secret: process.env.SESSION_SECRET || 'fallback-session-secret',
    resave: false,
    saveUninitialized: false,
    store,
    cookie: {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
      maxAge: 24 * 60 * 60 * 1000,
    },
  });
};
