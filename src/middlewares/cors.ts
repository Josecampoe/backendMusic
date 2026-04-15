import cors from 'cors';

/**
 * CORS middleware.
 * In development: allows all origins.
 * In production: restricts to ALLOWED_ORIGIN env var.
 */
const isDev = process.env.NODE_ENV !== 'production';

export const corsMiddleware = cors({
  origin: isDev ? '*' : (process.env.ALLOWED_ORIGIN || '*'),
  methods: ['GET', 'POST', 'DELETE'],
  allowedHeaders: ['Content-Type'],
});
