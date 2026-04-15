import 'dotenv/config';
import express from 'express';
import helmet from 'helmet';
import { corsMiddleware } from './middlewares/cors';
import { logger } from './middlewares/logger';
import { errorHandler } from './middlewares/errorHandler';
import playlistRouter from './routes/playlist.routes';
import { API_PREFIX } from './shared/constants';

const app = express();

app.use(helmet());
app.use(corsMiddleware);
app.use(express.json());
app.use(logger);

app.use(API_PREFIX, playlistRouter);

// Health check — outside the playlist prefix
app.get(`${API_PREFIX}/health`, (_req, res) => {
  res.json({ success: true, data: { status: 'ok', uptime: process.uptime() }, message: 'API is healthy' });
});

app.use(errorHandler);

export default app;
