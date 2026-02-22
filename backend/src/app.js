import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';

import authRoutes from './routes/auth.js';
import tournamentRoutes from './routes/tournaments.js';
import teamRoutes from './routes/teams.js';
import playerRoutes from './routes/players.js';
import standingsRoutes from './routes/standings.js';
import analyticsRoutes from './routes/analytics.js';
import matchRoutes from './routes/matches.js';

export function createApp(io) {
  const app = express();

  app.use(helmet());
  app.use(cors());
  app.use(express.json());
  app.use(morgan('dev'));

  app.get('/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  app.use('/api/auth', authRoutes);
  app.use('/api/tournaments', tournamentRoutes);
  app.use('/api/teams', teamRoutes);
  app.use('/api/players', playerRoutes);
  app.use('/api/matches', matchRoutes(io));
  app.use('/api/standings', standingsRoutes);
  app.use('/api/analytics', analyticsRoutes);

  return app;
}
